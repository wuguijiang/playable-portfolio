<script setup>
import { ref } from 'vue'

defineProps({
  active: { type: Object, required: true },
  isLandscape: { type: Boolean, default: false },
  isLandscapeOnly: { type: Boolean, default: false },
  supportsOrientationSwitch: { type: Boolean, default: false },
  aspectLabel: { type: String, required: true },
  orientationButtonLabel: { type: String, required: true },
  orientationNote: { type: String, default: '' },
  showOrientationNote: { type: Boolean, default: false },
  isFullscreen: { type: Boolean, default: false },
  iframeMounted: { type: Boolean, default: false },
  iframeKey: { type: Number, default: 0 },
  showLoader: { type: Boolean, default: false },
  loadPhase: { type: String, default: 'download' },
  loadPercent: { type: Number, default: 0 },
  loaderHint: { type: String, default: '' },
  ringLength: { type: Number, default: 264 },
})

defineEmits(['load', 'reload', 'toggle-orientation', 'toggle-fullscreen'])

const iframeRef = ref(null)
defineExpose({ iframeRef })
</script>

<template>
  <section class="play-stage shell">
    <div class="stage-panel">
      <div
        class="play-frame"
        :class="{ 'is-landscape': isLandscape }"
        :style="{ '--game-primary': active.colors[0], '--game-secondary': active.colors[1] }"
      >
        <div class="phone-aura" aria-hidden="true"></div>

        <div class="phone-frame" :class="{ 'is-fullscreen': isFullscreen }">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-screen">
            <div v-if="!iframeMounted || !active.playableSrc" class="play-cover">
              <img :src="active.cover" :alt="`${active.subtitle}游戏封面`" decoding="async" />
              <div class="play-cover-scrim" aria-hidden="true"></div>
              <div class="play-cover-overlay">
                <button type="button" class="play-start" @click="$emit('load')">
                  <span class="play-icon" aria-hidden="true">▶</span>
                  <span>立即试玩</span>
                </button>
              </div>
              <span class="play-cover-tag">{{ aspectLabel }} · {{ active.dimension }}</span>
            </div>

            <iframe
              v-else
              ref="iframeRef"
              :key="iframeKey"
              :src="active.playableSrc"
              class="play-iframe"
              frameborder="0"
              allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
              allowfullscreen
              scrolling="no"
              :title="`${active.title} 试玩广告`"
            ></iframe>

            <transition name="play-loader">
              <div v-if="showLoader" class="play-loader">
                <img class="play-loader-bg" :src="active.cover" alt="" aria-hidden="true" decoding="async" />
                <div class="play-loader-veil" aria-hidden="true"></div>
                <div class="play-loader-body">
                  <svg class="play-loader-ring" viewBox="0 0 100 100" aria-hidden="true">
                    <circle class="play-loader-track" cx="50" cy="50" r="42" />
                    <circle
                      v-if="loadPhase === 'download'"
                      class="play-loader-bar"
                      cx="50"
                      cy="50"
                      r="42"
                      :stroke-dasharray="ringLength"
                      :stroke-dashoffset="ringLength * (1 - loadPercent / 100)"
                    />
                    <circle v-else class="play-loader-spin" cx="50" cy="50" r="42" />
                  </svg>
                  <span v-if="loadPhase === 'download'" class="play-loader-num">
                    {{ Math.round(loadPercent) }}<i>%</i>
                  </span>
                  <span v-else class="play-loader-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                </div>
                <p class="play-loader-hint">{{ loaderHint }}</p>
              </div>
            </transition>
          </div>
          <div class="phone-home" aria-hidden="true"></div>
        </div>

        <div class="play-frame-actions">
          <div class="play-frame-buttons">
            <button
              v-if="supportsOrientationSwitch"
              type="button"
              class="play-orientation"
              @click="$emit('toggle-orientation')"
            >↔ {{ orientationButtonLabel }}</button>
            <button
              v-if="iframeMounted && active.playableSrc"
              type="button"
              class="play-reload"
              @click="$emit('reload')"
            >↻ 重新加载</button>
            <button
              v-if="iframeMounted && active.playableSrc"
              type="button"
              class="play-fullscreen"
              :aria-pressed="isFullscreen"
              @click="$emit('toggle-fullscreen')"
            >{{ isFullscreen ? '✕ 退出全屏' : '⛶ 全屏' }}</button>
          </div>
          <span class="play-frame-tip">{{ active.iframeTip }}</span>
        </div>
      </div>

      <aside class="play-info">
        <div class="play-info-head">
          <p class="eyebrow">
            <span class="dot" aria-hidden="true"></span>
            {{ active.type }} · {{ active.label }}
          </p>
          <span class="play-group-pill" :class="active.group === '试玩' ? 'is-playable' : 'is-mini'">
            {{ active.group }}
          </span>
        </div>

        <h2>{{ active.title }}</h2>
        <p class="play-subtitle">{{ active.subtitle }}</p>
        <p class="play-desc">{{ active.longDescription || active.description }}</p>

        <div class="play-spec">
          <div><span>引擎</span><b>{{ active.engine }}</b></div>
          <div><span>形态</span><b>{{ active.dimension }} 游戏</b></div>
          <div><span>平台</span><b>{{ active.platform }}</b></div>
        </div>

        <div class="play-tags">
          <span v-for="tag in active.tags" :key="tag">{{ tag }}</span>
        </div>

        <div v-if="showOrientationNote" class="play-orientation-note">
          <b>{{ isLandscapeOnly ? '横屏试玩' : '横竖屏切换' }}</b>
          <p>{{ orientationNote }}</p>
        </div>

        <div v-if="active.controls" class="play-control-tips">
          <h4>怎么玩</h4>
          <ul>
            <li v-for="(control, idx) in active.controls" :key="control">
              <span class="tip-step">{{ idx + 1 }}</span>
              <span>{{ control }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.play-stage {
  padding: 12px 0 48px;
}

.stage-panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 48px;
  align-items: start;
  padding: 36px;
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: var(--surface);
  box-shadow: var(--shadow-card);
}

.play-frame {
  position: relative;
  width: 326px;
  flex: none;
  transition: width 0.28s var(--ease-out);
}

.play-frame.is-landscape {
  width: min(560px, 50vw);
}

.phone-aura {
  position: absolute;
  inset: 14px -10px 44px;
  border-radius: 40px;
  background: linear-gradient(145deg, var(--game-primary), var(--game-secondary));
  opacity: 0.22;
  filter: blur(26px);
  pointer-events: none;
  transition: background 0.35s ease;
}

.phone-frame {
  position: relative;
  z-index: 1;
  width: 100%;
  aspect-ratio: 9 / 16;
  border-radius: 36px;
  background: linear-gradient(155deg, #253440 0%, #101920 55%, #1d2a34 100%);
  padding: 11px;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.14),
    0 26px 52px -24px rgba(13, 29, 38, 0.45);
  transition: aspect-ratio 0.28s ease, border-radius 0.28s ease, padding 0.28s ease;
}

.play-frame.is-landscape .phone-frame {
  aspect-ratio: 16 / 9;
  border-radius: 30px;
  padding: 10px;
}

.phone-notch {
  position: absolute;
  top: 17px;
  left: 50%;
  transform: translateX(-50%);
  width: 88px;
  height: 16px;
  border-radius: 999px;
  background: rgba(8, 13, 18, 0.72);
  z-index: 4;
}

.play-frame.is-landscape .phone-notch {
  top: 50%;
  left: 11px;
  width: 16px;
  height: 88px;
  transform: translateY(-50%);
}

.phone-screen {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 25px;
  overflow: hidden;
  background: #0d1820;
}

.play-cover {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}

.play-cover img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.play-frame.is-landscape .play-cover img {
  object-position: center 8%;
}

.play-cover-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: radial-gradient(circle at 50% 50%, rgba(10, 18, 26, 0.22) 0%, rgba(10, 18, 26, 0.5) 100%);
}

.play-cover-overlay {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.play-start {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  background: rgba(13, 29, 38, 0.9);
  backdrop-filter: blur(8px);
  color: #fff;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.02em;
  box-shadow: 0 16px 32px -12px rgba(0, 0, 0, 0.55);
  transition: transform 0.22s var(--ease-out), background-color 0.22s ease, border-color 0.22s ease;
}

.play-start:hover {
  background: var(--primary);
  border-color: var(--primary-mint);
  transform: scale(1.06);
}

.play-icon {
  font-size: 13px;
}

/* 角标移至左下角，避免压住顶部游戏标题 */
.play-cover-tag {
  position: absolute;
  left: 14px;
  bottom: 18px;
  z-index: 3;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(13, 29, 38, 0.78);
  backdrop-filter: blur(6px);
  color: #f0f9f7;
  border: 1px solid rgba(255, 255, 255, 0.16);
  font: 600 10.5px var(--font-mono);
  letter-spacing: 0.04em;
}

.play-iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: #0d1820;
}

/* 加载遮罩 */
.play-loader {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  overflow: hidden;
}

.play-loader-leave-active { transition: opacity 0.45s ease; }
.play-loader-leave-to { opacity: 0; }

.play-loader-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.08);
  filter: blur(2px);
}

.play-loader-veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    120% 76% at 50% 44%,
    rgba(13, 29, 38, 0.44) 0%,
    rgba(13, 29, 38, 0.68) 56%,
    rgba(13, 29, 38, 0.92) 100%
  );
}

.play-loader-body {
  position: relative;
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
}

.play-loader-ring { position: absolute; inset: 0; width: 100%; height: 100%; }
.play-loader-track { fill: none; stroke: rgba(255, 255, 255, 0.24); stroke-width: 6.5; }
.play-loader-bar {
  fill: none;
  stroke: var(--primary-mint);
  stroke-width: 6.5;
  stroke-linecap: round;
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
  transition: stroke-dashoffset 0.2s linear;
  filter: drop-shadow(0 0 8px rgba(85, 214, 187, 0.65));
}

.play-loader-spin {
  fill: none;
  stroke: var(--primary-mint);
  stroke-width: 6.5;
  stroke-linecap: round;
  stroke-dasharray: 58 206;
  transform-origin: 50% 50%;
  animation: play-loader-turn 1.05s linear infinite;
  filter: drop-shadow(0 0 8px rgba(85, 214, 187, 0.65));
}

@keyframes play-loader-turn {
  from { transform: rotate(-90deg); }
  to { transform: rotate(270deg); }
}

.play-loader-num {
  position: relative;
  color: #fff;
  font: 800 26px/1 var(--font-display);
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.play-loader-num i { font-size: 13px; font-style: normal; margin-left: 1px; opacity: 0.78; }

.play-loader-dots { position: relative; display: flex; gap: 5px; }
.play-loader-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary-mint);
  animation: play-loader-bounce 1.15s ease-in-out infinite;
}
.play-loader-dots i:nth-child(2) { animation-delay: 0.16s; }
.play-loader-dots i:nth-child(3) { animation-delay: 0.32s; }

@keyframes play-loader-bounce {
  0%, 80%, 100% { transform: translateY(1px); opacity: 0.4; }
  40% { transform: translateY(-6px); opacity: 1; }
}

.play-loader-hint {
  position: relative;
  padding: 0 24px;
  text-align: center;
  color: rgba(255, 255, 255, 0.94);
  font-size: 13px;
  font-weight: 600;
}

.phone-home {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 76px;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
  z-index: 4;
}

.play-frame.is-landscape .phone-home {
  right: 5px;
  bottom: 50%;
  left: auto;
  width: 3px;
  height: 72px;
  transform: translateY(50%);
}

/* 全屏模式（刻意不加 backdrop blur 与大模糊阴影，保障 WebGL 帧率） */
.phone-frame.is-fullscreen {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 201;
  transform: translate(-50%, -50%);
  width: min(94vw, calc(88vh * 9 / 16));
  height: auto;
  aspect-ratio: 9 / 16;
  border-radius: 34px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.12);
  animation: play-fs-pop 0.26s var(--ease-out);
}

.play-frame.is-landscape .phone-frame.is-fullscreen {
  width: min(94vw, calc(88vh * 16 / 9));
  aspect-ratio: 16 / 9;
  border-radius: 28px;
}

@keyframes play-fs-pop {
  from { opacity: 0.5; transform: translate(-50%, -50%) scale(0.94); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

.play-frame-actions {
  position: relative;
  z-index: 1;
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.play-frame-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.play-reload,
.play-orientation,
.play-fullscreen {
  padding: 8px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-2);
  font: 600 12px var(--font-mono);
  letter-spacing: 0.03em;
  transition: all 0.2s var(--ease-out);
}

.play-reload:hover,
.play-fullscreen:hover {
  border-color: var(--ink);
  color: var(--ink);
}

.play-fullscreen[aria-pressed='true'] {
  border-color: var(--ink);
  background: var(--ink);
  color: #fff;
}

.play-orientation {
  border-color: var(--ink);
  background: var(--ink);
  color: #fff;
}

.play-orientation:hover {
  border-color: var(--primary);
  background: var(--primary);
  transform: translateY(-1px);
}

.play-frame-tip {
  flex: 1;
  min-width: 140px;
  color: var(--muted);
  font: 500 11px var(--font-mono);
  line-height: 1.5;
  text-align: right;
}

/* 右侧游戏档案 */
.play-info {
  padding-top: 4px;
}

.play-info-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.play-info-head .eyebrow {
  margin-bottom: 0;
}

.play-group-pill {
  padding: 4px 11px;
  border-radius: 999px;
  font: 700 11px var(--font-mono);
  letter-spacing: 0.04em;
}

.play-group-pill.is-playable {
  background: var(--primary-soft);
  color: var(--primary-hover);
  border: 1px solid var(--primary-border);
}

.play-group-pill.is-mini {
  background: var(--surface-soft);
  color: var(--ink-2);
  border: 1px solid var(--line);
}

.play-info h2 {
  margin-top: 14px;
  font-family: var(--font-display);
  font-size: clamp(30px, 3.2vw, 42px);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.play-subtitle {
  margin-top: 6px;
  color: var(--primary-hover);
  font-size: 15.5px;
  font-weight: 700;
}

.play-desc {
  margin-top: 16px;
  color: var(--ink-2);
  font-size: 14.8px;
  line-height: 1.9;
}

.play-spec {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 22px;
}

.play-spec > div {
  display: grid;
  gap: 4px;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  background: var(--bg);
  border: 1px solid var(--line-2);
}

.play-spec span {
  font: 500 10.5px var(--font-mono);
  letter-spacing: 0.08em;
  color: var(--muted);
  text-transform: uppercase;
}

.play-spec b {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink);
}

.play-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 18px;
}

.play-tags span {
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--primary-border);
  color: var(--primary-hover);
  font: 500 11.5px var(--font-mono);
}

.play-orientation-note {
  margin-top: 18px;
  padding: 14px 16px;
  border: 1px solid var(--primary-border);
  border-radius: var(--radius-md);
  background: var(--primary-soft);
}

.play-orientation-note b {
  display: block;
  color: var(--primary-hover);
  font-size: 13px;
  font-weight: 800;
}

.play-orientation-note p {
  margin-top: 4px;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.7;
}

.play-control-tips {
  margin-top: 22px;
  padding: 20px 22px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--bg);
}

.play-control-tips h4 {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--ink);
  margin-bottom: 12px;
}

.play-control-tips ul {
  display: grid;
  gap: 9px;
}

.play-control-tips li {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.7;
}

.tip-step {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary-hover);
  font: 700 11px var(--font-mono);
}

@media (max-width: 960px) {
  .stage-panel {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 26px;
  }
  .play-frame {
    width: min(326px, 100%);
    margin: 0 auto;
  }
  .play-frame.is-landscape {
    width: min(560px, 100%);
  }
}

@media (max-width: 640px) {
  .stage-panel {
    padding: 20px 16px;
    border-radius: var(--radius);
  }
  .play-spec {
    grid-template-columns: 1fr;
  }
  .play-frame-tip {
    text-align: left;
  }
  .phone-frame.is-fullscreen {
    width: min(96vw, calc(84vh * 9 / 16));
    border-radius: 26px;
    padding: 8px;
  }
  .play-frame.is-landscape .phone-frame.is-fullscreen {
    width: min(96vw, calc(84vh * 16 / 9));
  }
}

@media (prefers-reduced-motion: reduce) {
  .play-loader-spin,
  .play-loader-dots i { animation-duration: 2.6s; }
  .play-loader-leave-active { transition-duration: 0.2s; }
  .phone-frame.is-fullscreen { animation: none; }
}
</style>
