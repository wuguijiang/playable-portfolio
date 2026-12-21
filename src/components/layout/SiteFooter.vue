<script setup>
import { profile } from '../../data/profile.js'
</script>

<template>
  <footer class="footer-wrap">
    <div class="footer shell">
      <div class="footer-left">
        <strong>© 2026 {{ profile.name }}</strong>
        <span>PLAYABLE CREATIVE · 2027</span>
      </div>
      <div class="footer-links">
        <router-link to="/">首页</router-link>
        <router-link to="/tools">工具</router-link>
        <router-link to="/play">游戏</router-link>
        <router-link to="/internship">实习</router-link>
        <a :href="`mailto:${profile.email}`">邮箱联系 ↗</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-wrap {
  border-top: 1px solid var(--line);
  background: var(--surface);
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 28px 0 36px;
  color: var(--muted);
  font: 500 12px var(--font-mono);
  letter-spacing: 0.04em;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.footer-left strong {
  color: var(--ink);
  font-family: var(--font-sans);
  font-weight: 800;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 18px;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
}

.footer-links a {
  color: var(--ink-2);
  transition: color 0.2s;
}

.footer-links a:hover {
  color: var(--primary);
}

@media (max-width: 640px) {
  .footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px 0 30px;
  }
}
</style>
