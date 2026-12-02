<script setup>
defineProps({
  tool: { type: Object, required: true },
})

defineEmits(['preview-image'])
</script>

<template>
  <section class="zlq-detail">
    <div class="shell zlq-stack">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> {{ tool.index }} / {{ tool.eyebrow }}</p>
        <h2>{{ tool.navTitle }}</h2>
        <p class="section-note">{{ tool.description }}</p>
        <div class="zlq-tags">
          <span v-for="tag in tool.tags" :key="tag">{{ tag }}</span>
        </div>
      </header>

      <section class="zlq-screens">
        <figure
          class="zlq-screen"
          @click="$emit('preview-image', { src: tool.managerImage, caption: '提示词管理窗口 · 分组导航 / 提示词列表 / 编辑面板' })"
        >
          <img :src="tool.managerImage" alt="指令球小扣 - 提示词管理窗口三栏布局" loading="lazy" decoding="async" />
          <figcaption><span>提示词管理窗口</span><b>分组导航 · 提示词列表 · 编辑面板</b></figcaption>
        </figure>
        <figure
          class="zlq-screen zlq-screen--ball"
          @click="$emit('preview-image', { src: tool.ballImage, caption: '悬浮球 & 快捷面板 · 透明置顶 / 移入展开 / 单击复制' })"
        >
          <img :src="tool.ballImage" alt="指令球小扣 - 透明悬浮球与快捷提示词面板" loading="lazy" decoding="async" />
          <figcaption><span>悬浮球 & 快捷面板</span><b>透明置顶 · 移入展开 · 单击复制</b></figcaption>
        </figure>
      </section>

      <div class="zlq-points">
        <article v-for="([title, detail], index) in tool.details" :key="title">
          <span>0{{ index + 1 }}</span>
          <h3>{{ title }}</h3>
          <p>{{ detail }}</p>
        </article>
      </div>

      <!-- 四大核心功能 -->
      <section class="zlq-block">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> CORE FEATURES</p>
          <h3>四大核心功能，覆盖从浮窗到管理的全流程</h3>
        </header>
        <div class="zlq-grid-2">
          <article v-for="(feat, index) in tool.coreFeatures" :key="feat.title" class="zlq-card">
            <span class="zlq-no">0{{ index + 1 }}</span>
            <h4>{{ feat.title }}</h4>
            <ul class="zlq-bullets">
              <li v-for="(item, i) in feat.items" :key="i">{{ item }}</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 内置提示词 -->
      <section class="zlq-block">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> BUILT-IN PROMPTS</p>
          <h3>内置 4 条 Cocos + Codex 专用提示词，开箱即用</h3>
          <p class="section-note">全部 4 条默认标记为常用，可直接在悬浮球快捷面板中使用，覆盖 MCP 连接、编辑器规范、引用约束与项目整理。</p>
        </header>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>排序</th><th>标题</th><th>分组</th><th>常用</th></tr>
            </thead>
            <tbody>
              <tr v-for="p in tool.builtinPrompts" :key="p.order">
                <td class="table-name">{{ p.order }}</td>
                <td class="table-strong">{{ p.title }}</td>
                <td>{{ p.group }}</td>
                <td><span class="zlq-yes">{{ p.favorite ? '是' : '否' }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 使用指南 -->
      <section class="zlq-block">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> USAGE GUIDE</p>
          <h3>悬浮球操作与快捷面板使用流程</h3>
        </header>
        <div class="zlq-grid-2">
          <article v-for="block in tool.usageSteps" :key="block.title" class="zlq-card">
            <h4>{{ block.title }}</h4>
            <div class="zlq-usage-list">
              <div v-for="([step, desc], i) in block.items" :key="i" class="zlq-usage-row">
                <b>{{ step }}</b>
                <span>{{ desc }}</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 提效场景 -->
      <section class="zlq-block">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> EFFICIENCY BOOST</p>
          <h3>让 Cocos 开发与 Codex 协作都更高效</h3>
        </header>
        <div class="zlq-grid-2">
          <article class="zlq-card">
            <p class="zlq-no">COCOS 开发场景</p>
            <ul class="zlq-eff-list">
              <li v-for="item in tool.efficiency.cocos" :key="item.title">
                <b>{{ item.title }}</b>
                <span>{{ item.desc }}</span>
              </li>
            </ul>
          </article>
          <article class="zlq-card">
            <p class="zlq-no">CODEX 协作场景</p>
            <ul class="zlq-eff-list">
              <li v-for="item in tool.efficiency.codex" :key="item.title">
                <b>{{ item.title }}</b>
                <span>{{ item.desc }}</span>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 技术栈与架构 -->
      <section class="zlq-block">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> TECH ARCHITECTURE</p>
          <h3>技术栈与多窗口架构</h3>
        </header>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>组件</th><th>技术</th><th>说明</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in tool.techStack" :key="row.component">
                <td>{{ row.component }}</td>
                <td class="table-strong">{{ row.tech }}</td>
                <td>{{ row.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="table-wrap" style="margin-top: 20px">
          <table class="data-table">
            <thead>
              <tr><th>窗口</th><th>职责</th><th>特性</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in tool.windowArch" :key="row.window">
                <td>{{ row.window }}</td>
                <td class="table-strong">{{ row.duty }}</td>
                <td>{{ row.feature }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="zlq-callout">
          <strong>⚡ 启动优化：</strong>悬浮球和面板窗口采用延迟预热策略 — 主窗口启动 900ms 后才创建辅助窗口，避免冷启动卡顿，需要时即时显示。
        </p>
      </section>

      <!-- FAQ -->
      <section class="zlq-block">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> FAQ</p>
          <h3>常见问题</h3>
        </header>
        <div class="zlq-faq">
          <article v-for="(f, index) in tool.faq" :key="f.question" class="zlq-faq-item">
            <span class="zlq-faq-no">Q{{ index + 1 }}</span>
            <div>
              <h4>{{ f.question }}</h4>
              <ul>
                <li v-for="(a, i) in f.answers" :key="i">{{ a }}</li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<style scoped>
.zlq-detail {
  padding: var(--section) 0;
  background: var(--bg);
}

.zlq-stack {
  display: grid;
  gap: 56px;
}

.zlq-detail .eyebrow .dot {
  background: var(--purple);
  box-shadow: 0 0 0 4px var(--purple-soft);
}

.zlq-block h3 {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.zlq-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.zlq-tags span {
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--purple-soft);
  border: 1px solid #d9c8f7;
  color: #6d28d9;
  font: 500 11.5px var(--font-mono);
}

.zlq-screens {
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(260px, 0.72fr);
  gap: 22px;
  align-items: start;
}

.zlq-screen {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  cursor: zoom-in;
  transition: transform 0.24s var(--ease-out), border-color 0.24s ease;
}

.zlq-screen:hover {
  transform: translateY(-3px);
  border-color: var(--purple);
}

.zlq-screen img {
  width: 100%;
  object-fit: contain;
  background: #faf7ff;
}

.zlq-screen--ball img {
  padding: 16px;
}

.zlq-screen figcaption {
  display: grid;
  gap: 3px;
  padding: 12px 16px;
  border-top: 1px solid var(--line-2);
  font-size: 12.5px;
  color: var(--muted);
}

.zlq-screen figcaption span {
  color: var(--ink);
  font-weight: 700;
}

.zlq-screen figcaption b {
  font-weight: 500;
}

.zlq-points {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.zlq-points article {
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
}

.zlq-points span {
  color: var(--purple);
  font: 700 11.5px var(--font-mono);
}

.zlq-points h3 {
  margin-top: 8px;
  font-size: 16.5px;
  font-weight: 800;
}

.zlq-points p {
  margin-top: 8px;
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.78;
}

.zlq-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.zlq-card {
  padding: 26px 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
}

.zlq-no {
  display: inline-block;
  color: var(--purple);
  font: 700 11.5px var(--font-mono);
  margin-bottom: 10px;
}

.zlq-card h4 {
  font-size: 19px;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 14px;
}

.zlq-bullets {
  display: grid;
  gap: 8px;
}

.zlq-bullets li {
  position: relative;
  padding-left: 18px;
  color: var(--ink-2);
  font-size: 13.8px;
  line-height: 1.75;
}

.zlq-bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--purple);
}

.zlq-yes {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  color: #fff;
  background: var(--purple);
  font: 600 11px var(--font-mono);
}

.zlq-usage-list {
  display: grid;
  gap: 8px;
}

.zlq-usage-row {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 12px;
  padding: 11px 14px;
  border-radius: var(--radius-sm);
  background: var(--bg);
}

.zlq-usage-row b {
  color: var(--purple);
  font: 600 11.5px var(--font-mono);
}

.zlq-usage-row span {
  color: var(--ink-2);
  font-size: 13.5px;
  line-height: 1.7;
}

.zlq-eff-list {
  display: grid;
  gap: 12px;
}

.zlq-eff-list li {
  padding: 14px 16px;
  border-left: 3px solid var(--purple);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  background: var(--bg);
  display: grid;
  gap: 5px;
}

.zlq-eff-list li b {
  color: var(--ink);
  font-size: 14.5px;
}

.zlq-eff-list li span {
  color: var(--ink-2);
  font-size: 13.2px;
  line-height: 1.72;
}

.zlq-callout {
  margin-top: 22px;
  padding: 16px 20px;
  border-left: 4px solid var(--purple);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  color: var(--ink-2);
  background: var(--purple-soft);
  font-size: 14px;
  line-height: 1.8;
}

.zlq-callout strong {
  color: #6d28d9;
}

.zlq-faq {
  display: grid;
  gap: 14px;
}

.zlq-faq-item {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 16px;
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
}

.zlq-faq-no {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--purple-soft);
  color: var(--purple);
  font: 700 13px var(--font-mono);
}

.zlq-faq-item h4 {
  font-size: 17px;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 8px;
}

.zlq-faq-item ul {
  display: grid;
  gap: 5px;
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.8;
}

@media (max-width: 960px) {
  .zlq-screens,
  .zlq-grid-2 {
    grid-template-columns: 1fr;
  }
  .zlq-points {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .zlq-points {
    grid-template-columns: 1fr;
  }
  .zlq-usage-row,
  .zlq-faq-item {
    grid-template-columns: 1fr;
  }
}
</style>
