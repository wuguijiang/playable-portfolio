<script setup>
import { onBeforeUnmount, onMounted, watch } from 'vue'
import { useClipboard } from '../../composables/useClipboard.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  email: { type: String, required: true },
})

const emit = defineEmits(['close'])
const { copied, copy, reset } = useClipboard()

function handleClose() {
  reset()
  emit('close')
}

function handleCopy() {
  copy(props.email)
}

function onKeydown(e) {
  if (e.key === 'Escape' && props.open) handleClose()
}

watch(
  () => props.open,
  (isOpen) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (!isOpen) reset()
  },
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <transition name="mail-modal">
    <div v-if="open" class="mail-modal-backdrop" @click.self="handleClose" role="presentation">
      <div class="mail-modal" role="dialog" aria-modal="true" aria-labelledby="mail-modal-title">
        <button class="mail-modal-close" type="button" @click="handleClose" aria-label="关闭">×</button>
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span> CONTACT</p>
        <h3 id="mail-modal-title">直接发邮件给我</h3>
        <p class="mail-modal-hint">点下面的按钮复制邮箱，然后粘到你的邮件客户端。</p>
        <div class="mail-modal-email">
          <span class="mail-modal-email-text">{{ email }}</span>
        </div>
        <div class="mail-modal-actions">
          <button class="btn btn-primary" type="button" @click="handleCopy">
            {{ copied ? '已复制 ✓' : '复制邮箱' }}
          </button>
          <button class="btn btn-ghost" type="button" @click="handleClose">关闭</button>
        </div>
      </div>
    </div>
  </transition>

  <transition name="toast">
    <div v-if="copied" class="copy-toast" role="status" aria-live="polite">
      <span class="copy-toast-icon" aria-hidden="true">✓</span>
      <span>复制成功</span>
    </div>
  </transition>
</template>

<style scoped>
.mail-modal-backdrop {
  position: fixed;
  z-index: 60;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(13, 29, 38, 0.56);
  backdrop-filter: blur(6px);
}

.mail-modal {
  position: relative;
  width: min(440px, 100%);
  padding: 36px 32px 28px;
  border: 1px solid var(--line);
  border-radius: 22px;
  background: var(--surface);
  box-shadow: var(--shadow-float);
  text-align: left;
}

.mail-modal .eyebrow {
  margin-bottom: 12px;
}

.mail-modal h3 {
  font-size: 22px;
  font-weight: 900;
  letter-spacing: -0.03em;
}

.mail-modal-hint {
  margin-top: 10px;
  color: var(--muted);
  font-size: 13.5px;
  line-height: 1.7;
}

.mail-modal-email {
  margin-top: 22px;
  padding: 16px 18px;
  border: 1px solid var(--primary-border);
  border-radius: var(--radius-sm);
  background: var(--surface-tint);
}

.mail-modal-email-text {
  font: 700 16px/1.2 var(--font-mono);
  letter-spacing: 0.01em;
  color: var(--ink);
  word-break: break-all;
}

.mail-modal-actions {
  display: flex;
  gap: 10px;
  margin-top: 22px;
}

.mail-modal-actions .btn {
  flex: 1;
  justify-content: center;
}

.mail-modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--surface);
  font-size: 20px;
  line-height: 1;
  color: var(--ink-2);
  transition: all 0.2s;
}

.mail-modal-close:hover {
  border-color: var(--ink);
  color: var(--ink);
}

.mail-modal-enter-active,
.mail-modal-leave-active { transition: opacity 0.22s ease; }
.mail-modal-enter-active .mail-modal,
.mail-modal-leave-active .mail-modal { transition: transform 0.22s var(--ease-out), opacity 0.22s ease; }
.mail-modal-enter-from,
.mail-modal-leave-to { opacity: 0; }
.mail-modal-enter-from .mail-modal,
.mail-modal-leave-to .mail-modal { transform: translateY(10px) scale(0.98); opacity: 0; }

.copy-toast {
  position: fixed;
  z-index: 70;
  left: 50%;
  bottom: 40px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  box-shadow: 0 12px 28px -8px rgba(13, 29, 38, 0.35);
}

.copy-toast-icon {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font-size: 12px;
  font-weight: 900;
}

.toast-enter-active,
.toast-leave-active { transition: opacity 0.22s ease, transform 0.22s ease; }
.toast-enter-from,
.toast-leave-to { opacity: 0; transform: translate(-50%, 12px); }
</style>
