<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import shiLogo from '../../assets/shi-logo.webp'
import { navItems, profile } from '../../data/profile.js'

const route = useRoute()
const menuOpen = ref(false)

function navHref(item) {
  if (item.page === 'tools') return '/tools'
  if (item.page === 'play') return '/play'
  if (route.name === 'tools' || route.name === 'play') return `/#${item.anchor}`
  return `#${item.anchor}`
}

function isNavActive(item) {
  if (item.page === 'tools') return route.name === 'tools'
  if (item.page === 'play') return route.name === 'play'
  if (route.name !== 'home') return false
  if (item.anchor === 'contact') return route.hash === '#contact'
  return route.hash !== '#contact'
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner shell">
      <router-link to="/" class="brand" aria-label="返回首页">
        <span class="brand-mark" aria-hidden="true">
          <img :src="shiLogo" alt="" />
        </span>
        <span class="brand-name">
          <strong>{{ profile.name }}</strong>
          <small>LIHUA SHI · COCOS PLAYABLE</small>
        </span>
      </router-link>

      <nav class="nav-pill" aria-label="主要导航">
        <router-link
          v-for="item in navItems"
          :key="item.label"
          :to="navHref(item)"
          :class="{ active: isNavActive(item) }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="topbar-right">
        <a class="contact-link" :href="`mailto:${profile.email}`">
          <span class="status-dot" aria-hidden="true"></span>
          <span>求职中 · 可联系 ↗</span>
        </a>
        <button
          class="nav-toggle"
          :class="{ open: menuOpen }"
          type="button"
          :aria-expanded="menuOpen"
          aria-label="打开菜单"
          @click="toggleMenu"
        >
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <transition name="mobile-nav">
    <div v-if="menuOpen" class="mobile-nav-backdrop" @click.self="closeMenu">
      <nav class="mobile-nav" aria-label="移动端导航">
        <div class="mobile-nav-head">
          <b>{{ profile.name }}</b>
          <button class="mobile-nav-close" type="button" aria-label="关闭菜单" @click="closeMenu">×</button>
        </div>
        <router-link
          v-for="item in navItems"
          :key="item.label"
          :to="navHref(item)"
          :class="{ active: isNavActive(item) }"
          @click="closeMenu"
        >
          <span>{{ item.label }}</span>
          <span class="arrow">→</span>
        </router-link>
        <div class="mobile-nav-contact">
          <a :href="`mailto:${profile.email}`">求职中 · 可联系 ↗</a>
        </div>
      </nav>
    </div>
  </transition>
</template>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  height: 70px;
  background: rgba(246, 249, 250, 0.84);
  backdrop-filter: saturate(180%) blur(16px);
  -webkit-backdrop-filter: saturate(180%) blur(16px);
  border-bottom: 1px solid var(--line);
}

.topbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  flex: none;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  overflow: hidden;
  border: 1px solid var(--primary-border);
  border-radius: 11px;
  background: #effaf8;
  box-shadow: 0 2px 8px -4px rgba(13, 138, 114, 0.25);
}

.brand-mark img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.1);
}

.brand-name {
  display: grid;
  gap: 2px;
  line-height: 1;
}

.brand-name strong {
  color: var(--ink);
  font-size: 17px;
  font-weight: 900;
  letter-spacing: -0.02em;
}

.brand-name small {
  color: var(--muted);
  font: 500 9.5px/1.2 var(--font-mono);
  letter-spacing: 0.12em;
}

.nav-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: var(--shadow-xs);
}

.nav-pill a {
  padding: 7px 16px;
  border-radius: 999px;
  color: var(--ink-2);
  font-size: 13.5px;
  font-weight: 600;
  transition: color 0.2s, background-color 0.2s, box-shadow 0.2s;
}

.nav-pill a:hover {
  color: var(--primary);
}

.nav-pill a.active {
  background: var(--ink);
  color: #fff;
  box-shadow: 0 4px 12px -6px rgba(13, 29, 38, 0.5);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 15px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink);
  font: 500 12px var(--font-mono);
  letter-spacing: 0.03em;
  white-space: nowrap;
  box-shadow: var(--shadow-xs);
  transition: border-color 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s;
}

.contact-link:hover {
  border-color: var(--primary);
  color: var(--primary);
  transform: translateY(-1px);
  box-shadow: 0 8px 18px -12px rgba(13, 138, 114, 0.4);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
}

.nav-toggle {
  display: none;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  place-items: center;
  transition: border-color 0.2s;
}

.nav-toggle:hover {
  border-color: var(--primary);
}

.nav-toggle span {
  position: relative;
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--ink);
  transition: background 0.2s;
}

.nav-toggle span::before,
.nav-toggle span::after {
  content: '';
  position: absolute;
  left: 0;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--ink);
  transition: transform 0.25s;
}

.nav-toggle span::before { top: -6px; }
.nav-toggle span::after { top: 6px; }
.nav-toggle.open span { background: transparent; }
.nav-toggle.open span::before { transform: translateY(6px) rotate(45deg); }
.nav-toggle.open span::after { transform: translateY(-6px) rotate(-45deg); }

/* 移动端抽屉 */
.mobile-nav-backdrop {
  position: fixed;
  inset: 0;
  z-index: 45;
  background: rgba(13, 29, 38, 0.42);
  backdrop-filter: blur(4px);
}

.mobile-nav {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  width: min(320px, 86vw);
  padding: 24px;
  background: var(--surface);
  border-left: 1px solid var(--line);
  box-shadow: -20px 0 60px -30px rgba(13, 29, 38, 0.3);
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
}

.mobile-nav-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-2);
}

.mobile-nav-head b {
  font-size: 16px;
  font-weight: 800;
}

.mobile-nav-close {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  color: var(--ink-2);
  font-size: 18px;
  line-height: 1;
}

.mobile-nav a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 16px;
  border-radius: var(--radius-sm);
  color: var(--ink-2);
  font-size: 15px;
  font-weight: 600;
  transition: background 0.2s, color 0.2s;
}

.mobile-nav a:hover {
  background: var(--surface-soft);
  color: var(--ink);
}

.mobile-nav a.active {
  background: var(--primary-soft);
  color: var(--primary-hover);
}

.mobile-nav a .arrow {
  color: var(--muted);
  font-size: 13px;
}

.mobile-nav-contact {
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--line-2);
}

.mobile-nav-contact a {
  justify-content: center;
  background: var(--ink);
  color: #fff;
}

.mobile-nav-contact a:hover {
  background: var(--primary);
  color: #fff;
}

.mobile-nav-enter-active,
.mobile-nav-leave-active { transition: opacity 0.25s ease; }
.mobile-nav-enter-active .mobile-nav,
.mobile-nav-leave-active .mobile-nav { transition: transform 0.28s cubic-bezier(0.32, 0.72, 0.35, 1); }
.mobile-nav-enter-from,
.mobile-nav-leave-to { opacity: 0; }
.mobile-nav-enter-from .mobile-nav,
.mobile-nav-leave-to .mobile-nav { transform: translateX(100%); }

@media (max-width: 960px) {
  .nav-pill,
  .contact-link {
    display: none;
  }
  .nav-toggle {
    display: grid;
  }
}

@media (max-width: 640px) {
  .topbar {
    height: 60px;
  }
  .brand-name strong {
    font-size: 16px;
  }
  .brand-name small {
    display: none;
  }
}
</style>
