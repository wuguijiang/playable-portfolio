<script setup>
import shiLogo from '../../assets/shi-logo.webp'
import { aiSubscriptions, basics, heroTags, profile } from '../../data/profile.js'

defineEmits(['open-mail'])

const highlights = [
  { value: '100+', label: '独立交付试玩广告' },
  { value: '1,000W+', label: '累计 AI Tokens' },
  { value: '3 段', label: '游族 / 猩猩 / 奇力实习' },
]
</script>

<template>
  <section id="top" class="hero-band">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="hero shell">
      <div class="hero-copy">
        <p class="eyebrow hero-eyebrow">
          <span class="dot" aria-hidden="true"></span>
          2027 · PLAYABLE CREATIVE
        </p>

        <h1>
          <span class="has-gradient-text has-text-sheen" :data-sheen="profile.name">{{ profile.name }}</span>
        </h1>

        <p class="hero-text">
          求职 <strong>{{ profile.role }}</strong> · 现于 <strong>游族网络</strong> 实习<br />
          两段 Cocos 开发功底 独立完成从创意到上线
        </p>

        <div class="hero-actions">
          <router-link class="btn btn-primary has-btn-sheen" to="/play">
            <span>试玩作品</span>
            <span aria-hidden="true">→</span>
          </router-link>
          <router-link class="btn btn-ghost" to="/internship">实习经历</router-link>
          <router-link class="btn btn-ghost" to="/tools">自研工具</router-link>
          <button class="btn btn-ghost" type="button" @click="$emit('open-mail')">发邮件 ↗</button>
        </div>

        <dl class="hero-metrics">
          <div v-for="item in highlights" :key="item.label">
            <dt>{{ item.value }}</dt>
            <dd>{{ item.label }}</dd>
          </div>
        </dl>
      </div>

      <aside class="hero-card" aria-label="候选人速览">
        <div class="hero-card-accent" aria-hidden="true"></div>

        <div class="hero-card-head">
          <span class="avatar" aria-hidden="true">
            <img :src="shiLogo" alt="" fetchpriority="high" decoding="async" />
          </span>
          <div>
            <p class="hero-card-name">
              {{ profile.name }}
              <small>· {{ profile.enName }}</small>
            </p>
            <p class="hero-card-role">{{ profile.intent }}</p>
          </div>
        </div>

        <dl class="hero-card-list">
          <div v-for="item in basics" :key="item.label">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>

        <div class="hero-card-tags">
          <span v-for="tag in heroTags" :key="tag">{{ tag }}</span>
        </div>

        <div class="hero-ai-badges" aria-label="常用 AI 订阅">
          <div v-for="sub in aiSubscriptions" :key="sub.name" class="ai-badge">
            <span class="ai-badge-dot" aria-hidden="true"></span>
            <strong>{{ sub.name }}</strong>
            <small>{{ sub.tag }}</small>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero-band {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(62% 72% at 86% 10%, rgba(85, 214, 187, 0.2) 0%, transparent 62%),
    radial-gradient(48% 58% at 12% 88%, rgba(232, 108, 58, 0.08) 0%, transparent 60%),
    linear-gradient(180deg, #ffffff 0%, var(--bg) 100%);
}

.hero-grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(90deg, rgba(13, 138, 114, 0.055) 1px, transparent 1px),
    linear-gradient(rgba(13, 138, 114, 0.055) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%);
}

.hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.16fr 0.84fr;
  gap: 56px;
  align-items: center;
  padding: 68px 0 84px;
}

.hero-eyebrow {
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--primary-border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: var(--primary-hover);
  margin-bottom: 20px;
}

.hero-copy h1 {
  font-size: clamp(54px, 7.6vw, 108px);
  line-height: 1.02;
  letter-spacing: -0.05em;
  font-weight: 900;
  margin: 0 0 22px;
}

.hero-text {
  max-width: 480px;
  color: var(--ink-2);
  font-size: 16px;
  line-height: 2;
  letter-spacing: 0.01em;
}

.hero-text strong {
  color: var(--ink);
  font-weight: 800;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.hero-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, max-content));
  gap: 20px 36px;
  margin-top: 40px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

.hero-metrics dt {
  font: 800 24px/1.1 var(--font-display);
  letter-spacing: -0.03em;
  color: var(--ink);
}

.hero-metrics dd {
  margin-top: 5px;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 500;
}

/* 候选人卡片 */
.hero-card {
  position: relative;
  overflow: hidden;
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-float);
}

.hero-card-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--primary-mint), #38bdf8);
}

.hero-card-head {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 22px;
}

.avatar {
  width: 56px;
  height: 56px;
  flex: none;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid var(--primary-border);
  background: #effaf8;
  box-shadow: 0 8px 20px -12px rgba(13, 138, 114, 0.45);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.08);
}

.hero-card-name {
  font-weight: 900;
  font-size: 19px;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.hero-card-name small {
  font-weight: 500;
  color: var(--muted);
  font-size: 12.5px;
}

.hero-card-role {
  margin-top: 4px;
  color: var(--primary-hover);
  font-size: 13px;
  font-weight: 600;
}

.hero-card-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.hero-card-list > div {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  background: var(--bg);
  border: 1px solid var(--line-2);
}

.hero-card-list dt {
  font: 500 10.5px var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--muted);
  text-transform: uppercase;
}

.hero-card-list dd {
  margin-top: 4px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink);
}

.hero-card-tags {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px dashed var(--line);
}

.hero-card-tags span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 8px;
  border: 1px solid var(--primary-border);
  border-radius: 999px;
  font: 500 11px var(--font-mono);
  color: var(--primary-hover);
  background: var(--surface-tint);
  white-space: nowrap;
  text-align: center;
}

.hero-ai-badges {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 14px;
}

.ai-badge {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 11px;
  border-radius: var(--radius-sm);
  background: var(--surface-dark);
  color: var(--ink-on-dark);
  font-size: 12px;
}

.ai-badge-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--primary-mint);
  box-shadow: 0 0 0 3px rgba(85, 214, 187, 0.2);
}

.ai-badge strong {
  font-weight: 700;
  white-space: nowrap;
}

.ai-badge small {
  margin-left: auto;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(85, 214, 187, 0.16);
  color: var(--primary-mint);
  font: 700 9.5px var(--font-mono);
  letter-spacing: 0.05em;
}

@media (max-width: 960px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 46px 0 60px;
    gap: 36px;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 36px 0 48px;
  }
  .hero-copy h1 {
    font-size: clamp(46px, 13vw, 68px);
  }
  .hero-metrics {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-top: 32px;
  }
  .hero-metrics dt {
    font-size: 20px;
  }
  .hero-card {
    padding: 22px;
  }
  .hero-card-tags {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
