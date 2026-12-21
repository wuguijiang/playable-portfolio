<script setup>
defineProps({
  tools: { type: Array, required: true },
  activeIndex: { type: Number, required: true },
})

defineEmits(['select'])
</script>

<template>
  <nav id="tool-details" class="tool-subnav" aria-label="工具详情导航">
    <div class="shell tool-subnav-inner" role="tablist">
      <button
        v-for="(tool, index) in tools"
        :key="tool.id"
        type="button"
        role="tab"
        :aria-selected="activeIndex === index"
        :class="{ active: activeIndex === index }"
        @click="$emit('select', index)"
      >
        <span class="subnav-idx">{{ tool.index }}</span>
        <span class="subnav-text">
          <b>{{ tool.navTitle }}</b>
          <small>{{ tool.eyebrow }}</small>
        </span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.tool-subnav {
  position: sticky;
  top: 70px;
  z-index: 30;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
}

.tool-subnav-inner {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.tool-subnav button {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 10px;
  align-items: center;
  min-height: 76px;
  padding: 14px 16px;
  border: 0;
  border-right: 1px solid var(--line-2);
  color: var(--ink-2);
  background: transparent;
  text-align: left;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tool-subnav button:first-child {
  border-left: 1px solid var(--line-2);
}

.tool-subnav button:hover {
  background: var(--surface-tint);
  color: var(--primary-hover);
}

.tool-subnav button.active {
  color: var(--primary-hover);
  background: var(--primary-soft);
  box-shadow: inset 0 -3px 0 var(--primary);
}

.subnav-idx {
  color: var(--primary);
  font: 600 11px var(--font-mono);
  align-self: start;
  padding-top: 2px;
}

.subnav-text {
  display: grid;
  gap: 3px;
  min-width: 0;
}

.subnav-text b {
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.subnav-text small {
  color: var(--muted);
  font: 500 9.5px var(--font-mono);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 960px) {
  .tool-subnav {
    position: static;
  }
  .tool-subnav-inner {
    grid-template-columns: repeat(2, 1fr);
  }
  .tool-subnav button {
    border-bottom: 1px solid var(--line-2);
  }
  .tool-subnav button:nth-child(odd) {
    border-left: 1px solid var(--line-2);
  }
}

@media (max-width: 640px) {
  .tool-subnav-inner {
    grid-template-columns: 1fr;
  }
  .tool-subnav button,
  .tool-subnav button:first-child,
  .tool-subnav button:nth-child(odd) {
    min-height: 62px;
    border-left: 0;
    border-right: 0;
  }
}
</style>
