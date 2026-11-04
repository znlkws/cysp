<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  modelValue: Boolean,
})

const emit = defineEmits(['update:modelValue'])

const close = () => {
  emit('update:modelValue', false)
}

/* =====================
   锁 body 滚动
===================== */
const lockScroll = () => {
  document.body.style.overflow = 'hidden'
}
const unlockScroll = () => {
  document.body.style.overflow = ''
}

watch(
  () => props.modelValue,
  (v) => {
    v ? lockScroll() : unlockScroll()
  }
)

/* =====================
   ESC 关闭
===================== */
const onKeydown = (e) => {
  if (e.key === 'Escape') close()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  unlockScroll()
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <transition name="modal-fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      >
        <!-- 遮罩 -->
        <div
          class="absolute inset-0 bg-ink/40 backdrop-blur-md"
          @click="close"
        />

        <!-- Modal -->
        <div
          class="relative z-10
                 w-[92vw] max-w-4xl
                 max-h-[90vh]
                 bg-white text-ink
                 rounded-[24px]
                 shadow-[0_30px_80px_rgba(0,0,0,0.25)]
                 overflow-hidden
                 flex flex-col"
        >
          <!-- Header -->
          <div
            class="flex items-center justify-between
                   px-6 py-4
                   border-b border-line-soft"
          >
            <slot name="title">
              <h3 class="text-[15px] font-semibold tracking-tight">
                Product Preview
              </h3>
            </slot>

            <button
              @click="close"
              class="text-muted hover:text-accent transition-colors text-lg leading-none"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <!-- Content -->
          <div class="flex-1 overflow-y-auto">
            <slot />
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
