<script setup>
import { onBeforeUnmount, onMounted, watch } from 'vue'

const props = defineProps({
  image: { type: Object, default: null },
})

const emit = defineEmits(['close'])

function onKeydown(e) {
  if (e.key === 'Escape' && props.image) emit('close')
}

watch(
  () => props.image,
  (val) => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = val ? 'hidden' : ''
    }
  },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <transition name="lightbox">
      <div
        v-if="image"
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="图片放大预览"
        @click.self="$emit('close')"
      >
        <button class="lightbox-close" type="button" aria-label="关闭预览" @click="$emit('close')">
          ×
        </button>
        <figure class="lightbox-figure">
          <img :src="image.src" :alt="image.caption || '放大预览图'" />
          <figcaption v-if="image.caption">{{ image.caption }}</figcaption>
        </figure>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 210;
  display: grid;
  place-items: center;
  padding: 28px;
  background: rgba(10, 18, 25, 0.88);
  cursor: zoom-out;
}

.lightbox-close {
  position: fixed;
  top: 20px;
  right: 24px;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  background: rgba(15, 28, 36, 0.78);
  color: #fff;
  font-size: 22px;
  line-height: 1;
  transition: background 0.2s, border-color 0.2s;
}

.lightbox-close:hover {
  background: var(--primary);
  border-color: var(--primary-mint);
}

.lightbox-figure {
  margin: 0;
  max-width: min(1160px, 94vw);
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: default;
}

.lightbox-figure img {
  max-width: 100%;
  max-height: calc(88vh - 54px);
  border-radius: var(--radius-md);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  background: #fff;
}

.lightbox-figure figcaption {
  margin-top: 14px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 13px;
  text-align: center;
  line-height: 1.6;
}

.lightbox-enter-active,
.lightbox-leave-active { transition: opacity 0.2s ease; }
.lightbox-enter-from,
.lightbox-leave-to { opacity: 0; }
</style>
