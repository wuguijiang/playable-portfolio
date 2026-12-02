<script setup>
import { profile } from '../../data/profile.js'

defineEmits(['open-mail'])
</script>

<template>
  <section id="contact" class="contact shell">
    <div class="contact-card">
      <div class="contact-glow" aria-hidden="true"></div>
      <div class="contact-content">
        <p class="eyebrow contact-eyebrow"><span class="dot" aria-hidden="true"></span> CONTACT</p>
        <h2>有一个 Cocos 项目想一起做？<br /><em>欢迎聊聊。</em></h2>
        <div class="contact-actions">
          <a class="btn btn-mint" :href="`mailto:${profile.email}`">{{ profile.email }} ↗</a>
          <button class="btn btn-dark-ghost" type="button" @click="$emit('open-mail')">复制邮箱</button>
          <a class="btn btn-dark-ghost" href="#top">回到顶部 ↑</a>
        </div>
        <ul class="contact-list">
          <li><span>状态</span><b>{{ profile.status }} · 求职中</b></li>
          <li><span>岗位</span><b>Cocos 游戏开发</b></li>
          <li><span>城市</span><b>可实习 · 可远程</b></li>
          <li><span>回复</span><b>1 个工作日内</b></li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: var(--section) 0 calc(var(--section) + 12px);
  border-top: 1px solid var(--line-2);
}

.contact-card {
  position: relative;
  overflow: hidden;
  padding: 56px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-xl);
  background: var(--surface-dark);
  color: var(--ink-on-dark);
  box-shadow: var(--shadow-float);
}

.contact-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(62% 80% at 96% 4%, rgba(85, 214, 187, 0.24) 0%, transparent 62%),
    radial-gradient(50% 70% at 4% 100%, rgba(232, 108, 58, 0.16) 0%, transparent 60%);
}

.contact-content {
  position: relative;
  z-index: 1;
}

.contact-eyebrow {
  color: var(--primary-mint);
}

.contact-eyebrow .dot {
  background: var(--primary-mint);
  box-shadow: 0 0 0 4px rgba(85, 214, 187, 0.2);
}

.contact-card h2 {
  font-size: clamp(26px, 3.2vw, 42px);
  line-height: 1.24;
  letter-spacing: -0.035em;
  font-weight: 900;
  color: #ffffff;
}

.contact-card h2 em {
  font-style: normal;
  color: var(--primary-mint);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.btn-mint {
  background: var(--primary-mint);
  color: #0b1e24;
  font-weight: 800;
}

.btn-mint:hover {
  background: #7ee4cf;
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -12px rgba(85, 214, 187, 0.55);
}

.btn-dark-ghost {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.16);
  color: #edf6f7;
}

.btn-dark-ghost:hover {
  border-color: var(--primary-mint);
  color: var(--primary-mint);
  background: rgba(85, 214, 187, 0.1);
  transform: translateY(-2px);
}

.contact-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid var(--line-dark);
}

.contact-list li {
  display: grid;
  gap: 5px;
}

.contact-list span {
  font: 500 11px var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--muted-on-dark);
  text-transform: uppercase;
}

.contact-list b {
  font-size: 14.5px;
  font-weight: 700;
  color: #ffffff;
}

@media (max-width: 960px) {
  .contact-list {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .contact-card {
    padding: 32px 24px;
  }
}
</style>
