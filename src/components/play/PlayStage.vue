<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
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

const coverTip = computed(() =>
  (props.active?.iframeTip || '').replace(/^已挂载\s*[·・]\s*/, ''),
)
</script>

<template>
  <section class="play-stage shell">
    <div class="stage-card" :style="{ '--game-primary': active.colors[0], '--game-secondary': active.colors[1] }">
      <!-- 顶部控制栏：标题与所有操作都在画面外，绝不遮挡游戏 -->
      <header class="stage-toolbar">
        <div class="toolbar-title">
          <span class="toolbar-dot" aria-hidden="true"></span>
          <strong>{{ active.subtitle }}</strong>
          <span class="toolbar-chip">{{ aspectLabel }}</span>
          <span class="toolbar-chip is-dim">{{ active.dimension }}</span>
        </div>

        <div class="toolbar-actions">
          <button
            v-if="supportsOrientationSwitch"
            type="button"
            class="tool-btn is-accent"
            @click="$emit('toggle-orientation')"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
              <path d="M18 8l3 3-3 3M21 11h-4" />
            </svg>
            <span>{{ orientationButtonLabel }}</span>
          </button>

          <button
            v-if="iframeMounted && active.playableSrc"
            type="button"
            class="tool-btn"
            @click="$emit('reload')"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.7" />
              <path d="M20 3v5.7h-5.7" />
            </svg>
            <span>重开</span>
          </button>

          <button
            v-if="active.playableSrc"
            type="button"
            class="tool-btn"
            :class="{ 'is-active': isFullscreen }"
            :aria-pressed="isFullscreen"
            @click="$emit('toggle-fullscreen')"
          >
            <svg v-if="!isFullscreen" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
            </svg>
            <span>{{ isFullscreen ? '退出放大' : '沉浸放大' }}</span>
          </button>

          <a
            v-if="active.playableSrc"
            :href="active.playableSrc"
            target="_blank"
            rel="noopener"
            class="tool-btn"
            title="在独立标签页全屏打开"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9" />
              <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
            </svg>
            <span>新窗口</span>
          </a>
        </div>
      </header>

      <!-- 居中无遮挡试玩舞台（无大黑边、无灵动岛、无假 Home 条） -->
      <div class="stage-theater">
        <div class="theater-aura" aria-hidden="true"></div>

        <div
          class="play-frame"
          :class="{ 'is-landscape': isLandscape, 'is-fullscreen': isFullscreen }"
        >
          <div class="play-screen">
            <div v-if="!iframeMounted || !active.playableSrc" class="play-cover">
              <img :src="active.cover" :alt="`${active.subtitle}游戏封面`" fetchpriority="high" decoding="async" />
              <div class="play-cover-scrim" aria-hidden="true"></div>
              <div class="play-cover-overlay">
                <button type="button" class="play-start" @click="$emit('load')">
                  <span class="play-icon" aria-hidden="true">▶</span>
                  <span>立即试玩</span>
                </button>
                <span v-if="coverTip" class="play-cover-sub">{{ coverTip }}</span>
              </div>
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
        </div>

        <p v-if="iframeMounted && active.iframeTip" class="theater-tip">{{ active.iframeTip }}</p>
      </div>

      <!-- 下方三栏清爽游戏信息：视觉居中、不挤占试玩空间 -->
      <div class="stage-info">
        <div class="info-overview">
          <div class="info-head">
            <p class="eyebrow">
              <span class="dot" aria-hidden="true"></span>
              {{ active.type }} · {{ active.label }}
            </p>
            <span class="play-group-pill" :class="active.group === '试玩' ? 'is-playable' : 'is-mini'">
              {{ active.group }}
            </span>
          </div>
          <h2>{{ active.subtitle }}</h2>
          <p class="info-desc">{{ active.description }}</p>
          <div class="play-tags">
            <span v-for="tag in active.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>

        <div class="info-meta">
          <h4>规格参数</h4>
          <dl class="play-spec">
            <div><dt>引擎</dt><dd>{{ active.engine }}</dd></div>
            <div><dt>形态</dt><dd>{{ active.dimension }} 游戏</dd></div>
            <div><dt>屏幕</dt><dd>{{ aspectLabel }}</dd></div>
            <div><dt>平台</dt><dd>{{ active.platform }}</dd></div>
          </dl>
          <div v-if="showOrientationNote" class="play-orientation-note">
            <b>{{ isLandscapeOnly ? '横屏作品' : '支持横竖屏切换' }}</b>
            <p>{{ orientationNote }}</p>
          </div>
        </div>

        <div v-if="active.controls" class="info-controls">
          <h4>怎么玩</h4>
          <ul>
            <li v-for="(control, idx) in active.controls" :key="control">
              <span class="tip-step">{{ idx + 1 }}</span>
              <span>{{ control }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.play-stage {
  padding: 6px 0 44px;
  scroll-margin-top: 84px;
}

.stage-card {
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

/* ---------- 顶部控制栏 ---------- */
.stage-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  padding: 11px 22px;
  border-bottom: 1px solid var(--line-2);
  background: rgba(255, 255, 255, 0.92);
}

.toolbar-title {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  min-width: 0;
}

.toolbar-dot {
  width: 9px;
  height: 9px;
  flex: none;
  border-radius: 50%;
  background: var(--game-primary);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--game-primary) 18%, transparent);
}

.toolbar-title strong {
  font-size: 17px;
  font-weight: 900;
  color: var(--ink);
  letter-spacing: -0.02em;
}

.toolbar-chip {
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--primary-soft);
  color: var(--primary-hover);
  font: 600 10.5px var(--font-mono);
  white-space: nowrap;
}

.toolbar-chip.is-dim {
  background: var(--surface-soft);
  color: var(--ink-2);
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 13px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-2);
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
  transition: all 0.2s var(--ease-out);
}

.tool-btn svg {
  width: 14px;
  height: 14px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tool-btn:hover {
  border-color: var(--ink);
  color: var(--ink);
  background: var(--surface-soft);
}

.tool-btn.is-accent {
  background: var(--ink);
  border-color: var(--ink);
  color: #fff;
}

.tool-btn.is-accent:hover {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

.tool-btn.is-active {
  background: var(--primary);
  border-color: var(--primary);
  color: #fff;
}

/* ---------- 居中无遮挡试玩舞台 ---------- */
.stage-theater {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 18px 20px;
  background:
    radial-gradient(60% 70% at 50% 45%, color-mix(in srgb, var(--game-primary) 13%, transparent) 0%, transparent 72%),
    linear-gradient(180deg, #f3f7f9 0%, #eaf1f4 100%);
  border-bottom: 1px solid var(--line-2);
}

.theater-aura {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(90deg, rgba(13, 29, 38, 0.035) 1px, transparent 1px),
    linear-gradient(rgba(13, 29, 38, 0.035) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 70% 80% at 50% 50%, #000 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 70% 80% at 50% 50%, #000 30%, transparent 100%);
}

/* 精确扣掉顶栏(70) + 一行文字(38) + 控制栏(58) + 上下留白(62)，保证任何屏幕一屏完整无遮挡 */
.play-frame {
  position: relative;
  z-index: 1;
  width: min(390px, 100%, calc(min(690px, calc(100dvh - 228px)) * 9 / 16));
  max-height: min(690px, calc(100dvh - 228px));
  aspect-ratio: 9 / 16;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(13, 29, 38, 0.14);
  background: #0d1820;
  box-shadow:
    0 20px 48px -20px rgba(13, 29, 38, 0.34),
    0 4px 12px -4px rgba(13, 29, 38, 0.1);
  transition: width 0.28s var(--ease-out), aspect-ratio 0.28s var(--ease-out), border-radius 0.25s ease;
}

/* 横屏大视野：同样一屏完整展示、不被底边切掉 */
.play-frame.is-landscape {
  width: min(920px, 100%, calc(min(560px, calc(100dvh - 228px)) * 16 / 9));
  max-height: min(560px, calc(100dvh - 228px));
  aspect-ratio: 16 / 9;
  border-radius: 16px;
}

.play-screen {
  position: relative;
  width: 100%;
  height: 100%;
  background: #0d1820;
  overflow: hidden;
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
  object-position: center 12%;
}

.play-cover-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: radial-gradient(circle at 50% 50%, rgba(10, 18, 26, 0.18) 0%, rgba(10, 18, 26, 0.52) 100%);
}

.play-cover-overlay {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 0 20px;
  text-align: center;
}

.play-start {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 999px;
  background: rgba(13, 29, 38, 0.9);
  backdrop-filter: blur(8px);
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.02em;
  box-shadow: 0 18px 36px -12px rgba(0, 0, 0, 0.6);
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

.play-cover-sub {
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(10, 18, 26, 0.68);
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
  font-weight: 500;
}

.play-iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: #0d1820;
}

.theater-tip {
  position: relative;
  z-index: 1;
  margin-top: 14px;
  color: var(--muted);
  font: 500 12px var(--font-mono);
  text-align: center;
}

/* ---------- 沉浸放大模式（无黑边、近乎顶天立地） ---------- */
.play-frame.is-fullscreen {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 201;
  transform: translate(-50%, -50%);
  width: min(94vw, calc(92dvh * 9 / 16));
  height: auto;
  max-height: 92dvh;
  aspect-ratio: 9 / 16;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.55);
  animation: play-fs-pop 0.22s var(--ease-out);
}

.play-frame.is-landscape.is-fullscreen {
  width: min(95vw, calc(90dvh * 16 / 9));
  max-height: 90dvh;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
}

@keyframes play-fs-pop {
  from { opacity: 0.6; transform: translate(-50%, -50%) scale(0.95); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

/* ---------- 加载遮罩 ---------- */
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

/* ---------- 下方三栏游戏档案 ---------- */
.stage-info {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr 1fr;
  gap: 28px;
  padding: 30px 32px 34px;
}

.info-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.info-head .eyebrow {
  margin-bottom: 0;
}

.play-group-pill {
  padding: 4px 11px;
  border-radius: 999px;
  font: 700 11px var(--font-mono);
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

.info-overview h2 {
  margin-top: 12px;
  font-size: 26px;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.info-desc {
  margin-top: 12px;
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.85;
}

.play-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 16px;
}

.play-tags span {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface-tint);
  border: 1px solid var(--primary-border);
  color: var(--primary-hover);
  font: 500 11px var(--font-mono);
}

.info-meta h4,
.info-controls h4 {
  font-size: 13px;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 12px;
  letter-spacing: 0.03em;
}

.play-spec {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}

.play-spec > div {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background: var(--bg);
  border: 1px solid var(--line-2);
}

.play-spec dt {
  font: 500 10px var(--font-mono);
  color: var(--muted);
  letter-spacing: 0.06em;
}

.play-spec dd {
  margin-top: 3px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ink);
}

.play-orientation-note {
  margin-top: 12px;
  padding: 11px 13px;
  border: 1px solid var(--primary-border);
  border-radius: var(--radius-sm);
  background: var(--primary-soft);
}

.play-orientation-note b {
  display: block;
  color: var(--primary-hover);
  font-size: 12px;
  font-weight: 800;
}

.play-orientation-note p {
  margin-top: 3px;
  color: var(--ink-2);
  font-size: 12px;
  line-height: 1.65;
}

.info-controls {
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--bg);
  align-self: start;
}

.info-controls ul {
  display: grid;
  gap: 10px;
}

.info-controls li {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  color: var(--ink-2);
  font-size: 13px;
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

/* ---------- 平板与小屏电脑 ---------- */
@media (max-width: 1024px) {
  .stage-info {
    grid-template-columns: 1fr 1fr;
    padding: 26px 24px 28px;
  }
  .info-controls {
    grid-column: 1 / -1;
  }
}

/* ---------- 手机端深度适配：零黑边、零套娃、真全屏 ---------- */
@media (max-width: 640px) {
  .play-stage {
    width: 100%;
    padding: 0 0 28px;
  }
  .stage-card {
    border-radius: 0;
    border-left: 0;
    border-right: 0;
    box-shadow: none;
  }
  .stage-toolbar {
    padding: 12px 14px;
    gap: 10px;
  }
  .toolbar-title small {
    display: none;
  }
  .toolbar-actions {
    width: 100%;
    justify-content: flex-start;
  }
  .tool-btn {
    height: 38px;
    padding: 0 12px;
    font-size: 12px;
    flex: 1 1 auto;
    justify-content: center;
  }
  .stage-theater {
    padding: 8px 0 12px;
    background: var(--surface);
  }
  .theater-aura {
    display: none;
  }
  .play-frame {
    width: min(100%, calc((100dvh - 210px) * 9 / 16));
    max-height: calc(100dvh - 210px);
    aspect-ratio: 9 / 16;
    border-radius: 0;
    border-left: 0;
    border-right: 0;
    box-shadow: none;
  }
  .play-frame.is-landscape {
    width: 100%;
    max-height: none;
    aspect-ratio: 16 / 9;
    border-radius: 0;
  }
  /* 手机端沉浸放大 = 真贴边满屏，避开刘海和底部手势条 */
  .play-frame.is-fullscreen,
  .play-frame.is-landscape.is-fullscreen {
    inset: 0;
    top: 0;
    left: 0;
    transform: none;
    width: 100vw;
    height: 100dvh;
    max-height: 100dvh;
    aspect-ratio: auto;
    border-radius: 0;
    border: 0;
    box-shadow: none;
    padding-top: env(safe-area-inset-top);
    padding-bottom: env(safe-area-inset-bottom);
    animation: none;
  }
  .theater-tip {
    padding: 0 14px;
    margin-top: 10px;
    font-size: 11px;
  }
  .stage-info {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px 16px 24px;
  }
  .info-controls {
    padding: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .play-loader-spin,
  .play-loader-dots i { animation-duration: 2.6s; }
  .play-loader-leave-active { transition-duration: 0.2s; }
  .play-frame.is-fullscreen { animation: none; }
}
</style>
