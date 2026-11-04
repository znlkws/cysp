<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  src: String,
  alt: {
    type: String,
    default: '',
  },
  ratio: {
    type: String,
    default: '4/3',
  },
})

const el = ref(null)
const loaded = ref(false)
const error = ref(false)

let observer

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        load()
        observer.disconnect()
      }
    },
    { threshold: 0.1 }
  )
  observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer && observer.disconnect()
})

function load() {
  const img = new Image()
  img.src = props.src
  img.onload = () => (loaded.value = true)
  img.onerror = () => (error.value = true)
}
</script>

<template>
  <div
    ref="el"
    class="relative overflow-hidden bg-paper-soft rounded-[16px]"
    :style="{ aspectRatio: ratio }"
  >
    <!-- 骨架屏（纸色调） -->
    <div
      v-if="!loaded && !error"
      class="absolute inset-0 animate-pulse
             bg-gradient-to-br from-line-soft/40 via-line-soft to-line-soft/40"
    />

    <!-- 图片 -->
    <img
      v-if="loaded"
      :src="src"
      :alt="alt"
      class="absolute inset-0 w-full h-full object-contain
             transition-opacity duration-500"
    />

    <!-- 加载失败 -->
    <div
      v-if="error"
      class="absolute inset-0 flex flex-col items-center justify-center
             bg-paper-soft text-muted"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-9 h-9 mb-3 text-muted/60"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="1.5"
          d="M9.75 9.75l4.5 4.5M14.25 9.75l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>

      <span class="label">Image Coming Soon</span>
    </div>
  </div>
</template>
