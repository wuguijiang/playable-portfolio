<script setup>
import { ref } from 'vue'
import { profile } from '../data/profile.js'
import { growthComparison, internships, internshipStats } from '../data/internship.js'
import MailModal from '../components/home/MailModal.vue'

const activeFilter = ref('all')
const mailModalOpen = ref(false)

function selectAnchor(id) {
  activeFilter.value = id
  if (id === 'all') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(`exp-${id}`)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <main class="page intern-page">
    <!-- 顶部 Hero -->
    <section class="intern-hero-band">
      <div class="intern-grid-bg" aria-hidden="true"></div>
      <div class="intern-hero shell">
        <div class="intern-hero-copy">
          <p class="eyebrow intern-eyebrow">
            <span class="dot" aria-hidden="true"></span>
            INTERNSHIP / 2026 · EXPERIENCE
          </p>
          <h1>
            <span class="has-gradient-text">三段实习</span><br />
            从入门到 3 小时独立闭环
          </h1>
          <p class="intern-lead">
            游族网络（创意策划）· 福州猩猩互娱 · 武汉奇力造物（Cocos 开发）<br />
            最新在最上方 一眼看清从开发到创意策划的成长路径
          </p>

          <div class="intern-jump" role="group" aria-label="快速定位实习经历">
            <button
              type="button"
              :class="{ active: activeFilter === 'all' }"
              @click="selectAnchor('all')"
            >
              全部时间轴
            </button>
            <button
              v-for="item in internships"
              :key="item.id"
              type="button"
              :class="{ active: activeFilter === item.id }"
              @click="selectAnchor(item.id)"
            >
              <span>{{ item.order }} · {{ item.shortName }}</span>
              <span class="jump-period">{{ item.period }}</span>
            </button>
          </div>
        </div>

        <aside class="intern-stats-card" aria-label="实习成果概览">
          <div class="stats-accent" aria-hidden="true"></div>
          <p class="stats-kicker">2026 SUMMARY</p>
          <dl class="stats-grid">
            <div v-for="stat in internshipStats" :key="stat.label">
              <dt>{{ stat.value }}</dt>
              <dd>{{ stat.label }}</dd>
            </div>
          </dl>
          <p class="stats-note">
            两段 Cocos 开发功底 × 独立创意落地能力
          </p>
        </aside>
      </div>
    </section>

    <!-- 时间轴经历详情 -->
    <section class="timeline-section shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 01 / TIMELINE</p>
        <h2>实习时间线</h2>
        <p class="section-note">最新在最上方 一眼看清每段岗位与核心产出</p>
      </header>

      <ol class="timeline">
        <li
          v-for="item in internships"
          :id="`exp-${item.id}`"
          :key="item.id"
          class="timeline-item"
          :style="{
            '--item-accent': item.accent,
            '--item-accent-soft': item.accentSoft,
            '--logo-bg': item.logoBg,
          }"
        >
          <div class="timeline-rail" aria-hidden="true">
            <span class="timeline-node">{{ item.order }}</span>
            <span class="timeline-line"></span>
          </div>

          <article class="company-card">
            <div class="company-top-bar" aria-hidden="true"></div>

            <!-- 头部：Logo + 公司信息 + 时间 -->
            <header class="company-head">
              <div class="company-brand">
                <span class="company-logo" :class="{ 'is-small-logo': item.isSmallLogo }">
                  <img :src="item.logo" :alt="`${item.company} 图标`" decoding="async" />
                </span>
                <div class="company-title-group">
                  <div class="company-meta-row">
                    <span class="stage-pill" :class="{ 'is-current': item.current }">
                      <i v-if="item.current" class="live-dot" aria-hidden="true"></i>
                      {{ item.stage }}
                    </span>
                    <span class="location-pill">{{ item.location }} · {{ item.duration }}</span>
                  </div>
                  <h3>{{ item.company }}</h3>
                  <p class="company-role">
                    <strong>{{ item.role }}</strong>
                    <span class="sep" aria-hidden="true">/</span>
                    <span>{{ item.project }}</span>
                  </p>
                </div>
              </div>
              <time class="company-period">{{ item.period }}</time>
            </header>

            <!-- 概要 -->
            <p class="company-summary">{{ item.summary }}</p>

            <!-- 四格关键指标 -->
            <dl class="company-metrics">
              <div v-for="metric in item.metrics" :key="metric.label">
                <dt>{{ metric.value }}</dt>
                <dd>{{ metric.label }}</dd>
              </div>
            </dl>

            <!-- 职责与收获双栏 -->
            <div class="company-columns">
              <div class="col-box">
                <h4>
                  <span class="col-dot" aria-hidden="true"></span>
                  核心工作与产出
                </h4>
                <ul class="resp-list">
                  <li v-for="(line, idx) in item.responsibilities" :key="idx">
                    <span class="resp-idx">{{ String(idx + 1).padStart(2, '0') }}</span>
                    <span>{{ line }}</span>
                  </li>
                </ul>
              </div>

              <div class="col-box col-box-soft">
                <h4>
                  <span class="col-dot" aria-hidden="true"></span>
                  关键收获
                </h4>
                <div class="gain-list">
                  <div v-for="gain in item.gains" :key="gain.title" class="gain-item">
                    <b>{{ gain.title }}</b>
                    <p>{{ gain.desc }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 多渠道适配徽章（如有） -->
            <div v-if="item.channels && item.channels.length" class="company-channels">
              <span class="channels-label">覆盖渠道</span>
              <div class="channels-list">
                <span v-for="ch in item.channels" :key="ch">{{ ch }}</span>
              </div>
            </div>

            <!-- 底部标签 + 联动跳转 -->
            <footer class="company-foot">
              <div class="company-tags">
                <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
              </div>
              <div v-if="item.links.length" class="company-links">
                <router-link
                  v-for="link in item.links"
                  :key="link.to"
                  :to="link.to"
                  class="btn btn-sm"
                  :class="link.primary ? 'btn-primary has-btn-sheen' : 'btn-ghost'"
                >
                  <span>{{ link.label }}</span>
                  <span aria-hidden="true">→</span>
                </router-link>
              </div>
            </footer>
          </article>
        </li>
      </ol>
    </section>

    <!-- 成长跃迁对照 -->
    <section class="growth-section shell">
      <header class="section-head">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 02 / GROWTH</p>
        <h2>一年内的三阶能力跃迁</h2>
        <p class="section-note">开发基础 → 全流程提效 → Playable 创意策划独立闭环</p>
      </header>

      <div class="growth-grid">
        <article v-for="(block, idx) in growthComparison" :key="block.company" class="growth-card">
          <span class="growth-watermark" aria-hidden="true">0{{ idx + 1 }}</span>
          <div class="growth-meta">
            <span class="growth-phase">{{ block.phase }}</span>
            <span class="growth-company">{{ block.company }}</span>
          </div>
          <h3>{{ block.title }}</h3>
          <ul>
            <li v-for="point in block.points" :key="point">{{ point }}</li>
          </ul>
          <span v-if="idx === 0" class="growth-arrow" aria-hidden="true">→</span>
        </article>
      </div>
    </section>

    <!-- 底部收尾 CTA -->
    <section class="intern-cta shell">
      <div class="cta-panel">
        <div class="cta-glow" aria-hidden="true"></div>
        <div class="cta-copy">
          <p class="eyebrow cta-eyebrow"><span class="dot" aria-hidden="true"></span> NEXT STEP</p>
          <h2>想看实战产出 直接点开试试</h2>
          <p>
            想看实战产出或聊 Playable 创意策划机会 随时联系
          </p>
        </div>
        <div class="cta-actions">
          <router-link to="/play" class="btn cta-btn-primary">
            <span>试玩全部作品</span>
            <span aria-hidden="true">→</span>
          </router-link>
          <router-link to="/tools" class="btn cta-btn-ghost">查看 MCP 工具</router-link>
          <button type="button" class="btn cta-btn-ghost" @click="mailModalOpen = true">
            发邮件联系 ↗
          </button>
        </div>
      </div>
    </section>

    <MailModal
      :open="mailModalOpen"
      :email="profile.email"
      @close="mailModalOpen = false"
    />
  </main>
</template>

<style scoped>
/* ---------- Hero ---------- */
.intern-hero-band {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(58% 68% at 88% 12%, rgba(85, 214, 187, 0.2) 0%, transparent 62%),
    radial-gradient(46% 56% at 8% 92%, rgba(232, 108, 58, 0.08) 0%, transparent 60%),
    linear-gradient(180deg, #ffffff 0%, var(--bg) 100%);
  border-bottom: 1px solid var(--line-2);
}

.intern-grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(90deg, rgba(13, 138, 114, 0.05) 1px, transparent 1px),
    linear-gradient(rgba(13, 138, 114, 0.05) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%);
}

.intern-hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.24fr 0.76fr;
  gap: 48px;
  align-items: center;
  padding: 58px 0 68px;
}

.intern-eyebrow {
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--primary-border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.86);
  color: var(--primary-hover);
  margin-bottom: 18px;
}

.intern-hero-copy h1 {
  font-size: clamp(36px, 4.8vw, 58px);
  line-height: 1.12;
  letter-spacing: -0.045em;
  font-weight: 900;
  color: var(--ink);
}

.intern-lead {
  margin-top: 18px;
  max-width: 560px;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 2;
}

.intern-lead strong {
  color: var(--ink);
  font-weight: 700;
}

.intern-jump {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
}

.intern-jump button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 700;
  transition: all 0.22s var(--ease-out);
}

.intern-jump button:hover {
  border-color: var(--primary);
  color: var(--primary);
  transform: translateY(-1px);
}

.intern-jump button.active {
  background: var(--ink);
  border-color: var(--ink);
  color: #fff;
  box-shadow: 0 10px 20px -12px rgba(13, 29, 38, 0.5);
}

.jump-period {
  font: 500 11px var(--font-mono);
  color: var(--muted);
}

.intern-jump button.active .jump-period {
  color: rgba(255, 255, 255, 0.72);
}

/* 右侧统计卡 */
.intern-stats-card {
  position: relative;
  overflow: hidden;
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-float);
}

.stats-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--accent), var(--primary), var(--primary-mint));
}

.stats-kicker {
  font: 600 11px var(--font-mono);
  letter-spacing: 0.14em;
  color: var(--primary-hover);
  margin-bottom: 16px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.stats-grid > div {
  padding: 15px 16px;
  border: 1px solid var(--line-2);
  border-radius: var(--radius-sm);
  background: var(--bg);
}

.stats-grid dt {
  font: 800 26px/1.1 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--ink);
}

.stats-grid dd {
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--muted);
  font-weight: 500;
}

.stats-note {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px dashed var(--line);
  font-size: 13px;
  line-height: 1.75;
  color: var(--ink-2);
}

.stats-note strong {
  color: var(--ink);
}

/* ---------- 时间轴 ---------- */
.timeline-section {
  padding: var(--section) 0 40px;
}

.timeline {
  display: grid;
  gap: 28px;
}

.timeline-item {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  gap: 24px;
  scroll-margin-top: 90px;
}

.timeline-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 28px;
}

.timeline-node {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 14px;
  background: var(--item-accent-soft);
  border: 1.5px solid var(--item-accent);
  color: var(--item-accent);
  font: 700 13.5px var(--font-mono);
  box-shadow: 0 8px 20px -12px rgba(13, 29, 38, 0.25);
}

.timeline-line {
  width: 2px;
  flex: 1;
  min-height: 40px;
  margin-top: 12px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--item-accent), rgba(197, 212, 220, 0.4));
}

.timeline-item:last-child .timeline-line {
  background: linear-gradient(180deg, var(--item-accent), transparent);
}

/* ---------- 公司卡片 ---------- */
.company-card {
  position: relative;
  overflow: hidden;
  padding: 34px;
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition: border-color 0.26s ease, box-shadow 0.26s ease;
}

.company-card:hover {
  border-color: var(--line-strong);
  box-shadow: var(--shadow-hover);
}

.company-top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--item-accent), var(--primary-mint));
}

.company-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
}

.company-brand {
  display: flex;
  gap: 18px;
  align-items: center;
  min-width: 0;
}

.company-logo {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  flex: none;
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: var(--logo-bg);
  box-shadow: 0 12px 24px -14px rgba(13, 29, 38, 0.35);
}

.company-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.company-logo.is-small-logo img {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  object-fit: contain;
}

.company-title-group {
  min-width: 0;
}

.company-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
}

.stage-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--item-accent-soft);
  color: var(--item-accent);
  font: 700 11px var(--font-mono);
  letter-spacing: 0.03em;
}

.stage-pill.is-current {
  border: 1px solid rgba(234, 88, 12, 0.3);
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--item-accent);
  box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.22);
}

.location-pill {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--surface-soft);
  color: var(--muted);
  font: 500 11px var(--font-mono);
}

.company-title-group h3 {
  font-size: clamp(20px, 2.3vw, 26px);
  font-weight: 900;
  letter-spacing: -0.025em;
  line-height: 1.25;
  color: var(--ink);
}

.company-role {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--ink-2);
}

.company-role strong {
  color: var(--item-accent);
  font-weight: 700;
}

.company-role .sep {
  color: var(--line-strong);
}

.company-period {
  flex: none;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink);
  font: 600 12.5px var(--font-mono);
  letter-spacing: 0.02em;
}

.company-summary {
  margin-top: 22px;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.9;
}

.company-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 22px;
}

.company-metrics > div {
  padding: 14px 16px;
  border: 1px solid var(--line-2);
  border-radius: var(--radius-sm);
  background: var(--bg);
}

.company-metrics dt {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.company-metrics dd {
  margin-top: 4px;
  font-size: 12px;
  color: var(--muted);
}

/* 职责与收获双栏 */
.company-columns {
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  gap: 18px;
  margin-top: 22px;
}

.col-box {
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--surface);
}

.col-box-soft {
  background: var(--surface-tint);
  border-color: var(--primary-border);
}

.col-box h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 14px;
}

.col-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--item-accent);
}

.resp-list {
  display: grid;
  gap: 12px;
}

.resp-list li {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-2);
}

.resp-idx {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-top: 2px;
  border-radius: 8px;
  background: var(--item-accent-soft);
  color: var(--item-accent);
  font: 700 10.5px var(--font-mono);
}

.gain-list {
  display: grid;
  gap: 14px;
}

.gain-item b {
  display: block;
  font-size: 13.5px;
  font-weight: 800;
  color: var(--ink);
}

.gain-item p {
  margin-top: 3px;
  font-size: 13px;
  line-height: 1.75;
  color: var(--ink-2);
}

/* 覆盖渠道 */
.company-channels {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 20px;
  padding: 13px 16px;
  border: 1px solid rgba(234, 88, 12, 0.22);
  border-radius: var(--radius-sm);
  background: var(--item-accent-soft);
}

.channels-label {
  font: 700 11.5px var(--font-mono);
  color: var(--item-accent);
  letter-spacing: 0.06em;
  flex: none;
}

.channels-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.channels-list span {
  padding: 4px 11px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid rgba(234, 88, 12, 0.2);
  color: var(--ink);
  font: 600 12px var(--font-mono);
}

/* 底部标签与联动 */
.company-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px dashed var(--line);
}

.company-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.company-tags span {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--bg);
  color: var(--ink-2);
  font: 500 11.5px var(--font-mono);
}

.company-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-sm {
  padding: 9px 16px;
  font-size: 13px;
}

/* ---------- 成长跃迁 ---------- */
.growth-section {
  padding: var(--section) 0 40px;
}

.growth-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.growth-card {
  position: relative;
  overflow: hidden;
  padding: 30px;
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition: transform 0.25s var(--ease-out), border-color 0.25s ease, box-shadow 0.25s ease;
}

.growth-card:hover {
  transform: translateY(-3px);
  border-color: var(--primary-border);
  box-shadow: var(--shadow-hover);
}

.growth-watermark {
  position: absolute;
  top: 12px;
  right: 22px;
  font: 900 58px/1 var(--font-display);
  letter-spacing: -0.05em;
  color: var(--primary);
  opacity: 0.08;
  pointer-events: none;
}

.growth-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
}

.growth-phase {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--primary-soft);
  color: var(--primary-hover);
  font: 600 11px var(--font-mono);
}

.growth-company {
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
}

.growth-card h3 {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ink);
  margin-bottom: 14px;
}

.growth-card ul {
  display: grid;
  gap: 9px;
}

.growth-card li {
  position: relative;
  padding-left: 18px;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink-2);
}

.growth-card li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 11px;
  width: 8px;
  height: 2px;
  border-radius: 2px;
  background: var(--primary);
}

.growth-arrow {
  display: none;
}

/* ---------- 底部 CTA ---------- */
.intern-cta {
  padding: 36px 0 84px;
}

.cta-panel {
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
  padding: 42px 44px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, var(--surface-dark) 0%, #132a35 100%);
  color: var(--ink-on-dark);
  box-shadow: var(--shadow-float);
}

.cta-glow {
  position: absolute;
  top: -80px;
  right: -60px;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(85, 214, 187, 0.28) 0%, transparent 70%);
  pointer-events: none;
}

.cta-copy {
  position: relative;
  max-width: 560px;
}

.cta-eyebrow {
  color: var(--primary-mint);
}

.cta-eyebrow .dot {
  background: var(--primary-mint);
}

.cta-copy h2 {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 900;
  letter-spacing: -0.03em;
  color: #fff;
}

.cta-copy p:last-child {
  margin-top: 12px;
  color: var(--muted-on-dark);
  font-size: 14.5px;
  line-height: 1.85;
}

.cta-actions {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cta-btn-primary {
  background: var(--primary-mint);
  color: #0b1b22;
}

.cta-btn-primary:hover {
  background: #6ee7cf;
  transform: translateY(-2px);
}

.cta-btn-ghost {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.22);
  color: #fff;
}

.cta-btn-ghost:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: var(--primary-mint);
  color: var(--primary-mint);
  transform: translateY(-2px);
}

/* ---------- 响应式 ---------- */
@media (max-width: 960px) {
  .intern-hero {
    grid-template-columns: 1fr;
    padding: 42px 0 52px;
    gap: 32px;
  }
  .company-columns,
  .growth-grid {
    grid-template-columns: 1fr;
  }
  .company-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .cta-panel {
    padding: 32px 26px;
  }
}

@media (max-width: 640px) {
  .timeline-item {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .timeline-rail {
    flex-direction: row;
    padding-top: 0;
    gap: 12px;
  }
  .timeline-line {
    height: 2px;
    min-height: 0;
    margin-top: 0;
    background: linear-gradient(90deg, var(--item-accent), transparent);
  }
  .company-card {
    padding: 24px 18px;
    border-radius: var(--radius);
  }
  .company-brand {
    align-items: flex-start;
    gap: 14px;
  }
  .company-logo {
    width: 58px;
    height: 58px;
    border-radius: 14px;
  }
  .col-box {
    padding: 18px 16px;
  }
  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }
  .intern-cta {
    padding: 24px 0 60px;
  }
  .cta-panel {
    padding: 26px 20px;
  }
}
</style>
