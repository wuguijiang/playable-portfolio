<script setup>
import { experiences, processSteps, profile } from '../../data/profile.js'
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
          目标岗位是 <strong>Cocos 游戏开发</strong>，偏向 H5 / 试玩广告 / 小游戏方向。
          接受实习与全职，工作地可灵活沟通。
        </p>
        <ul>
          <li>大四在读，2027 年毕业</li>
          <li>前端与 Cocos Creator 双栈，习惯写 TS</li>
          <li>熟悉 Cocos MCP、UI 框架与动画系统</li>
          <li>日常用 Codex 提效，能写清晰的提示词</li>
        </ul>
      </article>

      <article class="about-card">
        <span class="about-kicker">WHY COCOS</span>
        <h3>为什么是 Cocos</h3>
        <p>
          喜欢 Cocos 的轻量与可定制：能直接用 TypeScript 写组件，也能用 MCP 把 AI 串进工作流。
          试玩广告对"前 3 秒留住人"要求很高，正好对上我对交互节奏的执念。
        </p>
        <ul>
          <li>把 H5 互动做成可交付的试玩广告</li>
          <li>对素材切点与节拍有感觉</li>
          <li>愿意为美术与表现做工程化适配</li>
        </ul>
      </article>
    </div>
  </section>

  <!-- 03 / EXPERIENCE -->
  <section class="block shell">
    <header class="section-head">
      <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 03 / EXPERIENCE</p>
      <h2>近期在做的事</h2>
      <p class="section-note">学校课程以外，自己在持续投入的方向。</p>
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
  .process-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .about-card,
  .exp-item,
  .process-card {
    padding: 22px 20px;
  }
  .exp-item {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
