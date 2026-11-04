<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen bg-paper text-ink">
    <Header class="flex-shrink-0" />
    <div class="flex flex-1 flex-col">
      <router-view class="min-h-full w-full" />
    </div>
    <Footer class="flex-shrink-0" />
  </div>
</template>

<style scoped></style>
