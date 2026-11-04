<script setup>
defineProps({
  categories: Array,
  modelValue: String,
  vertical: Boolean,
  horizontal: Boolean,
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div
    :class="[
      horizontal
        ? 'flex gap-2 overflow-x-auto px-0 py-3'
        : 'space-y-1',
    ]"
  >
    <button
      v-for="c in categories"
      :key="c.id"
      @click="$emit('update:modelValue', c.id)"
      :class="[
        'px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-200',
        modelValue === c.id
          ? 'bg-accent text-white'
          : 'text-ink/70 hover:bg-paper-soft hover:text-ink',
      ]"
    >
      {{ c.name }}
    </button>
  </div>
</template>

<style scoped>
/* 隐藏横向滚动条（保留滑动能力） */
::-webkit-scrollbar {
  display: none;
}
</style>
