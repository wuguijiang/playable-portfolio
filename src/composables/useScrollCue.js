import { onMounted, onUnmounted, ref } from 'vue'

/**
 * 监听目标元素是否完整处于视口内，用于控制「回到试玩」浮动按钮的显隐与居中滚动
 */
export function useScrollCue(selector) {
  const visible = ref(false)
  let rafId = 0

  function update() {
    if (rafId) return
    rafId = requestAnimationFrame(() => {
      rafId = 0
      const el = document.querySelector(selector)
      if (!el) {
        visible.value = false
        return
      }
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      visible.value = !(rect.top >= -4 && rect.bottom <= vh + 4)
    })
  }

  function scrollToTarget() {
    const el = document.querySelector(selector)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const top = rect.top + window.scrollY
    const vh = window.innerHeight
    const target =
      rect.height > vh - 48
        ? top - 16
        : top - (vh - rect.height) / 2
    window.scrollTo({ top: Math.max(0, target), behavior: 'smooth' })
  }

  onMounted(() => {
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  })

  return { visible, scrollToTarget, update }
}
