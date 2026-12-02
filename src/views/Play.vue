<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { gameGroups, works } from '../data/works.js'
import { usePlayableLoader } from '../composables/usePlayableLoader.js'
import { useScrollCue } from '../composables/useScrollCue.js'
import PlayStage from '../components/play/PlayStage.vue'
import GameLibrary from '../components/play/GameLibrary.vue'

const route = useRoute()
const stageRef = ref(null)

// 默认选中猫了个猫（用户指定）
const activeId = ref('meow-meow')
const active = computed(() => works.find((w) => w.id === activeId.value) || works[0])

// 横竖屏状态
const orientationMode = ref('portrait')
const supportsOrientationSwitch = computed(() => Boolean(active.value.orientationSwitch))
const isLandscapeOnly = computed(() => active.value.orientation === 'landscape')
const isLandscape = computed(
  () =>
    isLandscapeOnly.value ||
    (supportsOrientationSwitch.value && orientationMode.value === 'landscape'),
)
const aspectLabel = computed(() => (isLandscape.value ? '16:9 · 横屏' : '9:16 · 竖屏'))
const orientationButtonLabel = computed(() => (isLandscape.value ? '切到竖屏' : '切到横屏'))
const orientationNote = computed(() => {
  if (supportsOrientationSwitch.value) return active.value.orientationSwitch?.hint || ''
  if (isLandscapeOnly.value) return '本作为横屏作品，试玩框已自动横置成 16:9，点「立即试玩」直接开玩。'
  return ''
})
const showOrientationNote = computed(() => supportsOrientationSwitch.value || isLandscapeOnly.value)

function resetOrientationForActive() {
  orientationMode.value = active.value.orientationSwitch?.defaultMode || 'portrait'
}

function toggleOrientation() {
  if (!supportsOrientationSwitch.value) return
  orientationMode.value = isLandscape.value ? 'portrait' : 'landscape'
  nextTick(() => {
    const frameWindow = stageRef.value?.iframeRef?.contentWindow
    if (frameWindow) frameWindow.dispatchEvent(new frameWindow.Event('resize'))
  })
}

// 全屏试玩（不复制 iframe，保留游戏进度）
const isFullscreen = ref(false)

function openFullscreen() {
  isFullscreen.value = true
  document.body.style.overflow = 'hidden'
}

function closeFullscreen() {
  if (!isFullscreen.value) return
  isFullscreen.value = false
  document.body.style.overflow = ''
}

function toggleFullscreen() {
  if (isFullscreen.value) closeFullscreen()
  else openFullscreen()
}

function onFullscreenKey(e) {
  if (e.key === 'Escape') closeFullscreen()
}

// 试玩加载器 & 空闲预取
const {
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
} = usePlayableLoader(
  () => stageRef.value?.iframeRef,
  () => active.value?.playableSrc,
)

// 「回到试玩」浮动按钮
const { visible: showScrollCue, scrollToTarget: scrollToPlayer } = useScrollCue('.play-frame')

function syncFromQuery() {
  const idx = Number(route.query.game)
  if (Number.isInteger(idx) && idx >= 0 && idx < works.length) {
    const target = works[idx]
    if (target) {
      activeId.value = target.id
      unmountIframe()
    }
  }
}

function selectGame(game) {
  resetLoader()
  activeId.value = game.id
  unmountIframe()
}

watch(() => route.query.game, syncFromQuery)

watch(activeId, () => {
  resetLoader()
  closeFullscreen()
  resetOrientationForActive()
  nextTick(() => {
    const stage = document.querySelector('.play-stage')
    if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
  schedulePrefetch()
})

onMounted(() => {
  syncFromQuery()
  schedulePrefetch()
  window.addEventListener('keydown', onFullscreenKey)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onFullscreenKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <main class="page play-page">
    <section class="play-hero shell">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span> PLAY / TRY NOW</p>
      <h1>亲自动手，<em>体验一下</em>。</h1>
      <p class="play-hero-intro">
        下面是我用 Cocos Creator 与 Web 技术真实打包的小游戏与试玩广告：竖屏作品默认 9:16，
        横屏作品会自动横置为 16:9，点开即可直接上手试玩。
      </p>
    </section>

    <PlayStage
      ref="stageRef"
      :active="active"
      :is-landscape="isLandscape"
      :is-landscape-only="isLandscapeOnly"
      :supports-orientation-switch="supportsOrientationSwitch"
      :aspect-label="aspectLabel"
      :orientation-button-label="orientationButtonLabel"
      :orientation-note="orientationNote"
      :show-orientation-note="showOrientationNote"
      :is-fullscreen="isFullscreen"
      :iframe-mounted="iframeMounted"
      :iframe-key="iframeKey"
      :show-loader="showLoader"
      :load-phase="loadPhase"
      :load-percent="loadPercent"
      :loader-hint="loaderHint"
      :ring-length="RING_LENGTH"
      @load="startPlayable()"
      @reload="startPlayable()"
      @toggle-orientation="toggleOrientation"
      @toggle-fullscreen="toggleFullscreen"
    />

    <GameLibrary
      :works="works"
      :game-groups="gameGroups"
      :active-id="activeId"
      @select="selectGame"
    />

    <button
      v-if="showScrollCue && !isFullscreen"
      type="button"
      class="play-scroll-cue"
      title="把试玩屏幕滚到视口正中"
      @click="scrollToPlayer"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
        <path d="M12 8.6v6" />
        <path d="M9.6 12.3 12 14.7l2.4-2.4" />
      </svg>
      <span>回到试玩</span>
    </button>

    <Teleport to="body">
      <div v-if="isFullscreen" class="play-fullscreen-backdrop" @click="closeFullscreen">
        <span class="play-fullscreen-hint">点击空白处退出全屏 · 或按 Esc</span>
      </div>
    </Teleport>
  </main>
</template>

<style scoped>
.play-page {
  padding-top: 16px;
}

.play-hero {
  padding: 36px 0 24px;
}

.play-hero h1 {
  font-size: clamp(34px, 4.6vw, 56px);
  line-height: 1.1;
  letter-spacing: -0.045em;
  font-weight: 900;
  color: var(--ink);
}

.play-hero h1 em {
  font-style: normal;
  color: var(--primary);
}

.play-hero-intro {
  margin-top: 14px;
  max-width: 640px;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.85;
}

.play-scroll-cue {
  position: fixed;
  top: 50%;
  right: 22px;
  z-index: 90;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px 10px 13px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: 700 12px var(--font-mono);
  letter-spacing: 0.03em;
  transform: translateY(-50%);
  box-shadow: var(--shadow-card);
  transition: color 0.2s, border-color 0.2s, box-shadow 0.2s;
  animation: play-cue-in 0.26s var(--ease-out);
}

.play-scroll-cue:hover {
  border-color: var(--primary);
  color: var(--primary);
  box-shadow: var(--shadow-hover);
}

.play-scroll-cue svg {
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@keyframes play-cue-in {
  from { opacity: 0; transform: translateY(-50%) translateX(12px); }
  to { opacity: 1; transform: translateY(-50%) translateX(0); }
}

@media (max-width: 900px) {
  .play-scroll-cue { right: 14px; padding: 11px; }
  .play-scroll-cue span { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .play-scroll-cue { animation: none; }
}
</style>

<style>
/* Teleport 到 body 的全屏遮罩（刻意不加 backdrop-filter 以保障 WebGL 帧率） */
.play-fullscreen-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(6, 12, 18, 0.92);
  animation: play-fs-fade 0.22s ease;
  cursor: zoom-out;
}

@keyframes play-fs-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.play-fullscreen-hint {
  position: absolute;
  left: 50%;
  bottom: max(18px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  color: rgba(255, 255, 255, 0.62);
  font: 500 12.5px var(--font-mono);
  letter-spacing: 0.04em;
  white-space: nowrap;
  pointer-events: none;
}

@media (max-width: 640px) {
  .play-fullscreen-hint { font-size: 11.5px; }
}
</style>
