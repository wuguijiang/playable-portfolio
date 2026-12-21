import { onBeforeUnmount, ref } from 'vue'

/**
 * 剪贴板复制组合式函数：支持标准 Clipboard API 与旧浏览器降级
 */
export function useClipboard(resetDelay = 2200) {
  const copied = ref(false)
  let timer = null

  function reset() {
    copied.value = false
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  async function copy(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
      } else {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      copied.value = true
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        copied.value = false
        timer = null
      }, resetDelay)
      return true
    } catch (e) {
      console.error('复制失败', e)
      return false
    }
  }

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer)
  })

  return { copied, copy, reset }
}
