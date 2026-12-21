<script setup>
import {
  aiHighlights,
  aiSubscriptions,
  aiWorkflowPoints,
  experiences,
  processSteps,
  profile,
} from '../../data/profile.js'
</script>

<template>
  <!-- 02 / ABOUT -->
  <section id="about" class="block shell">
    <header class="section-head">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 02 / ABOUT</p>
      <h2>关于我</h2>
      <p class="section-note">{{ profile.tagline }}</p>
    </header>

    <div class="about-grid">
      <article class="about-card">
        <span class="about-kicker">DIRECTION</span>
        <h3>求职意向</h3>
        <p>
          目标岗位 <strong>Playable 创意策划</strong>，聚焦试玩广告与互动创意
        </p>
        <ul>
          <li>大四在读 2027 届 现于游族网络实习</li>
          <li>能写创意方案 也能自己做出可玩 Demo</li>
          <li>熟悉 AppLovin、TikTok、Facebook 与微信渠道</li>
        </ul>
      </article>

      <article class="about-card">
        <span class="about-kicker">ADVANTAGE</span>
        <h3>核心优势</h3>
        <p>
          有两段 <strong>Cocos 游戏开发</strong> 功底，更懂创意怎么快速落地
        </p>
        <ul>
          <li>美术、策划到打包全链路独立闭环</li>
          <li>自研 Playable 工作台与 MCP 提效工具</li>
          <li>单款试玩广告最快 3 小时完成 0→1 交付</li>
        </ul>
      </article>

      <article class="about-card">
        <span class="about-kicker">AI TOOLBOX</span>
        <h3>AI 工具全栈</h3>
        <p>
          几乎用过所有主流 <strong>AI 与生图工具</strong>，并把它们跑成日常工作流
        </p>
        <ul>
          <li>生图 AI、DeepSeek 及国内主流模型全部熟练上手</li>
          <li>Gemini 与 ChatGPT 长期官方会员（Pro / Plus）</li>
          <li>累计消耗 1,000 万+ Tokens 实战经验扎实</li>
        </ul>
      </article>

      <article class="about-card">
        <span class="about-kicker">PERSONALITY</span>
        <h3>性格与协作</h3>
        <p>
          性格好打交道 <strong>对接起来很轻松</strong>，团队里相处舒服
        </p>
        <ul>
          <li>沟通直接坦诚 懂策划、美术与开发的共同语言</li>
          <li>跨角色配合顺畅 很少出现扯皮和内耗</li>
          <li>情绪稳定 好说话 交代的事有回应、能闭环</li>
        </ul>
      </article>
    </div>
  </section>

  <!-- AI / VIBE CODING 实战面板 -->
  <section class="block shell">
    <div class="ai-panel">
      <div class="ai-glow" aria-hidden="true"></div>
      <header class="ai-head">
        <div>
          <p class="eyebrow ai-eyebrow"><span class="dot" aria-hidden="true"></span> AI &amp; VIBE CODING</p>
          <h2>重度 AI 玩家 拥有落地级开发工作流</h2>
          <p class="ai-lead">
            把 AI 融进策划、美术与开发日常 稳定把创意快速做成可上线试玩
          </p>
        </div>
        <div class="ai-subs">
          <div v-for="sub in aiSubscriptions" :key="sub.name" class="ai-sub-pill">
            <span class="sub-badge">{{ sub.tag }}</span>
            <div>
              <strong>{{ sub.name }}</strong>
              <small>{{ sub.vendor }}</small>
            </div>
          </div>
        </div>
      </header>

      <dl class="ai-metrics">
        <div v-for="item in aiHighlights" :key="item.label">
          <dt>{{ item.value }}</dt>
          <dd class="ai-metric-label">{{ item.label }}</dd>
          <dd class="ai-metric-desc">{{ item.desc }}</dd>
        </div>
      </dl>

      <ul class="ai-points">
        <li v-for="(line, idx) in aiWorkflowPoints" :key="idx">
          <span>0{{ idx + 1 }}</span>
          <p>{{ line }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- 03 / EXPERIENCE -->
  <section class="block shell">
    <header class="section-head section-head-row">
      <div>
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 03 / EXPERIENCE</p>
        <h2>三段游戏公司实习</h2>
        <p class="section-note">最新在最上方 游族创意策划 + 两段 Cocos 开发</p>
      </div>
      <router-link to="/internship" class="btn-outline-dark">
        <span>查看完整实习档案</span>
        <span aria-hidden="true">→</span>
      </router-link>
    </header>

    <ol class="exp-list">
      <li v-for="(item, idx) in experiences" :key="item.id" class="exp-item">
        <span class="exp-index">0{{ idx + 1 }}</span>
        <div class="exp-body">
          <div class="exp-head">
            <h3>{{ item.title }}</h3>
            <span class="exp-period">{{ item.period }}</span>
          </div>
          <p>{{ item.desc }}</p>
          <div class="exp-tags">
            <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </li>
    </ol>
  </section>

  <!-- 04 / HOW I WORK -->
  <section class="block shell">
    <header class="section-head">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 04 / HOW I WORK</p>
      <h2>我做一个玩法的方法</h2>
      <p class="section-note">先让用户 <strong>看懂、愿意动手</strong>，再留一个想继续的钩子。</p>
    </header>

    <div class="process-grid">
      <article v-for="step in processSteps" :key="step.step" class="process-card">
        <span class="process-watermark" aria-hidden="true">{{ step.step }}</span>
        <span class="process-step">STEP {{ step.step }}</span>
        <h3>{{ step.title }}</h3>
        <p>{{ step.desc }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.block {
  padding: var(--section) 0;
  border-top: 1px solid var(--line-2);
}

/* About */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.about-card {
  position: relative;
  overflow: hidden;
  padding: 32px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition: border-color 0.25s ease, transform 0.25s var(--ease-out), box-shadow 0.25s ease;
}

.about-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--primary-mint));
  opacity: 0;
  transition: opacity 0.25s ease;
}

.about-card:hover {
  border-color: var(--primary-border);
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}

.about-card:hover::before {
  opacity: 1;
}

.about-kicker {
  display: inline-block;
  margin-bottom: 10px;
  color: var(--primary);
  font: 600 10.5px var(--font-mono);
  letter-spacing: 0.12em;
}

.about-card h3 {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
  color: var(--ink);
}

.about-card p {
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.85;
}

.about-card p strong {
  color: var(--ink);
}

.about-card ul {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px dashed var(--line);
  display: grid;
  gap: 10px;
}

.about-card li {
  position: relative;
  padding-left: 20px;
  color: var(--ink-2);
  font-size: 14.5px;
}

.about-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 9px;
  height: 2px;
  border-radius: 2px;
  background: var(--primary);
}

/* AI / Vibe Coding Panel */
.ai-panel {
  position: relative;
  overflow: hidden;
  padding: 40px 42px;
  border-radius: var(--radius-xl);
  background: linear-gradient(140deg, var(--surface-dark) 0%, #122934 62%, #0f2e2b 100%);
  color: var(--ink-on-dark);
  box-shadow: var(--shadow-float);
}

.ai-glow {
  position: absolute;
  top: -100px;
  right: -80px;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(85, 214, 187, 0.24) 0%, transparent 70%);
  pointer-events: none;
}

.ai-head {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 28px;
  flex-wrap: wrap;
}

.ai-eyebrow {
  color: var(--primary-mint);
}

.ai-eyebrow .dot {
  background: var(--primary-mint);
  box-shadow: 0 0 0 4px rgba(85, 214, 187, 0.2);
}

.ai-head h2 {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 900;
  line-height: 1.22;
  letter-spacing: -0.03em;
  color: #fff;
}

.ai-lead {
  margin-top: 10px;
  max-width: 580px;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--muted-on-dark);
}

.ai-subs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ai-sub-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.06);
}

.sub-badge {
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(85, 214, 187, 0.18);
  color: var(--primary-mint);
  font: 700 10.5px var(--font-mono);
  letter-spacing: 0.06em;
}

.ai-sub-pill strong {
  display: block;
  font-size: 13.5px;
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
}

.ai-sub-pill small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--muted-on-dark);
}

.ai-metrics {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 28px;
}

.ai-metrics > div {
  padding: 20px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.045);
}

.ai-metrics dt {
  font: 800 clamp(26px, 3vw, 34px)/1.1 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--primary-mint);
}

.ai-metric-label {
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 700;
  color: #fff;
}

.ai-metric-desc {
  margin-top: 6px;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--muted-on-dark);
}

.ai-points {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;
  padding-top: 20px;
  border-top: 1px dashed rgba(255, 255, 255, 0.14);
}

.ai-points li {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
}

.ai-points span {
  font: 700 11.5px/1.6 var(--font-mono);
  color: var(--primary-mint);
}

.ai-points p {
  font-size: 13px;
  line-height: 1.75;
  color: rgba(237, 246, 247, 0.86);
}

/* Experience */
.exp-list {
  display: grid;
  gap: 16px;
}

.exp-item {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 20px;
  padding: 26px 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
  transition: border-color 0.22s ease, box-shadow 0.22s ease;
}

.exp-item:hover {
  border-color: var(--primary-border);
  box-shadow: var(--shadow-card);
}

.exp-index {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--primary-soft);
  color: var(--primary-hover);
  font: 700 13px var(--font-mono);
}

.exp-body {
  display: grid;
  gap: 10px;
}

.exp-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.exp-head h3 {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.exp-period {
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--surface-soft);
  color: var(--muted);
  font: 500 11.5px var(--font-mono);
}

.exp-body p {
  color: var(--ink-2);
  font-size: 14.5px;
  line-height: 1.85;
}

.exp-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 2px;
}

.exp-tags span {
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--ink-2);
  font: 500 11.5px var(--font-mono);
}

/* Process */
.process-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.process-card {
  position: relative;
  overflow: hidden;
  padding: 32px 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition: border-color 0.25s ease, transform 0.25s var(--ease-out), box-shadow 0.25s ease;
}

.process-card:hover {
  border-color: var(--primary);
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.process-watermark {
  position: absolute;
  top: 10px;
  right: 18px;
  font: 900 58px/1 var(--font-display);
  letter-spacing: -0.05em;
  color: var(--primary);
  opacity: 0.08;
  pointer-events: none;
}

.process-step {
  display: inline-block;
  margin-bottom: 16px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--primary-soft);
  font: 600 11px var(--font-mono);
  color: var(--primary-hover);
  letter-spacing: 0.08em;
}

.process-card h3 {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.process-card p {
  margin-top: 10px;
  color: var(--ink-2);
  font-size: 14.5px;
  line-height: 1.85;
}

@media (max-width: 960px) {
  .about-grid,
  .process-grid,
  .ai-metrics,
  .ai-points {
    grid-template-columns: 1fr;
  }
  .ai-panel {
    padding: 30px 26px;
  }
}

@media (max-width: 640px) {
  .about-card,
  .exp-item,
  .process-card,
  .ai-panel {
    padding: 22px 20px;
  }
  .exp-item {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
