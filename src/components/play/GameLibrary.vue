<script setup>
import { computed, ref } from 'vue'
import { topCropWorkIds } from '../../data/profile.js'

const props = defineProps({
  works: { type: Array, required: true },
  gameGroups: { type: Array, required: true },
  activeId: { type: String, required: true },
})

defineEmits(['select'])

const activeGroup = ref('全部')

const filteredGames = computed(() =>
  activeGroup.value === '全部'
    ? props.works
    : props.works.filter((g) => g.group === activeGroup.value),
)

function groupCount(group) {
  return group === '全部'
    ? props.works.length
    : props.works.filter((g) => g.group === group).length
}
</script>

<template>
  <section class="more-games shell">
    <header class="more-games-head">
      <div>
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> GAME LIBRARY</p>
        <h2>全部游戏</h2>
        <p class="section-note">
          点击切换当前游戏，共 <strong>{{ works.length }}</strong> 个可直接上手：
          小游戏 <strong>{{ groupCount('小游戏') }}</strong> 个 · 试玩 <strong>{{ groupCount('试玩') }}</strong> 个。
        </p>
      </div>
      <router-link to="/tools" class="btn-outline-dark">
        <span>查看我的工具</span>
        <span aria-hidden="true">→</span>
      </router-link>
    </header>

    <div class="filters more-games-filter" role="group" aria-label="游戏分组">
      <button
        v-for="group in gameGroups"
        :key="group"
        type="button"
        :class="{ active: activeGroup === group }"
        @click="activeGroup = group"
      >
        <span>{{ group }}</span>
        <span class="filter-count">{{ groupCount(group) }}</span>
      </button>
    </div>

    <div class="more-games-grid">
      <button
        v-for="game in filteredGames"
        :key="game.id"
        type="button"
        class="more-game-card"
        :class="{ active: game.id === activeId }"
        :style="{ '--card-primary': game.colors[0], '--card-secondary': game.colors[1] }"
        @click="$emit('select', game)"
      >
        <div class="more-game-art">
          <img
            :src="game.cover"
            :alt="`${game.subtitle}游戏封面`"
            :class="{ 'is-top-crop': topCropWorkIds.has(game.id) }"
            loading="lazy"
            decoding="async"
          />
          <span class="more-game-badge" :class="game.group === '试玩' ? 'playable' : 'mini'">
            {{ game.group }}
          </span>
          <span v-if="game.id === activeId" class="more-game-now">
            <i aria-hidden="true"></i> 正在玩
          </span>
        </div>

        <div class="more-game-info">
          <h3>{{ game.title }}</h3>
          <p>{{ game.subtitle }}</p>
          <span class="more-game-meta">{{ game.type }} · {{ game.dimension }} 游戏</span>
        </div>
      </button>
    </div>
  </section>
</template>

<style scoped>
.more-games {
  padding: 24px 0 84px;
}

.more-games-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.more-games-head h2 {
  font-size: clamp(26px, 2.8vw, 36px);
  font-weight: 900;
  letter-spacing: -0.035em;
  color: var(--ink);
}

.more-games-filter {
  margin: 0 0 24px;
}

.more-games-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.more-game-card {
  text-align: left;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
  box-shadow: var(--shadow-xs);
  transition: transform 0.24s var(--ease-out), border-color 0.24s ease, box-shadow 0.24s ease;
  color: inherit;
}

.more-game-card:hover {
  transform: translateY(-4px);
  border-color: var(--primary);
  box-shadow: var(--shadow-hover);
}

.more-game-card.active {
  border-color: var(--primary);
  box-shadow: 0 0 0 2px var(--primary-soft), var(--shadow-card);
}

.more-game-art {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background: linear-gradient(145deg, var(--card-secondary), var(--card-primary));
  overflow: hidden;
}

.more-game-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s var(--ease-out);
}

.more-game-art img.is-top-crop {
  object-position: center 3%;
}

.more-game-card:hover .more-game-art img {
  transform: scale(1.05);
}

.more-game-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 9px;
  border-radius: 999px;
  font: 700 10px var(--font-mono);
  letter-spacing: 0.04em;
  backdrop-filter: blur(6px);
}

.more-game-badge.playable {
  background: rgba(13, 138, 114, 0.92);
  color: #fff;
}

.more-game-badge.mini {
  background: rgba(13, 29, 38, 0.84);
  color: #fff;
}

.more-game-now {
  position: absolute;
  bottom: 10px;
  left: 10px;
  right: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 5px 0;
  border-radius: 999px;
  background: var(--primary);
  color: #fff;
  font: 700 11px var(--font-mono);
  letter-spacing: 0.04em;
  box-shadow: 0 6px 16px -4px rgba(13, 138, 114, 0.5);
}

.more-game-now i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #a7f3d0;
}

.more-game-info {
  padding: 14px 16px 16px;
}

.more-game-info h3 {
  font-family: var(--font-display);
  font-size: 15.5px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.more-game-info p {
  margin-top: 3px;
  color: var(--ink-2);
  font-size: 13px;
  font-weight: 500;
}

.more-game-meta {
  display: block;
  margin-top: 8px;
  color: var(--muted);
  font: 500 11px var(--font-mono);
}

@media (max-width: 960px) {
  .more-games-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 640px) {
  .more-games-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .more-game-info {
    padding: 12px;
  }
}
</style>
