<script setup>
defineProps({
  tools: { type: Array, required: true },
  activeIndex: { type: Number, required: true },
  activeTool: { type: Object, required: true },
})

defineEmits(['select', 'move', 'scroll-details', 'preview-image'])
</script>

<template>
  <section class="tool-hero" :class="`tool-hero--${activeTool.theme}`">
    <div class="tool-hero-grid" aria-hidden="true"></div>

    <div class="tool-hero-inner shell">
      <div class="tool-hero-copy">
        <p class="eyebrow">
          <span class="dot" aria-hidden="true"></span>
          {{ activeTool.eyebrow }}
        </p>
        <h1>
          <span>{{ activeTool.title }}</span>
          <em>{{ activeTool.accent }}</em>
        </h1>
        <p class="tool-hero-text">{{ activeTool.description }}</p>

        <div class="tool-hero-actions">
          <button class="btn hero-btn-primary" type="button" @click="$emit('scroll-details')">
            查看工具详情 ↓
          </button>
          <button class="btn hero-btn-ghost" type="button" @click="$emit('move', 1)">
            下一个工具 →
          </button>
        </div>

        <div class="tool-hero-facts" aria-label="当前工具标签">
          <span v-for="tag in activeTool.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>

      <figure
        class="tool-hero-window"
        :class="`tool-hero-window--${activeTool.id}`"
        @click="$emit('preview-image', { src: activeTool.image, caption: activeTool.caption })"
      >
        <div class="window-bar">
          <div class="window-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="window-name">{{ activeTool.index }} / {{ activeTool.navTitle }}</span>
          <span class="window-status">
            <i aria-hidden="true"></i>
            {{ activeTool.id === 'mcp' ? 'Codex 已接入' : '独立工具' }}
          </span>
        </div>
        <div class="window-body">
          <img :src="activeTool.image" :alt="activeTool.alt" decoding="async" />
        </div>
        <figcaption>{{ activeTool.caption }}</figcaption>
      </figure>
    </div>

    <div class="tool-hero-pagination" role="tablist" aria-label="工具轮播">
      <button
        v-for="(tool, index) in tools"
        :key="tool.id"
        type="button"
        role="tab"
        :aria-selected="activeIndex === index"
        :aria-label="`切换到${tool.navTitle}`"
        :title="tool.navTitle"
        :class="{ active: activeIndex === index }"
        @click="$emit('select', index)"
      ></button>
    </div>
  </section>
</template>

<style scoped>
.tool-hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-height: clamp(580px, calc(100svh - 156px), 780px);
  overflow: hidden;
  color: #edf6f7;
  background:
    radial-gradient(60% 80% at 92% 10%, rgba(85, 214, 187, 0.18) 0%, transparent 62%),
    var(--surface-dark);
  transition: background-color 0.4s ease, color 0.35s ease;
}

.tool-hero-grid {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    linear-gradient(90deg, rgba(85, 214, 187, 0.08) 1px, transparent 1px),
    linear-gradient(rgba(85, 214, 187, 0.08) 1px, transparent 1px);
  background-size: 52px 52px;
  mask-image: radial-gradient(ellipse 90% 85% at 50% 45%, #000 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 90% 85% at 50% 45%, #000 30%, transparent 100%);
}

.tool-hero-inner {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 0.96fr) minmax(340px, 1.04fr);
  gap: clamp(36px, 6vw, 80px);
  align-items: center;
  padding: 64px 0 44px;
}

.tool-hero .eyebrow {
  color: #9dc0c8;
  letter-spacing: 0.1em;
}

.tool-hero .eyebrow .dot {
  background: var(--primary-mint);
  box-shadow: 0 0 0 4px rgba(85, 214, 187, 0.18);
}

.tool-hero h1 {
  font-size: clamp(42px, 5vw, 68px);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.tool-hero h1 > span,
.tool-hero h1 em {
  display: block;
}

.tool-hero h1 em {
  color: var(--primary-mint);
  font-style: normal;
}

.tool-hero-text {
  max-width: 560px;
  margin-top: 22px;
  color: #b7cbd4;
  font-size: 15.5px;
  line-height: 1.88;
}

.tool-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.hero-btn-primary {
  background: var(--primary-mint);
  color: #0b2026;
  font-weight: 800;
}

.hero-btn-primary:hover {
  background: #7ee4cf;
  transform: translateY(-2px);
  box-shadow: 0 12px 26px -12px rgba(85, 214, 187, 0.5);
}

.hero-btn-ghost {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.18);
  color: #edf6f7;
}

.hero-btn-ghost:hover {
  border-color: var(--primary-mint);
  color: var(--primary-mint);
  transform: translateY(-2px);
}

.tool-hero-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 30px;
}

.tool-hero-facts span {
  padding: 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  color: #bad3db;
  font: 500 11px var(--font-mono);
}

/* 统一窗口展示框 */
.tool-hero-window {
  margin: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius);
  background: #17252f;
  box-shadow: 0 28px 64px -22px rgba(0, 0, 0, 0.55);
  cursor: zoom-in;
  transition: transform 0.28s var(--ease-out), border-color 0.28s ease;
}

.tool-hero-window:hover {
  transform: translateY(-3px);
  border-color: rgba(85, 214, 187, 0.45);
}

.window-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: #111c24;
}

.window-dots {
  display: flex;
  gap: 6px;
}

.window-dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
}

.window-name {
  color: #acc2cc;
  font: 500 11px var(--font-mono);
}

.window-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #cde6e8;
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
}

.window-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary-mint);
  box-shadow: 0 0 0 3px rgba(85, 214, 187, 0.2);
}

.window-body {
  background: #13202a;
}

.window-body img {
  width: 100%;
  height: clamp(320px, 42vh, 450px);
  object-fit: cover;
  object-position: center top;
}

.tool-hero-window--desktop-assistant .window-body img,
.tool-hero-window--image-compressor .window-body img,
.tool-hero-window--playable-sandbox .window-body img,
.tool-hero-window--zhilingqiu .window-body img {
  object-fit: contain;
  padding: 12px;
}

.tool-hero-window figcaption {
  padding: 12px 16px;
  color: #a4bbc6;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: #111c24;
  font-size: 12.5px;
  line-height: 1.6;
}

/* 浅色系主题变体（保持统一结构，微调色调） */
.tool-hero--assistant,
.tool-hero--sandbox,
.tool-hero--compressor,
.tool-hero--zhilingqiu {
  color: var(--ink);
}

.tool-hero--assistant {
  background:
    radial-gradient(60% 80% at 90% 10%, rgba(37, 99, 235, 0.14) 0%, transparent 62%),
    #edf3fc;
}

.tool-hero--sandbox {
  background:
    radial-gradient(60% 80% at 90% 10%, rgba(14, 165, 233, 0.16) 0%, transparent 62%),
    #e8f5fc;
}

.tool-hero--compressor {
  background:
    radial-gradient(60% 80% at 90% 10%, rgba(13, 138, 114, 0.14) 0%, transparent 62%),
    #eef8f6;
}

.tool-hero--zhilingqiu {
  background:
    radial-gradient(60% 80% at 90% 10%, rgba(124, 58, 237, 0.14) 0%, transparent 62%),
    #f4efff;
}

.tool-hero--assistant .eyebrow,
.tool-hero--sandbox .eyebrow,
.tool-hero--compressor .eyebrow,
.tool-hero--zhilingqiu .eyebrow { color: var(--ink-2); }

.tool-hero--assistant h1 em { color: #2563eb; }
.tool-hero--sandbox h1 em { color: #0284c7; }
.tool-hero--compressor h1 em { color: var(--primary); }
.tool-hero--zhilingqiu h1 em { color: #7c3aed; }

.tool-hero--assistant .eyebrow .dot { background: #2563eb; box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.15); }
.tool-hero--sandbox .eyebrow .dot { background: #0284c7; box-shadow: 0 0 0 4px rgba(2, 132, 199, 0.15); }
.tool-hero--compressor .eyebrow .dot { background: var(--primary); box-shadow: 0 0 0 4px var(--primary-soft); }
.tool-hero--zhilingqiu .eyebrow .dot { background: #7c3aed; box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.15); }

.tool-hero--assistant .tool-hero-text,
.tool-hero--sandbox .tool-hero-text,
.tool-hero--compressor .tool-hero-text,
.tool-hero--zhilingqiu .tool-hero-text { color: var(--ink-2); }

.tool-hero--assistant .hero-btn-primary { background: #2563eb; color: #fff; }
.tool-hero--sandbox .hero-btn-primary { background: #0284c7; color: #fff; }
.tool-hero--compressor .hero-btn-primary { background: var(--primary); color: #fff; }
.tool-hero--zhilingqiu .hero-btn-primary { background: #7c3aed; color: #fff; }

.tool-hero--assistant .hero-btn-ghost,
.tool-hero--sandbox .hero-btn-ghost,
.tool-hero--compressor .hero-btn-ghost,
.tool-hero--zhilingqiu .hero-btn-ghost {
  background: rgba(255, 255, 255, 0.72);
  border-color: var(--line-strong);
  color: var(--ink);
}

.tool-hero--assistant .tool-hero-facts span,
.tool-hero--sandbox .tool-hero-facts span,
.tool-hero--compressor .tool-hero-facts span,
.tool-hero--zhilingqiu .tool-hero-facts span {
  background: rgba(255, 255, 255, 0.72);
  border-color: rgba(13, 29, 38, 0.12);
  color: var(--ink-2);
}

.tool-hero--assistant .tool-hero-window,
.tool-hero--sandbox .tool-hero-window,
.tool-hero--compressor .tool-hero-window,
.tool-hero--zhilingqiu .tool-hero-window {
  border-color: rgba(13, 29, 38, 0.12);
  background: var(--surface);
  box-shadow: var(--shadow-float);
}

.tool-hero--assistant .window-bar,
.tool-hero--sandbox .window-bar,
.tool-hero--compressor .window-bar,
.tool-hero--zhilingqiu .window-bar,
.tool-hero--assistant .tool-hero-window figcaption,
.tool-hero--sandbox .tool-hero-window figcaption,
.tool-hero--compressor .tool-hero-window figcaption,
.tool-hero--zhilingqiu .tool-hero-window figcaption {
  background: #f8fbfc;
  border-color: var(--line);
  color: var(--ink-2);
}

.tool-hero--assistant .window-body,
.tool-hero--sandbox .window-body,
.tool-hero--compressor .window-body,
.tool-hero--zhilingqiu .window-body {
  background: #ffffff;
}

.tool-hero--assistant .window-dots i,
.tool-hero--sandbox .window-dots i,
.tool-hero--compressor .window-dots i,
.tool-hero--zhilingqiu .window-dots i { background: #cbd5e1; }

.tool-hero--assistant .window-name,
.tool-hero--sandbox .window-name,
.tool-hero--compressor .window-name,
.tool-hero--zhilingqiu .window-name,
.tool-hero--assistant .window-status,
.tool-hero--sandbox .window-status,
.tool-hero--compressor .window-status,
.tool-hero--zhilingqiu .window-status { color: var(--ink-2); }

/* 轮播指示点 */
.tool-hero-pagination {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding: 0 24px 28px;
}

.tool-hero-pagination button {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.35);
  transition: width 0.25s var(--ease-out), background-color 0.25s ease;
}

.tool-hero-pagination button.active {
  width: 26px;
  background: var(--primary-mint);
}

.tool-hero--assistant .tool-hero-pagination button,
.tool-hero--sandbox .tool-hero-pagination button,
.tool-hero--compressor .tool-hero-pagination button,
.tool-hero--zhilingqiu .tool-hero-pagination button {
  background: rgba(13, 29, 38, 0.22);
}

.tool-hero--assistant .tool-hero-pagination button.active { background: #2563eb; }
.tool-hero--sandbox .tool-hero-pagination button.active { background: #0284c7; }
.tool-hero--compressor .tool-hero-pagination button.active { background: var(--primary); }
.tool-hero--zhilingqiu .tool-hero-pagination button.active { background: #7c3aed; }

@media (max-width: 960px) {
  .tool-hero {
    min-height: 0;
  }
  .tool-hero-inner {
    grid-template-columns: 1fr;
    padding: 46px 0 32px;
  }
  .window-body img {
    height: auto;
    max-height: 380px;
  }
}

@media (max-width: 640px) {
  .tool-hero h1 {
    font-size: clamp(36px, 10vw, 48px);
  }
}
</style>
