<script setup>
import { ref, watch, defineComponent, h, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const mobileMenuOpen = ref(false)
const route = useRoute()

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

// 路由变化自动收起
watch(
  () => route.fullPath,
  () => (mobileMenuOpen.value = false)
)

// 锁 body 滚动
watch(mobileMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

// ========== 计算 header 高度（用于 panel top） ==========
const headerRef = ref(null)
const headerTop = ref(0)

const updateHeaderTop = () => {
  if (!headerRef.value) return
  headerTop.value = Math.round(headerRef.value.getBoundingClientRect().height)
}

onMounted(() => {
  nextTick(updateHeaderTop)
  window.addEventListener('resize', updateHeaderTop)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', updateHeaderTop)
})

/* 桌面导航 — Apple 风：13px 灰字，hover 变黑 */
const NavLink = defineComponent({
  props: {
    to: String,
    label: String,
  },
  setup(props) {
    return () =>
      h(
        RouterLink,
        {
          to: props.to,
          class:
            'text-[13px] font-normal text-ink/80 hover:text-ink transition-colors duration-200',
          activeClass: 'text-accent',
        },
        { default: () => [props.label] }
      )
  },
})

/* 移动端导航 — 全屏白底大字 */
const MobileLink = defineComponent({
  props: {
    to: String,
    label: String,
  },
  setup(props) {
    return () =>
      h(
        RouterLink,
        {
          to: props.to,
          class:
            'flex items-center justify-between px-8 py-5 border-b border-line-soft text-[22px] font-semibold tracking-tight text-ink hover:text-accent transition-colors',
          activeClass: 'text-accent',
        },
        {
          default: () => [
            props.label,
            h('span', { class: 'text-muted text-2xl font-normal' }, '›'),
          ],
        }
      )
  },
})

const isOnlyCategory = location.href.indexOf('cn.') > -1
</script>

<template>
  <header ref="headerRef" class="bg-white/70 backdrop-blur-xl backdrop-saturate-150 border-b border-line-soft sticky top-0 z-50">
    <div class="max-w-[1024px] mx-auto px-6 h-14 grid grid-cols-[1fr_auto_1fr] items-center">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center justify-self-start">
        <img src="@/assets/cysp1.png" class="h-13" alt="SenLang Auto Lighting" />
      </RouterLink>

      <!-- Desktop nav 居中 -->
      <nav class="hidden md:flex items-center gap-9" v-show="!isOnlyCategory">
        <NavLink to="/" label="Home" />
        <NavLink to="/category" label="Products" />
        <NavLink to="/about" label="About" />
        <NavLink to="/contact" label="Contact" />
      </nav>

      <!-- Desktop CTA -->
      <div class="justify-self-end hidden md:block" v-show="!isOnlyCategory">
        <a href="#/contact" class="btn btn-accent !px-4 !py-1.5 !text-[13px]">
          Get a Quote
        </a>
      </div>

      <!-- Mobile Toggle -->
      <button
        @click="mobileMenuOpen = !mobileMenuOpen"
        class="md:hidden justify-self-end p-2 -mr-2 text-ink"
        aria-label="Toggle menu"
        v-show="!isOnlyCategory"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            v-if="!mobileMenuOpen"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M4 8h16M4 16h16"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Mobile full-screen menu -->
    <teleport to="body">
      <transition name="menu-fade">
        <div
          v-if="mobileMenuOpen"
          class="fixed inset-0 z-40 md:hidden bg-white"
          aria-hidden="true"
        >
          <div
            class="absolute inset-0"
            @click="closeMobileMenu"
          />

          <nav
            class="relative"
            :style="{ paddingTop: headerTop + 24 + 'px' }"
            @click.stop
          >
            <div class="px-8 pb-4">
              <span class="label">Menu</span>
            </div>
            <MobileLink to="/" label="Home" @click="closeMobileMenu" />
            <MobileLink to="/category" label="Products" @click="closeMobileMenu" />
            <MobileLink to="/about" label="About" @click="closeMobileMenu" />
            <MobileLink to="/contact" label="Contact" @click="closeMobileMenu" />

            <div class="px-8 pt-10">
              <a href="#/contact" class="btn btn-accent w-full" @click="closeMobileMenu">
                Get a Quote
              </a>
            </div>
          </nav>
        </div>
      </transition>
    </teleport>
  </header>
</template>

<style scoped>
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 200ms ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}
</style>
