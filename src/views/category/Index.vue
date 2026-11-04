<script setup>
import { ref, computed, watch } from 'vue'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { imgUrl } from '@/utils/index'
import CategoryList from './CategoryList.vue'
import Detail from './ProductPreviewModal.vue'


const current = ref(categories[0].id)

const list = computed(() =>
  products.filter((p) => p.category === current.value)
)

const currentName = computed(
  () => categories.find((c) => c.id === current.value)?.name ?? ''
)

const displayList = ref([])

watch(
  list,
  (newList) => {
    displayList.value = []
    const arr = [...newList]
    setTimeout(() => {
      displayList.value = arr
    }, 300)
  },
  { immediate: true }
)

const showModal = ref(false)
const currentProduct = ref(null)

const open = (p) => {
  currentProduct.value = p
  showModal.value = true
}
</script>

<template>
  <div class="min-h-full w-full bg-paper">
    <div class="max-w-[1024px] mx-auto px-6">

      <!-- ===== 页头（居中，Apple 风） ===== -->
      <div class="pt-16 lg:pt-24 pb-10 text-center">
        <p v-reveal class="label mb-4">Product Catalogue</p>
        <h1 v-reveal="{ delay: 80 }" class="display text-[clamp(2.4rem,5.5vw,4.2rem)]">
          {{ currentName }}
        </h1>
        <p v-reveal="{ delay: 140 }" class="text-muted mt-4 text-[15px]">
          {{ list.length }} item{{ list.length === 1 ? '' : 's' }} available
        </p>
      </div>

      <!-- ===== 手机端：横向分类 chips ===== -->
      <div class="md:hidden sticky top-14 z-20 bg-white/80 backdrop-blur-xl hairline-t hairline-b -mx-6 px-6">
        <CategoryList
          v-model="current"
          :categories="categories"
          horizontal
        />
      </div>

      <!-- ===== 主体：侧栏 + 产品区 ===== -->
      <div class="flex pb-24">

        <!-- 左侧分类（PC）：pill 列表 -->
        <aside class="hidden md:block w-56 shrink-0 pr-10">
          <div class="sticky top-24">
            <div class="label mb-4">Vehicle Brand</div>
            <div class="flex flex-col items-start gap-1.5">
              <button
                v-for="c in categories"
                :key="c.id"
                @click="current = c.id"
                class="px-4 py-1.5 rounded-full text-[13px] font-medium text-left
                       transition-colors duration-200"
                :class="current === c.id
                  ? 'bg-accent text-white'
                  : 'text-ink/70 hover:bg-paper-soft hover:text-ink'"
              >
                {{ c.name }}
              </button>
            </div>
          </div>
        </aside>

        <!-- 产品区 -->
        <div class="flex-1 min-w-0 pt-2">

          <!-- 空状态 -->
          <div
            v-if="list.length === 0 && current !== 'other'"
            class="flex items-center justify-center min-h-[360px] w-full
                   rounded-[28px] bg-paper-soft text-muted"
          >
            <div class="text-center">
              <p class="font-semibold text-[15px]">No products in this category</p>
              <p class="text-[13px] mt-2">Please select another brand</p>
            </div>
          </div>

          <!-- Other：目录 PDF 入口 -->
          <div
            v-if="current === 'other'"
            class="flex justify-center py-24"
          >
            <a
              :href="imgUrl('cy2024.pdf')"
              target="_blank"
              class="group inline-flex items-center gap-3
                     rounded-full bg-accent text-white
                     px-8 py-4 text-[15px] font-medium
                     hover:bg-accent-hover transition-colors duration-300
                     shadow-[0_10px_30px_rgba(0,113,227,0.3)]"
            >
              View Full Catalogue (PDF)
              <span class="transition-transform duration-300 group-hover:translate-x-1">›</span>
            </a>
          </div>

          <!-- 产品网格 -->
          <TransitionGroup
            v-else
            name="fade-move"
            tag="div"
            class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 items-start content-start auto-rows-min min-w-0"
          >
            <template v-for="p in displayList" :key="p.id">
              <!-- 正常产品卡 -->
              <div
                v-if="!p.__placeholder"
                @click="open(p)"
                class="group bg-white rounded-[24px] p-4 cursor-pointer
                       shadow-[0_2px_12px_rgba(0,0,0,0.04)]
                       transition-all duration-500
                       hover:shadow-[0_20px_40px_rgba(0,0,0,0.10)]
                       hover:scale-[1.03] hover:-translate-y-1"
              >
                <LazyImage
                  :src="imgUrl(p.cover)"
                  :alt="p.name"
                  class="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.04]"
                />

                <div class="px-1.5 pt-4 pb-1.5 flex items-center justify-between gap-2">
                  <div class="min-w-0">
                    <h3 class="font-semibold text-[14px] tracking-tight truncate transition-colors group-hover:text-accent">
                      {{ p.name }}
                    </h3>
                    <p class="text-[12px] text-muted mt-0.5">{{ p.type }}</p>
                  </div>
                  <span
                    class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-paper-soft text-muted shrink-0"
                    v-show="p.LED !== false"
                  >
                    LED
                  </span>
                </div>
              </div>

              <!-- 占位 -->
              <div v-else class="invisible pointer-events-none" />
            </template>
          </TransitionGroup>
        </div>
      </div>
    </div>

    <Detail v-model="showModal">
      <template #title>
        {{ currentProduct?.name }}
      </template>

      <div class="p-6 md:p-10 space-y-8">
        <img
          :src="imgUrl(currentProduct?.images[0])"
          class="block mx-auto w-full h-auto object-contain rounded-[20px] border border-line-soft"
          v-if="currentProduct?.images[0]"
        />
        <img
          :src="imgUrl(currentProduct.cover)"
          class="w-full max-h-[62vh] object-contain rounded-[20px] border border-line-soft bg-paper-soft"
          v-else
        />

        <div class="flex items-center justify-between flex-wrap gap-4 border-t border-line-soft pt-6">
          <p class="text-[13px] text-muted">
            Heavy-duty headlamp · aftermarket upgrade
          </p>
          <a
            href="https://wa.me/8618625286812"
            target="_blank"
            class="btn btn-accent !px-5 !py-2 !text-[13px]"
          >
            Ask Price
          </a>
        </div>
      </div>
    </Detail>

  </div>
</template>

<style scoped>
/* 切换动画 */
.fade-move-enter-active,
.fade-move-leave-active {
  transition: all 300ms ease;
}

.fade-move-enter-from {
  opacity: 0;
  transform: translateY(6px) scale(0.98);
}

.fade-move-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}

.fade-move-move {
  transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}

@media (max-width: 767px) {
  ::-webkit-scrollbar {
    display: none;
  }
}
</style>
