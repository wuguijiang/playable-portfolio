<script setup>
import {
  capabilityGroups,
  engineeringChoices,
  mcpMedia,
  protocolSteps,
  toolNames,
} from '../../data/tools/mcp.js'

defineProps({
  tool: { type: Object, required: true },
})

defineEmits(['preview-image'])
</script>

<template>
  <div class="mcp-detail">
    <!-- 连接状态 -->
    <section id="console" class="mcp-block shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> REAL CONSOLE / CONNECTION</p>
        <h2>先看见连接，再让 AI 接管引擎</h2>
        <p class="section-note">
          控制台把“服务是否运行、客户端是否真的在活动、最后调用了什么”分开呈现。等待连接和真实客户端接入，是两种不同状态。
        </p>
      </header>

      <div class="mcp-proof-grid">
        <figure
          class="mcp-screen"
          @click="$emit('preview-image', { src: mcpMedia.serviceImage, caption: '服务已启动 · 本地监听，等待客户端' })"
        >
          <img :src="mcpMedia.serviceImage" alt="Cocos MCP 控制台中的本地服务运行状态和监听端口 3000" loading="lazy" decoding="async" />
          <figcaption>
            <span>服务已启动</span>
            <b>本地监听 · 等待客户端</b>
          </figcaption>
        </figure>

        <figure
          class="mcp-screen mcp-screen--offset"
          @click="$emit('preview-image', { src: mcpMedia.connectedImage, caption: '真实客户端已接入 · 握手、最近调用、耗时与错误' })"
        >
          <img :src="mcpMedia.connectedImage" alt="Cocos MCP 控制台显示 Codex 已接入和 cocos asset 工具调用成功" loading="lazy" decoding="async" />
          <figcaption>
            <span>真实客户端已接入</span>
            <b>握手、最近调用、耗时与错误</b>
          </figcaption>
        </figure>

        <div class="mcp-proof-copy">
          <p class="mcp-kicker">CONNECTION TRACKER</p>
          <h3>区分：端口开着 与 AI 真正在用</h3>
          <p>
            扩展用最近两分钟的真实客户端活动判断连接状态，并显示客户端名称、最后握手时间、最后一次工具调用和最近错误。
            内置自检会单独标识，不会把自检误算为外部客户端接入。
          </p>
          <dl>
            <div><dt>TRANSPORT</dt><dd>官方 MCP SDK</dd></div>
            <div><dt>SESSION</dt><dd>Streamable HTTP</dd></div>
            <div><dt>HEALTH</dt><dd>GET /health</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <!-- 调用路径 -->
    <section id="workflow" class="mcp-workflow">
      <div class="shell">
        <header class="mcp-heading-row">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true"></span> HOW IT WORKS</p>
            <h2>一次 AI 调用，怎样到达 Cocos</h2>
          </div>
          <p>
            不是让模型直接碰项目文件，而是先通过 MCP 取得受约束的编辑器能力，再将每一步的结果带回对话。
          </p>
        </header>

        <ol class="mcp-flow">
          <li v-for="step in protocolSteps" :key="step.label">
            <span class="mcp-flow-label">{{ step.label }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.detail }}</p>
          </li>
        </ol>

        <div class="mcp-route" aria-label="工具调用路径">
          <span>Codex</span>
          <b>→ POST <code>/mcp</code> →</b>
          <span>Cocos MCP</span>
          <b>→ Editor.Message →</b>
          <span>Cocos Creator</span>
          <b>→ 结构化结果 →</b>
          <span>Codex</span>
        </div>
      </div>
    </section>

    <!-- 项目级配置 -->
    <section class="mcp-block mcp-setup shell">
      <div class="mcp-setup-copy">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> PROJECT-LEVEL SETUP</p>
        <h2>地址、健康检查与配置都在项目里完成</h2>
        <p>
          控制台可以复制配置、写入当前项目配置并一键自检。默认端点是 <code>http://127.0.0.1:3000/mcp</code>，
          健康检查走 <code>/health</code>；端口、自动启动和编辑器请求超时都可保存到项目设置中。
        </p>
      </div>
      <figure
        class="mcp-screen"
        @click="$emit('preview-image', { src: mcpMedia.settingsImage, caption: '项目级配置避免影响全局 Codex 环境，同时保留可复制、可恢复的接入过程。' })"
      >
        <img :src="mcpMedia.settingsImage" alt="Cocos MCP 服务设置页，包含监听端口、请求超时、Codex 接入地址和一键自检" loading="lazy" decoding="async" />
        <figcaption><b>项目级配置避免影响全局 Codex 环境，同时保留可复制、可恢复的接入过程。</b></figcaption>
      </figure>
    </section>

    <!-- 核心能力分组 -->
    <section class="mcp-tinted">
      <div class="shell">
        <header class="mcp-heading-row">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true"></span> WHAT IT SOLVES</p>
            <h2>把“帮我改一下”变成能定位、能执行、能反馈的操作</h2>
          </div>
          <p>
            AI 最难的不是生成一段代码，而是知道该作用到哪个场景对象、改完有没有生效、出错后下一步该怎么走。
          </p>
        </header>

        <div class="mcp-capability-grid">
          <article v-for="(group, index) in capabilityGroups" :key="group.id" class="mcp-capability">
            <span class="cap-no">0{{ index + 1 }}</span>
            <p class="mcp-tool-id">{{ group.tools }}</p>
            <h3>{{ group.title }}</h3>
            <p>{{ group.detail }}</p>
            <p class="mcp-result"><b>反馈：</b>{{ group.result }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 工具面展示 -->
    <section class="mcp-block shell">
      <header class="mcp-heading-row">
        <div>
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> TOOL SURFACE</p>
          <h2>把工具范围放到台面上</h2>
        </div>
        <p>
          工具页可逐项启用或关闭，保存后服务自动更新。用清晰的能力边界替代“一句提示词可以改一切”的不确定性。
        </p>
      </header>

      <div class="mcp-gallery-grid">
        <figure
          class="mcp-screen"
          @click="$emit('preview-image', { src: mcpMedia.connectionImage, caption: '客户端活动面板' })"
        >
          <img :src="mcpMedia.connectionImage" alt="Cocos MCP 客户端连接详情" loading="lazy" decoding="async" />
          <figcaption><span>客户端活动面板</span></figcaption>
        </figure>
        <figure
          class="mcp-screen"
          @click="$emit('preview-image', { src: mcpMedia.toolsImage, caption: '10 个可配置工具' })"
        >
          <img :src="mcpMedia.toolsImage" alt="Cocos MCP 工具列表" loading="lazy" decoding="async" />
          <figcaption><span>10 个可配置工具</span></figcaption>
        </figure>
      </div>

      <div class="mcp-tool-strip" aria-label="Cocos MCP 工具列表">
        <span v-for="name in toolNames" :key="name">{{ name }}</span>
      </div>
    </section>

    <!-- 工程约束 -->
    <section class="mcp-tinted">
      <div class="shell">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> ENGINEERING DECISIONS</p>
          <h2>我为 AI 接管编辑器补上的约束</h2>
          <p class="section-note">
            让 AI 能操作，不等于让 AI 可以随意操作。真正可用的桥梁，要把安全、幂等、验证和恢复放进协议层。
          </p>
        </header>

        <div class="mcp-card-grid-2">
          <article v-for="(choice, index) in engineeringChoices" :key="choice.title" class="info-card">
            <span class="card-no">0{{ index + 1 }}</span>
            <h3>{{ choice.title }}</h3>
            <p>{{ choice.detail }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 项目背景 -->
    <section class="mcp-block shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> PROJECT BRIEF</p>
        <h2>可靠的 Cocos Creator 自动化工作流</h2>
        <p class="section-note">
          项目名称 {{ tool.projectMeta.name }} · 适配 {{ tool.projectMeta.minVersion }} · 技术栈 {{ tool.projectMeta.stack }}
        </p>
      </header>

      <div class="mcp-bg-grid">
        <article v-for="b in tool.background" :key="b.label" class="info-card">
          <span class="card-no">{{ b.label }}</span>
          <p>{{ b.text }}</p>
        </article>
      </div>
    </section>

    <!-- 准备工作一：安装 -->
    <section class="mcp-tinted">
      <div class="shell">
        <header class="mcp-heading-row">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true"></span> INSTALLATION</p>
            <h2>准备工作一：扩展安装与编译</h2>
          </div>
          <p>把扩展文件夹放入项目、安装依赖并启用即可。服务只绑定 127.0.0.1，不会通过 0.0.0.0 暴露编辑器控制面。</p>
        </header>

        <ol class="mcp-steps-grid">
          <li v-for="(s, i) in tool.installSteps" :key="i">
            <span>Step 0{{ i + 1 }}</span>
            <p>{{ s }}</p>
          </li>
        </ol>

        <pre class="code-block"><code>npm install
npm run build</code><span>PowerShell / 扩展目录</span></pre>

        <div class="shot-grid">
          <figure
            v-for="(img, i) in tool.installImgs"
            :key="i"
            class="shot-card"
            @click="$emit('preview-image', { src: img.src, caption: img.cap })"
          >
            <img :src="img.src" :alt="img.cap" loading="lazy" decoding="async" />
            <figcaption>{{ img.cap }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 准备工作二：Codex 接入 -->
    <section class="mcp-block shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> CODEX SETUP</p>
        <h2>准备工作二：启动并连接 MCP</h2>
        <p class="section-note">
          控制台默认地址 <code>http://127.0.0.1:3100/mcp</code>。点击「写入项目配置」可一键写入 <code>.codex/config.toml</code>；也可按下图在 Codex 中手动添加。
        </p>
      </header>

      <pre class="code-block" style="margin-bottom: 28px"><code>{{ tool.codexConfigToml }}</code><span>.codex/config.toml · 项目级配置</span></pre>

      <div class="shot-grid">
        <figure
          v-for="(img, i) in tool.configImgs"
          :key="i"
          class="shot-card shot-card--numbered"
          @click="$emit('preview-image', { src: img.src, caption: img.cap })"
        >
          <span class="shot-badge">{{ i + 1 }}</span>
          <img :src="img.src" :alt="img.cap" loading="lazy" decoding="async" />
          <figcaption>{{ img.cap }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 工具表 -->
    <section class="mcp-tinted">
      <div class="shell">
        <header class="mcp-heading-row">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true"></span> TOOL REFERENCE</p>
            <h2>2.2.1 十个聚合工具，覆盖编辑器主要工作面</h2>
          </div>
          <p>读取类直接返回编辑器真实状态；写入类必须携带 operationId，相同 ID+相同参数复用结果，相同 ID+参数冲突则拒绝。</p>
        </header>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th style="width: 210px">工具</th><th>能力说明</th></tr>
            </thead>
            <tbody>
              <tr v-for="t in tool.toolsSpec" :key="t.name">
                <td class="table-name">{{ t.name }}</td>
                <td>{{ t.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 通用参数 -->
    <section class="mcp-block shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> COMMON PARAMS</p>
        <h2>2.2.2 通用参数说明</h2>
        <p class="section-note">写入操作必须生成唯一 operationId；target 支持四种语义化定位模式，无需强依赖 UUID。</p>
      </header>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th style="width: 210px">参数</th><th>含义</th></tr>
          </thead>
          <tbody>
            <tr v-for="p in tool.commonParams" :key="p.name">
              <td class="table-name">{{ p.name }}</td>
              <td>{{ p.meaning }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 典型调用流程 -->
    <section class="mcp-tinted">
      <div class="shell">
        <header class="mcp-heading-row">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true"></span> TYPICAL FLOW</p>
            <h2>2.2.3 典型调用流程 + target 示例</h2>
          </div>
          <p>先检查场景 → 定位节点 → 写入带 operationId → 回读 verification → 超时查 status → 最后保存，六步闭环保证可恢复。</p>
        </header>

        <div class="mcp-flow2-grid">
          <ol class="mcp-flow2-steps">
            <li v-for="(s, i) in tool.typicalFlow" :key="i">
              <span>Step 0{{ i + 1 }}</span>
              <p>{{ s }}</p>
            </li>
          </ol>
          <pre class="code-block mcp-code--sticky"><code>{{ tool.targetExamples }}</code><span>target 四种模式</span></pre>
        </div>
      </div>
    </section>

    <!-- 可靠性设计 -->
    <section class="mcp-block shell">
      <header class="mcp-heading-row">
        <div>
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> RELIABILITY</p>
          <h2>2.2.4 控制台与可靠性设计</h2>
        </div>
        <p>控制台不止是启停服务，还承担配置写入、握手展示、自检、工具开关和跨重启操作日志留存。</p>
      </header>

      <ul class="mcp-reli-list">
        <li v-for="(r, i) in tool.consoleReliability" :key="i" class="info-card">
          <span class="card-no">0{{ i + 1 }}</span>
          <p>{{ r }}</p>
        </li>
      </ul>
    </section>

    <!-- 总结与联系 -->
    <section class="mcp-tinted">
      <div class="shell">
        <header class="section-head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span> SUMMARY</p>
          <h2>核心价值：<em>能操作</em> 不等于 <em>可靠</em>，在每次调用里补上边界、验证和恢复</h2>
        </header>

        <div class="mcp-card-grid-2">
          <article class="info-card">
            <h3>技术经验沉淀</h3>
            <ul class="bullet-list">
              <li v-for="t in tool.summary.tech" :key="t">{{ t }}</li>
            </ul>
          </article>
          <article class="info-card">
            <h3>后续可完善</h3>
            <ul class="bullet-list">
              <li v-for="n in tool.summary.next" :key="n">{{ n }}</li>
            </ul>
          </article>
        </div>

        <div class="mcp-cta">
          <div>
            <p class="eyebrow"><span class="dot" aria-hidden="true"></span> INDEPENDENT DEVELOPMENT</p>
            <h3>从试玩广告开发里的真实摩擦，做出一套 AI 能理解的 Cocos 工作流</h3>
          </div>
          <a class="btn btn-primary" href="mailto:2926044894@qq.com">交流 Cocos MCP ↗</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mcp-block {
  padding: var(--section) 0;
}

.mcp-tinted {
  padding: var(--section) 0;
  background: var(--surface);
  border-top: 1px solid var(--line-2);
  border-bottom: 1px solid var(--line-2);
}

.mcp-detail h2 em {
  font-style: normal;
  color: var(--primary);
}

.mcp-heading-row {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(260px, 0.7fr);
  gap: 24px 56px;
  align-items: end;
  margin-bottom: 36px;
}

.mcp-heading-row h2 {
  font-size: clamp(26px, 3.2vw, 38px);
  line-height: 1.2;
  letter-spacing: -0.03em;
  font-weight: 900;
}

.mcp-heading-row > p {
  color: var(--ink-2);
  font-size: 14.5px;
  line-height: 1.85;
}

/* 截图通用框 */
.mcp-screen {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: #17252f;
  box-shadow: var(--shadow-card);
  cursor: zoom-in;
  transition: transform 0.25s var(--ease-out), box-shadow 0.25s ease;
}

.mcp-screen:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}

.mcp-screen img {
  width: 100%;
  height: auto;
  display: block;
}

.mcp-screen figcaption {
  display: grid;
  gap: 3px;
  padding: 12px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  color: #a9bbc3;
  background: #13202a;
  font-size: 12.5px;
}

.mcp-screen figcaption span {
  color: #edf6f7;
  font-weight: 700;
}

.mcp-screen figcaption b {
  font-weight: 500;
  line-height: 1.55;
}

.mcp-proof-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 0.78fr) minmax(260px, 0.72fr);
  align-items: start;
  gap: 24px;
}

.mcp-screen--offset {
  margin-top: 40px;
}

.mcp-proof-copy {
  padding: 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
}

.mcp-kicker {
  color: var(--primary);
  font: 600 11px var(--font-mono);
  letter-spacing: 0.1em;
}

.mcp-proof-copy h3 {
  margin-top: 12px;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.3;
}

.mcp-proof-copy > p:not(.mcp-kicker) {
  margin-top: 12px;
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.85;
}

.mcp-proof-copy dl {
  display: grid;
  margin-top: 22px;
  border-top: 1px solid var(--line);
}

.mcp-proof-copy dl > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 0;
  border-bottom: 1px solid var(--line-2);
}

.mcp-proof-copy dt {
  color: var(--muted);
  font: 500 10.5px var(--font-mono);
}

.mcp-proof-copy dd {
  color: var(--ink);
  font: 700 12px var(--font-mono);
}

/* 深色流程带 */
.mcp-workflow {
  padding: var(--section) 0;
  color: var(--ink-on-dark);
  background: var(--surface-dark);
}

.mcp-workflow .eyebrow {
  color: var(--primary-mint);
}

.mcp-workflow .eyebrow .dot {
  background: var(--primary-mint);
  box-shadow: 0 0 0 4px rgba(85, 214, 187, 0.18);
}

.mcp-workflow .mcp-heading-row h2 {
  color: #fff;
}

.mcp-workflow .mcp-heading-row > p {
  color: var(--muted-on-dark);
}

.mcp-flow {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.mcp-flow li {
  padding: 24px 22px;
  border: 1px solid var(--line-dark);
  border-radius: var(--radius-md);
  background: var(--surface-dark-2);
}

.mcp-flow-label {
  color: var(--primary-mint);
  font: 600 11px var(--font-mono);
}

.mcp-flow h3 {
  margin-top: 22px;
  font-size: 19px;
  font-weight: 800;
  color: #fff;
  line-height: 1.3;
}

.mcp-flow p {
  margin-top: 10px;
  color: #b4c7d1;
  font-size: 13.5px;
  line-height: 1.8;
}

.mcp-route {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
  color: #b8cdd1;
  font: 500 11.5px var(--font-mono);
}

.mcp-route span {
  padding: 7px 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
}

.mcp-route b {
  color: var(--primary-mint);
  font-weight: 500;
}

.mcp-route code {
  color: var(--primary-mint);
  background: transparent;
  padding: 0;
}

/* 项目级配置 */
.mcp-setup {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 56px;
  align-items: center;
}

.mcp-setup-copy h2 {
  font-size: clamp(26px, 3.2vw, 38px);
  line-height: 1.2;
  letter-spacing: -0.03em;
  font-weight: 900;
}

.mcp-setup-copy > p:not(.eyebrow) {
  margin-top: 18px;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.9;
}

/* 能力卡片 */
.mcp-capability-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.mcp-capability {
  padding: 26px 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--bg);
}

.cap-no {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--primary-soft);
  color: var(--primary-hover);
  font: 700 11px var(--font-mono);
}

.mcp-tool-id {
  margin-top: 12px;
  color: var(--primary);
  font: 500 11.5px var(--font-mono);
}

.mcp-capability h3 {
  margin-top: 8px;
  font-size: 20px;
  font-weight: 800;
  color: var(--ink);
}

.mcp-capability p:not(.mcp-tool-id) {
  margin-top: 9px;
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.8;
}

.mcp-result {
  padding-top: 10px;
  border-top: 1px dashed var(--line);
}

.mcp-result b {
  color: var(--ink);
}

/* 工具画廊 */
.mcp-gallery-grid {
  display: grid;
  grid-template-columns: minmax(240px, 0.46fr) minmax(0, 1.54fr);
  gap: 22px;
  align-items: start;
}

.mcp-tool-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.mcp-tool-strip span {
  padding: 6px 12px;
  border: 1px solid var(--primary-border);
  border-radius: 999px;
  color: var(--primary-hover);
  background: var(--surface-tint);
  font: 500 11.5px var(--font-mono);
}

/* 通用信息卡 */
.mcp-card-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.mcp-bg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.mcp-reli-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.info-card {
  padding: 24px 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
  transition: border-color 0.22s ease, transform 0.22s var(--ease-out), box-shadow 0.22s ease;
}

.mcp-tinted .info-card {
  background: var(--bg);
}

.info-card:hover {
  border-color: var(--primary-border);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.card-no {
  display: inline-block;
  color: var(--primary);
  font: 700 11.5px var(--font-mono);
  letter-spacing: 0.06em;
}

.info-card h3 {
  margin-top: 8px;
  font-size: 18.5px;
  font-weight: 800;
  color: var(--ink);
}

.info-card p {
  margin-top: 9px;
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.82;
}

/* 安装步骤 & 截图网格 */
.mcp-steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin-bottom: 24px;
}

.mcp-steps-grid li {
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--bg);
}

.mcp-steps-grid li > span {
  color: var(--primary);
  font: 600 11px var(--font-mono);
}

.mcp-steps-grid li p {
  margin-top: 8px;
  color: var(--ink-2);
  font-size: 13.8px;
  line-height: 1.75;
}

.shot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
  margin-top: 24px;
}

.shot-card {
  position: relative;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
  cursor: zoom-in;
  transition: transform 0.22s var(--ease-out), border-color 0.22s ease, box-shadow 0.22s ease;
}

.shot-card:hover {
  transform: translateY(-3px);
  border-color: var(--primary);
  box-shadow: var(--shadow-card);
}

.shot-card img {
  width: 100%;
  height: auto;
}

.shot-card figcaption {
  padding: 11px 14px;
  border-top: 1px solid var(--line-2);
  color: var(--ink-2);
  font-size: 12.5px;
  line-height: 1.6;
}

.shot-card--numbered figcaption {
  padding-left: 14px;
}

.shot-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font: 700 12px var(--font-mono);
  box-shadow: 0 4px 12px rgba(13, 138, 114, 0.35);
}

/* 典型流程 */
.mcp-flow2-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 24px;
  align-items: start;
}

.mcp-flow2-steps {
  display: grid;
  gap: 10px;
}

.mcp-flow2-steps li {
  display: grid;
  gap: 5px;
  padding: 16px 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--bg);
}

.mcp-flow2-steps li > span {
  color: var(--primary);
  font: 600 11px var(--font-mono);
}

.mcp-flow2-steps li p {
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.75;
}

.mcp-code--sticky {
  position: sticky;
  top: 160px;
}

.bullet-list {
  margin-top: 14px;
  display: grid;
  gap: 9px;
}

.bullet-list li {
  position: relative;
  padding-left: 18px;
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.75;
}

.bullet-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary);
}

.mcp-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 40px;
  padding: 32px 36px;
  border: 1px solid var(--primary-border);
  border-radius: var(--radius-xl);
  background: var(--surface-tint);
}

.mcp-cta h3 {
  font-size: clamp(19px, 2.2vw, 25px);
  font-weight: 900;
  line-height: 1.4;
  color: var(--ink);
}

@media (max-width: 960px) {
  .mcp-heading-row,
  .mcp-setup,
  .mcp-capability-grid,
  .mcp-gallery-grid,
  .mcp-card-grid-2,
  .mcp-flow2-grid {
    grid-template-columns: 1fr;
  }
  .mcp-proof-grid {
    grid-template-columns: 1fr;
  }
  .mcp-screen--offset {
    margin-top: 0;
  }
  .mcp-flow {
    grid-template-columns: repeat(2, 1fr);
  }
  .mcp-cta {
    flex-direction: column;
    align-items: flex-start;
    padding: 26px 22px;
  }
}

@media (max-width: 640px) {
  .mcp-flow {
    grid-template-columns: 1fr;
  }
}
</style>
