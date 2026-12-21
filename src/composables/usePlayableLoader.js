import { computed, nextTick, onUnmounted, ref } from 'vue'

const RING_LENGTH = 264 // 2πr, r = 42
const SLOW_HINT_MS = 6000
const READY_SETTLE_MS = 600
const HARD_TIMEOUT_MS = 30000
const PREFETCH_LIMIT = 8 * 1024 * 1024 // 超过 8MB 放弃预取（避免白下 40MB 包）

/**
 * 试玩包加载器：
 * 1. 先 fetch 预热 HTTP 缓存并汇报真实下载进度
 * 2. 挂载原路径 iframe（命中缓存且保留相对路径 baseURI）
 * 3. 同源探测 Cocos / Canvas / DOM 渲染就绪后平滑淡出遮罩
 * 4. 页面空闲时对小包执行低优先级预取
 */
export function usePlayableLoader(getIframeEl, getActiveSrc) {
  const iframeMounted = ref(false)
  const iframeKey = ref(0)
  const showLoader = ref(false)
  const loadPhase = ref('download') // 'download' | 'boot'
  const loadPercent = ref(0)
  const loadSlow = ref(false)

  const loaderHint = computed(() => {
    if (loadPhase.value === 'download') return '正在加载试玩包'
    return loadSlow.value ? '引擎首次解压会慢一点，马上就好' : '正在启动游戏引擎'
  })

  let loadCtl = null
  let probeTimer = null
  let fakeTimer = null
  let slowTimer = null
  let exitTimer = null
  let prefetchCtl = null
  let prefetchedSrc = ''

  function stopLoadTimers() {
    if (probeTimer) {
      clearInterval(probeTimer)
      probeTimer = null
    }
    if (fakeTimer) {
      clearInterval(fakeTimer)
      fakeTimer = null
    }
    clearTimeout(slowTimer)
    slowTimer = null
    clearTimeout(exitTimer)
    exitTimer = null
  }

  function resetLoader() {
    stopLoadTimers()
    if (loadCtl) {
      loadCtl.abort()
      loadCtl = null
    }
    showLoader.value = false
    loadPhase.value = 'download'
    loadPercent.value = 0
    loadSlow.value = false
  }

  function unmountIframe() {
    iframeMounted.value = false
    iframeKey.value++
  }

  function mountIframe() {
    iframeMounted.value = true
    iframeKey.value++
  }

  function finishLoader(delay = 0) {
    stopLoadTimers()
    if (loadCtl) {
      loadCtl.abort()
      loadCtl = null
    }
    exitTimer = setTimeout(() => {
      showLoader.value = false
    }, delay)
  }

  function isEngineReady() {
    const frame = getIframeEl()
    if (!frame) return false
    try {
      const win = frame.contentWindow
      const doc = win && win.document
      if (!doc || !doc.body) return false

      const cc = win.cc
      if (cc && cc.director) {
        const d = cc.director
        if (typeof d.getTotalFrames === 'function' && d.getTotalFrames() > 1) return true
        if (typeof d.getScene === 'function' && d.getScene()) return true
      }

      const canvas = doc.getElementById('GameCanvas') || doc.querySelector('canvas')
      if (
        canvas &&
        canvas.width > 0 &&
        canvas.height > 0 &&
        (canvas.width !== 300 || canvas.height !== 150)
      ) {
        return true
      }

      if (
        doc.readyState === 'complete' &&
        doc.getElementById('stage') &&
        doc.querySelector('#items-layer .tile')
      ) {
        return true
      }
    } catch {
      return false
    }
    return false
  }

  async function warmUpSource(src, signal, onProgress) {
    const res = await fetch(src, { signal })
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)
    const total = Number(res.headers.get('content-length') || 0)
    const reader = res.body.getReader()
    let received = 0
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      received += value.byteLength
      if (total) onProgress(received / total)
    }
  }

  function startProbe() {
    nextTick(() => {
      if (!showLoader.value) return
      const startedAt = Date.now()
      probeTimer = setInterval(() => {
        if (isEngineReady()) {
          finishLoader(READY_SETTLE_MS)
          return
        }
        if (Date.now() - startedAt > HARD_TIMEOUT_MS) {
          finishLoader(0)
        }
      }, 180)
    })
  }

  function enterBootPhase() {
    loadPercent.value = 100
    loadPhase.value = 'boot'
    clearTimeout(slowTimer)
    slowTimer = setTimeout(() => {
      loadSlow.value = true
    }, SLOW_HINT_MS)
  }

  function startPlayable(src = getActiveSrc()) {
    if (!src) return
    resetLoader()
    showLoader.value = true
    loadPhase.value = 'download'
    loadPercent.value = 0

    if (prefetchedSrc === src) {
      if (prefetchCtl) {
        prefetchCtl.abort()
        prefetchCtl = null
      }
      enterBootPhase()
      mountIframe()
      startProbe()
      return
    }

    if (prefetchCtl) {
      prefetchCtl.abort()
      prefetchCtl = null
    }

    const ctl = new AbortController()
    loadCtl = ctl

    fakeTimer = setInterval(() => {
      if (loadPercent.value < 92) {
        loadPercent.value = Math.min(
          92,
          loadPercent.value + Math.max(0.5, (92 - loadPercent.value) * 0.05),
        )
      }
    }, 140)

    const proceed = () => {
      if (ctl.signal.aborted) return
      if (fakeTimer) {
        clearInterval(fakeTimer)
        fakeTimer = null
      }
      loadCtl = null
      enterBootPhase()
      mountIframe()
      startProbe()
    }

    warmUpSource(src, ctl.signal, (ratio) => {
      if (fakeTimer) {
        clearInterval(fakeTimer)
        fakeTimer = null
      }
      loadPercent.value = Math.min(99, ratio * 100)
    }).then(proceed, proceed)
  }

  async function runPrefetch(src, ctl) {
    try {
      const res = await fetch(src, { signal: ctl.signal, priority: 'low' })
      if (!res.ok || !res.body) return
      const reader = res.body.getReader()
      let seen = 0
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        seen += value.byteLength
        if (seen > PREFETCH_LIMIT) {
          ctl.abort()
          return
        }
      }
      if (ctl.signal.aborted) return
      prefetchedSrc = src
    } catch {
      // 预取失败忽略，正式加载走网络
    }
  }

  function shouldSkipPrefetch() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    if (!conn) return false
    if (conn.saveData) return true
    return conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g'
  }

  function schedulePrefetch() {
    if (prefetchCtl) {
      prefetchCtl.abort()
      prefetchCtl = null
    }
    prefetchedSrc = ''
    const src = getActiveSrc()
    if (!src || typeof fetch !== 'function' || shouldSkipPrefetch()) return

    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500))
    idle(
      () => {
        if (iframeMounted.value) return
        const ctl = new AbortController()
        prefetchCtl = ctl
        runPrefetch(src, ctl)
      },
      { timeout: 4000 },
    )
  }

  onUnmounted(() => {
    resetLoader()
    if (prefetchCtl) {
      prefetchCtl.abort()
      prefetchCtl = null
    }
  })

  return {
    RING_LENGTH,
    iframeMounted,
    iframeKey,
    showLoader,
    loadPhase,
    loadPercent,
    loaderHint,
    startPlayable,
    resetLoader,
    unmountIframe,
    schedulePrefetch,
  }
}
