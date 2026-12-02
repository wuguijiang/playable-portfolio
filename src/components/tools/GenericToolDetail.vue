<script setup>
defineProps({
  tool: { type: Object, required: true },
})

defineEmits(['preview-image'])
</script>

<template>
  <section class="generic-tool" :class="`generic-tool--${tool.theme}`">
    <div class="shell generic-tool-inner">
      <header class="generic-head">
        <p class="eyebrow">
          <span class="dot" aria-hidden="true"></span>
          {{ tool.index }} / {{ tool.eyebrow }}
        </p>
        <h2>{{ tool.navTitle }}</h2>
        <p class="generic-desc">{{ tool.description }}</p>
        <div class="generic-tags">
          <span v-for="tag in tool.tags" :key="tag">{{ tag }}</span>
        </div>
      </header>

      <figure
        class="generic-shot"
        @click="$emit('preview-image', { src: tool.image, caption: tool.caption })"
      >
        <img :src="tool.image" :alt="tool.alt" decoding="async" />
        <figcaption>{{ tool.caption }}</figcaption>
      </figure>

      <div class="generic-points">
        <article v-for="([title, detail], index) in tool.details" :key="title">
          <span class="point-no">0{{ index + 1 }}</span>
          <div>
            <h3>{{ title }}</h3>
            <p>{{ detail }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.generic-tool {
  padding: var(--section) 0;
  background: var(--bg);
}

.generic-tool-inner {
  display: grid;
  grid-template-columns: minmax(280px, 0.78fr) minmax(0, 1.22fr);
  gap: 36px 52px;
  align-items: start;
}

.generic-head h2 {
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  font-weight: 900;
  color: var(--ink);
}

.generic-desc {
  margin-top: 16px;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.9;
}

.generic-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.generic-tags span {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--primary-border);
  background: var(--surface-tint);
  color: var(--primary-hover);
  font: 500 11.5px var(--font-mono);
}

.generic-shot {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  cursor: zoom-in;
  transition: transform 0.25s var(--ease-out), box-shadow 0.25s ease;
}

.generic-shot:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-hover);
}

.generic-shot img {
  width: 100%;
  min-height: 320px;
  object-fit: contain;
  background: #f8fbfc;
}

.generic-shot figcaption {
  padding: 13px 18px;
  border-top: 1px solid var(--line-2);
  color: var(--muted);
  background: var(--surface);
  font-size: 13px;
}

.generic-points {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.generic-points article {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr);
  gap: 12px;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow-xs);
}

.point-no {
  color: var(--primary);
  font: 700 12px var(--font-mono);
  padding-top: 2px;
}

.generic-points h3 {
  font-size: 17px;
  font-weight: 800;
  color: var(--ink);
}

.generic-points p {
  margin-top: 8px;
  color: var(--ink-2);
  font-size: 13.8px;
  line-height: 1.8;
}

@media (max-width: 960px) {
  .generic-tool-inner {
    grid-template-columns: 1fr;
  }
  .generic-points {
    grid-template-columns: 1fr;
  }
}
</style>
