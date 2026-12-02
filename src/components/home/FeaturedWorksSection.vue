<script setup>
import { computed } from 'vue'
import { featuredWorkIds, topCropWorkIds } from '../../data/profile.js'
import { works } from '../../data/works.js'

const featuredWorks = computed(() =>
  featuredWorkIds
    .map((id) => works.find((game) => game.id === id))
    .filter(Boolean),
)

function workHref(game) {
  const idx = works.findIndex((work) => work.id === game.id)
  return `/play?game=${idx >= 0 ? idx : 0}`
}

function engineBadge(game) {
  const eng = game.engine.startsWith('Three')
    ? 'THREE.JS'
    : game.engine.startsWith('HTML5')
      ? 'HTML5'
      : 'COCOS'
  return `${eng} · ${game.dimension}`
}
</script>

<template>
  <section id="works" class="works shell">
    <header class="section-head section-head-row">
      <div>
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> 01 / WORKS</p>
        <h2>Cocos 游戏与试玩精选</h2>
        <p class="section-note">从 {{ works.length }} 个可玩作品里挑了 4 个不同玩法，点开直接上手。</p>
      </div>
      <router-link to="/play" class="btn-outline-dark">
        <span>全部 {{ works.length }} 个作品</span>
        <span aria-hidden="true">→</span>
      </router-link>
    </header>

    <div class="game-grid">
      <router-link
        v-for="(game, idx) in featuredWorks"
        :key="game.id"
        :to="workHref(game)"
        class="game-card"
        :style="{ '--card-primary': game.colors[0], '--card-secondary': game.colors[1] }"
      >
        <div class="card-art">
          <img
            :src="game.cover"
            :alt="`${game.subtitle}游戏封面`"
            :class="{ 'is-top-crop': topCropWorkIds.has(game.id) }"
            loading="lazy"
            decoding="async"
          />
          <span class="art-tag">{{ engineBadge(game) }}</span>
          <span class="art-play-cue" aria-hidden="true">立即试玩 ↗</span>
        </div>
        <div class="card-info">
          <div>
            <p>{{ game.type }} · {{ game.label }}</p>
            <h3>{{ game.title }}</h3>
            <span>{{ game.subtitle }}</span>
          </div>
          <span class="card-id">{{ String(idx + 1).padStart(2, '0') }}</span>
        </div>
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.works {
  padding: var(--section) 0;
  border-top: 1px solid var(--line-2);
}

.game-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.game-card {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: transform 0.28s var(--ease-out), box-shadow 0.28s ease, border-color 0.28s ease;
}

.game-card:hover {
  transform: translateY(-5px);
  border-color: var(--primary);
  box-shadow: var(--shadow-hover);
}

.card-art {
  position: relative;
  width: 100%;
  aspect-ratio: 1.12;
  overflow: hidden;
  background: linear-gradient(145deg, var(--card-secondary), var(--card-primary));
}

.card-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-out);
}

.card-art img.is-top-crop {
  object-position: center 3%;
}

.game-card:hover .card-art img {
  transform: scale(1.06);
}

.art-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(6px);
  color: var(--ink);
  font: 700 10.5px var(--font-mono);
  letter-spacing: 0.04em;
  box-shadow: 0 2px 8px rgba(13, 29, 38, 0.12);
}

.art-play-cue {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(13, 29, 38, 0.86);
  color: #fff;
  font-size: 11.5px;
  font-weight: 700;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.24s ease, transform 0.24s var(--ease-out);
}

.game-card:hover .art-play-cue {
  opacity: 1;
  transform: translateY(0);
}

.card-info {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  padding: 18px 18px 20px;
}

.card-info p {
  color: var(--muted);
  font: 500 11px var(--font-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.card-info h3 {
  margin-top: 6px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.card-info span {
  display: block;
  margin-top: 4px;
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 500;
}

.card-id {
  font: 700 12.5px var(--font-mono);
  color: var(--primary);
  align-self: start;
}

@media (max-width: 960px) {
  .game-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .game-grid {
    gap: 14px;
  }
  .card-info {
    padding: 14px;
  }
  .card-info h3 {
    font-size: 15.5px;
  }
}
</style>
