<script setup>
defineProps({
  tool: { type: Object, required: true },
})

defineEmits(['preview-image'])
</script>

<template>
  <section class="assistant-detail">
    <div class="shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> {{ tool.index }} / {{ tool.eyebrow }}</p>
        <h2>{{ tool.detailTitle }}：项目、扩展与 MCP 收进一张工作台</h2>
        <p class="section-note">{{ tool.description }}</p>
        <div class="assistant-tags">
          <span v-for="tag in tool.tags" :key="tag">{{ tag }}</span>
        </div>
      </header>

      <figure
        class="assistant-home-screen"
        @click="$emit('preview-image', { src: tool.homeOverview.image, caption: tool.homeOverview.caption })"
      >
        <img :src="tool.homeOverview.image" :alt="tool.homeOverview.caption" loading="lazy" decoding="async" />
        <figcaption>{{ tool.homeOverview.caption }}</figcaption>
      </figure>

      <!-- 功能一 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能一</span>
          <h3>扫描并选择已打开的 Cocos 项目</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.scanProject.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>扫描项目操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.scanProject.steps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
      </section>

      <!-- 功能二 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能二</span>
          <h3>一键安装三个扩展</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.extInstall.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>一键安装操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.extInstall.installSteps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
        <div class="assistant-gallery assistant-gallery--2col">
          <figure
            v-for="(g, i) in tool.extInstall.gallery"
            :key="i"
            @click="$emit('preview-image', { src: g.src, caption: g.cap })"
          >
            <img :src="g.src" :alt="g.cap" loading="lazy" decoding="async" />
            <figcaption>{{ g.cap }}</figcaption>
          </figure>
        </div>
        <p class="assistant-note">安装完成后，项目内会多出 extensions 文件夹，包含三个插件。</p>
        <div class="assistant-gallery assistant-gallery--2col">
          <figure
            v-for="(g, i) in tool.extInstall.postInstall"
            :key="i"
            @click="$emit('preview-image', { src: g.src, caption: g.cap })"
          >
            <img :src="g.src" :alt="g.cap" loading="lazy" decoding="async" />
            <figcaption>{{ g.cap }}</figcaption>
          </figure>
        </div>
      </section>

      <!-- 功能三 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能三</span>
          <h3>创建标准资源文件夹</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.folderCreate.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>功能操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.folderCreate.steps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
        <div class="assistant-gallery assistant-gallery--3col">
          <figure
            v-for="(g, i) in tool.folderCreate.gallery"
            :key="i"
            @click="$emit('preview-image', { src: g.src, caption: g.cap })"
          >
            <img :src="g.src" :alt="g.cap" loading="lazy" decoding="async" />
            <figcaption>{{ g.cap }}</figcaption>
          </figure>
        </div>
        <p class="assistant-note assistant-note--tip">{{ tool.folderCreate.note }}</p>
      </section>

      <!-- 功能四 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能四</span>
          <h3>创建标准场景模板</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.sceneTemplate.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>功能操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.sceneTemplate.steps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
        <div class="assistant-gallery assistant-gallery--2col">
          <figure
            v-for="(g, i) in tool.sceneTemplate.gallery"
            :key="i"
            @click="$emit('preview-image', { src: g.src, caption: g.cap })"
          >
            <img :src="g.src" :alt="g.cap" loading="lazy" decoding="async" />
            <figcaption>{{ g.cap }}</figcaption>
          </figure>
        </div>
      </section>

      <!-- 功能五 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能五</span>
          <h3>无魔法试玩广告沙盒</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.sandbox.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>使用操作步骤</h4>
            <p class="assistant-steps-text">{{ tool.sandbox.steps }}</p>
          </article>
        </div>
        <div class="assistant-gallery assistant-gallery--2col">
          <figure
            v-for="(g, i) in tool.sandbox.gallery"
            :key="i"
            @click="$emit('preview-image', { src: g.src, caption: g.cap })"
          >
            <img :src="g.src" :alt="g.cap" loading="lazy" decoding="async" />
            <figcaption>{{ g.cap }}</figcaption>
          </figure>
        </div>
      </section>

      <!-- 功能六 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能六</span>
          <h3>图片编辑豪华版</h3>
        </header>
        <article class="assistant-feature-impl" style="margin-bottom: 18px">
          <h4>功能实现方式</h4>
          <p>{{ tool.imageEditor.impl }}</p>
        </article>
        <figure
          class="assistant-tabs"
          @click="$emit('preview-image', { src: tool.imageEditor.tabsImage, caption: '图片编辑六大功能标签页' })"
        >
          <img :src="tool.imageEditor.tabsImage" alt="图片编辑六大功能标签页" loading="lazy" decoding="async" />
          <figcaption>功能导航：压缩图片 · 像素压缩 · 调整图片大小 · 编辑图片 · 合并图片 · 智能抠图</figcaption>
        </figure>
        <div class="assistant-img-features">
          <article v-for="(f, idx) in tool.imageEditor.features" :key="f.name" class="assistant-img-feature">
            <header>
              <span class="assistant-img-feature-no">0{{ idx + 1 }}</span>
              <h4>{{ f.name }}</h4>
            </header>
            <p class="assistant-img-feature-impl">{{ f.impl }}</p>
            <ul v-if="f.steps" class="assistant-img-feature-steps">
              <li v-for="(s, i) in f.steps" :key="i"><span>{{ i + 1 }}.</span>{{ s }}</li>
            </ul>
            <ul v-else-if="f.settings" class="assistant-img-feature-settings">
              <li v-for="s in f.settings" :key="s">{{ s }}</li>
            </ul>
            <figure
              v-if="f.image"
              class="assistant-img-feature-shot"
              @click="$emit('preview-image', { src: f.image, caption: f.name })"
            >
              <img :src="f.image" :alt="f.name" loading="lazy" decoding="async" />
            </figure>
          </article>
        </div>
      </section>

      <!-- 功能七 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能七</span>
          <h3>一键诊断与连接测试</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.diagnostics.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>功能操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.diagnostics.steps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
      </section>

      <!-- 功能八 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能八</span>
          <h3>AI 规范</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.aiRules.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>功能操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.aiRules.steps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
      </section>

      <!-- 功能九 -->
      <section class="assistant-feature">
        <header class="assistant-feature-head">
          <span class="assistant-feature-no">功能九</span>
          <h3>AI 反馈转译</h3>
        </header>
        <div class="assistant-feature-body">
          <article class="assistant-feature-impl">
            <h4>功能实现方式</h4>
            <p>{{ tool.aiFeedback.impl }}</p>
          </article>
          <article class="assistant-feature-steps">
            <h4>功能操作步骤</h4>
            <ol>
              <li v-for="(s, i) in tool.aiFeedback.steps" :key="i"><span>{{ i + 1 }}</span>{{ s }}</li>
            </ol>
          </article>
        </div>
        <figure
          class="assistant-feedback-shot"
          @click="$emit('preview-image', { src: tool.aiFeedback.image, caption: 'AI 反馈转译：测试反馈助手界面' })"
        >
          <img :src="tool.aiFeedback.image" alt="AI 反馈转译：测试反馈助手界面" loading="lazy" decoding="async" />
          <figcaption>AI 反馈转译：左侧对话 + 右侧输入区（截图 / 测试反馈复选框 / 发送），支持复制最后回复和新对话。</figcaption>
        </figure>
      </section>

      <section class="assistant-summary">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> COCOS MCP 助手 · 核心功能总览</p>
        <h3>
          从项目发现 → 扩展安装 → 结构创建 → 试玩沙盒 → 图片编辑 → MCP 诊断 → AI 规范 → 反馈转译，
          九个功能把 Cocos 开发流程整理成一条连贯的工作台。
        </h3>
      </section>
    </div>
  </section>
</template>

<style scoped>
.assistant-detail {
  padding: var(--section) 0;
  background: var(--bg);
}

.assistant-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.assistant-tags span {
  padding: 5px 13px;
  border-radius: 999px;
  background: var(--blue-soft);
  color: #1d4ed8;
  font: 500 12px var(--font-mono);
  border: 1px solid #cbdcff;
}

.assistant-home-screen {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  margin: 0 0 40px;
  box-shadow: var(--shadow-card);
  cursor: zoom-in;
}

.assistant-home-screen img {
  width: 100%;
  height: auto;
}

.assistant-home-screen figcaption {
  padding: 13px 18px;
  font-size: 13px;
  color: var(--ink-2);
  border-top: 1px solid var(--line-2);
  background: var(--surface-soft);
}

.assistant-feature {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: var(--shadow-xs);
}

.assistant-feature-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 22px;
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--line);
}

.assistant-feature-no {
  display: inline-block;
  padding: 5px 13px;
  border-radius: 999px;
  background: #2563eb;
  color: #fff;
  font-size: 12.5px;
  font-weight: 700;
}

.assistant-feature-head h3 {
  font-size: 22px;
  font-weight: 800;
  color: var(--ink);
}

.assistant-feature-body {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: 28px;
  margin-bottom: 22px;
}

.assistant-feature-impl h4,
.assistant-feature-steps h4 {
  font: 600 12px var(--font-mono);
  color: #2563eb;
  letter-spacing: 0.06em;
  margin-bottom: 10px;
}

.assistant-feature-impl p,
.assistant-steps-text {
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--ink-2);
}

.assistant-feature-steps ol li {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  padding: 7px 0;
  font-size: 14px;
  line-height: 1.72;
  color: var(--ink-2);
  border-bottom: 1px dashed var(--line-2);
}

.assistant-feature-steps ol li:last-child {
  border-bottom: 0;
}

.assistant-feature-steps ol li span {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--blue-soft);
  color: #1d4ed8;
  font: 700 11px var(--font-mono);
  margin-top: 2px;
}

.assistant-gallery {
  display: grid;
  gap: 16px;
  margin: 14px 0 10px;
}

.assistant-gallery--2col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.assistant-gallery--3col { grid-template-columns: repeat(3, minmax(0, 1fr)); }

.assistant-gallery figure {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: zoom-in;
  transition: transform 0.22s var(--ease-out), border-color 0.22s ease;
}

.assistant-gallery figure:hover {
  transform: translateY(-2px);
  border-color: #2563eb;
}

.assistant-gallery figure img {
  width: 100%;
  height: auto;
  background: #fff;
}

.assistant-gallery figure figcaption {
  padding: 10px 14px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--ink-2);
  border-top: 1px solid var(--line-2);
}

.assistant-note {
  margin: 14px 0 18px;
  padding: 12px 16px;
  border-left: 3px solid #2563eb;
  background: var(--blue-soft);
  color: var(--ink-2);
  font-size: 13.8px;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.assistant-note--tip {
  border-left-color: #d97706;
  background: #fff8eb;
  color: #7c4d0f;
}

.assistant-tabs {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  overflow: hidden;
  margin: 18px 0 24px;
  text-align: center;
  cursor: zoom-in;
}

.assistant-tabs img {
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
}

.assistant-tabs figcaption {
  padding: 10px 16px;
  font-size: 12.8px;
  color: var(--muted);
  border-top: 1px solid var(--line-2);
}

.assistant-img-features {
  display: grid;
  gap: 18px;
}

.assistant-img-feature {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 22px;
}

.assistant-img-feature header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px dashed var(--line);
}

.assistant-img-feature-no {
  display: inline-grid;
  place-items: center;
  width: 36px;
  height: 26px;
  border-radius: 8px;
  background: #2563eb;
  color: #fff;
  font: 700 11.5px var(--font-mono);
}

.assistant-img-feature h4 {
  font-size: 16.5px;
  font-weight: 800;
  color: var(--ink);
}

.assistant-img-feature-impl {
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-2);
  margin-bottom: 10px;
}

.assistant-img-feature-steps li {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 8px;
  padding: 5px 0;
  font-size: 13.8px;
  color: var(--ink-2);
}

.assistant-img-feature-steps li span {
  color: #2563eb;
  font-weight: 700;
}

.assistant-img-feature-settings li {
  padding: 6px 0 6px 16px;
  font-size: 13.8px;
  color: var(--ink-2);
  position: relative;
  border-bottom: 1px dashed var(--line-2);
}

.assistant-img-feature-settings li::before {
  content: '▸';
  position: absolute;
  left: 0;
  color: #2563eb;
}

.assistant-img-feature-settings li:last-child {
  border-bottom: 0;
}

.assistant-img-feature-shot,
.assistant-feedback-shot {
  margin-top: 14px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #fff;
  cursor: zoom-in;
}

.assistant-feedback-shot figcaption {
  padding: 12px 16px;
  font-size: 13px;
  color: var(--muted);
  border-top: 1px solid var(--line-2);
  background: var(--bg);
}

.assistant-summary {
  margin-top: 32px;
  padding: 36px 40px;
  border-radius: var(--radius-xl);
  background: var(--surface-dark);
  color: #fff;
  box-shadow: var(--shadow-card);
}

.assistant-summary .eyebrow {
  color: #93c5fd;
}

.assistant-summary .eyebrow .dot {
  background: #60a5fa;
  box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.22);
}

.assistant-summary h3 {
  font-size: clamp(19px, 2.2vw, 24px);
  line-height: 1.65;
  font-weight: 800;
}

@media (max-width: 960px) {
  .assistant-feature {
    padding: 22px 18px;
  }
  .assistant-feature-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .assistant-feature-body,
  .assistant-gallery--2col,
  .assistant-gallery--3col {
    grid-template-columns: 1fr;
  }
  .assistant-summary {
    padding: 26px 22px;
  }
}
</style>
