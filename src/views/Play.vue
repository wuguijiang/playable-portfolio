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
  const raw = route.query.game
  if (raw == null || raw === '') return
  const byId = works.find((w) => w.id === String(raw))
  const idx = Number(raw)
  const target =
    byId || (Number.isInteger(idx) && idx >= 0 && idx < works.length ? works[idx] : null)
  if (target) {
    activeId.value = target.id
    unmountIframe()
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
    <p class="play-tagline shell">
      <strong>{{ works.length }}</strong> 个真实打包的试玩与小游戏 竖屏 9:16 横屏 16:9 点开即玩
    </p>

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
      <div v-if="isFullscreen" class="play-fullscreen-backdrop" @click="closeFullscreen"></div>
      <button
        v-if="isFullscreen"
        type="button"
        class="play-fs-close"
        aria-label="退出放大"
        @click="closeFullscreen"
      >
        <span>✕ 退出放大</span>
        <small>Esc</small>
      </button>
    </Teleport>
  </main>
</template>

<style scoped>
.play-page {
  padding-top: 0;
}

.play-tagline {
  padding: 12px 0 10px;
  text-align: center;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.play-tagline strong {
  color: var(--primary-hover);
  font-weight: 800;
}

@media (max-width: 640px) {
  .play-tagline {
    padding: 8px 0 6px;
    font-size: 12px;
  }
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
  background: rgba(6, 12, 18, 0.9);
  animation: play-fs-fade 0.2s ease;
  cursor: zoom-out;
}

@keyframes play-fs-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

.play-fs-close {
  position: fixed;
  top: max(16px, env(safe-area-inset-top));
  right: max(16px, env(safe-area-inset-right));
  z-index: 205;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  background: rgba(13, 29, 38, 0.88);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.play-fs-close:hover {
  background: var(--primary);
  border-color: var(--primary-mint);
  transform: translateY(-1px);
}

.play-fs-close small {
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.14);
  font: 600 10.5px var(--font-mono);
  color: rgba(255, 255, 255, 0.85);
}

@media (max-width: 640px) {
  .play-fs-close {
    height: 36px;
    padding: 0 12px;
    font-size: 12px;
    top: max(10px, env(safe-area-inset-top));
    right: max(10px, env(safe-area-inset-right));
  }
  .play-fs-close small {
    display: none;
  }
}
</style>
