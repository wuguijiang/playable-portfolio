<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { showcaseTools } from '../data/tools/index.js'
import ToolHero from '../components/tools/ToolHero.vue'
import ToolSubnav from '../components/tools/ToolSubnav.vue'
import McpDetail from '../components/tools/McpDetail.vue'
import AssistantDetail from '../components/tools/AssistantDetail.vue'
import ZhilingqiuDetail from '../components/tools/ZhilingqiuDetail.vue'
import GenericToolDetail from '../components/tools/GenericToolDetail.vue'
import ImageLightbox from '../components/tools/ImageLightbox.vue'

const activeToolIndex = ref(0)
const activeTool = computed(() => showcaseTools[activeToolIndex.value])
const previewImage = ref(null)

let carouselTimer

function selectTool(index) {
  activeToolIndex.value = index
  stopCarousel()
}

function moveTool(direction) {
  activeToolIndex.value =
    (activeToolIndex.value + direction + showcaseTools.length) % showcaseTools.length
  stopCarousel()
}

function startCarousel() {
  carouselTimer = window.setInterval(() => {
    activeToolIndex.value = (activeToolIndex.value + 1) % showcaseTools.length
  }, 7000)
}

function stopCarousel() {
  if (carouselTimer) window.clearInterval(carouselTimer)
  carouselTimer = undefined
}

function preloadShowcaseImages() {
  showcaseTools.forEach((tool) => {
    const img = new Image()
    img.src = tool.image
  })
}

function scrollToDetails() {
  const target = document.getElementById('tool-details')
  if (!target) return
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - 70,
    behavior: 'smooth',
  })
}

function openPreview(payload) {
  stopCarousel()
  previewImage.value = payload
}

onMounted(() => {
  preloadShowcaseImages()
  startCarousel()
})

onBeforeUnmount(() => {
  stopCarousel()
})
</script>

<template>
  <main class="page tools-page">
    <ToolHero
      :tools="showcaseTools"
      :active-index="activeToolIndex"
      :active-tool="activeTool"
      @select="selectTool"
      @move="moveTool"
      @scroll-details="scrollToDetails"
      @preview-image="openPreview"
    />

    <ToolSubnav
      :tools="showcaseTools"
      :active-index="activeToolIndex"
      @select="selectTool"
    />

    <McpDetail
      v-if="activeTool.id === 'mcp'"
      :tool="activeTool"
      @preview-image="openPreview"
    />

    <AssistantDetail
      v-else-if="activeTool.id === 'desktop-assistant'"
      :tool="activeTool"
      @preview-image="openPreview"
    />

    <ZhilingqiuDetail
      v-else-if="activeTool.id === 'zhilingqiu'"
      :tool="activeTool"
      @preview-image="openPreview"
    />

    <GenericToolDetail
      v-else
      :tool="activeTool"
      @preview-image="openPreview"
    />

    <ImageLightbox
      :image="previewImage"
      @close="previewImage = null"
    />
  </main>
</template>
