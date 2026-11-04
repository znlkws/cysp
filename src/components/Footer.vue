<script setup>
const year = new Date().getFullYear()

const productLinks = [
  'Volvo', 'Scania', 'Mercedes-Benz', 'MAN', 'Isuzu / Hino',
]

const moreLinks = [
  { label: 'About Us', to: '#/about' },
  { label: 'Contact', to: '#/contact' },
  { label: 'Full Catalogue', to: '#/category' },
]
</script>

<template>
  <!-- Apple 风浅灰脚注 -->
  <footer class="bg-paper-soft text-muted">
    <div class="max-w-[1024px] mx-auto px-6">

      <!-- 顶部说明 -->
      <div class="py-6 border-b border-line-soft">
        <p class="text-xs leading-relaxed max-w-3xl">
          Danyang SenLang Auto Lighting Co., Ltd. manufactures high-performance
          LED projector headlamps for European and Japanese heavy-duty trucks.
          OEM / ODM welcome. Product availability and fitment may vary by
          vehicle model and market.
        </p>
      </div>

      <!-- 链接列 -->
      <div class="grid grid-cols-2 md:grid-cols-3 gap-8 py-8 border-b border-line-soft">
        <div>
          <div class="text-xs font-semibold text-ink mb-3">Products</div>
          <ul class="space-y-2 text-xs">
            <li v-for="l in productLinks" :key="l">
              <a href="#/category" class="hover:text-ink hover:underline transition-colors">{{ l }}</a>
            </li>
          </ul>
        </div>

        <div>
          <div class="text-xs font-semibold text-ink mb-3">Company</div>
          <ul class="space-y-2 text-xs">
            <li v-for="l in moreLinks" :key="l.label">
              <a :href="l.to" class="hover:text-ink hover:underline transition-colors">{{ l.label }}</a>
            </li>
          </ul>
        </div>

        <div>
          <div class="text-xs font-semibold text-ink mb-3">Contact</div>
          <ul class="space-y-2 text-xs leading-relaxed">
            <li>No. 10 Fengshou Road, Jiepai Town,<br />Danyang City, Jiangsu Province, China</li>
            <li><a href="tel:+8615306107111" class="hover:text-ink hover:underline">+86-153-0610-7111</a></li>
            <li><a href="mailto:lili@dysenlang.com" class="hover:text-ink hover:underline">lili@dysenlang.com</a></li>
          </ul>
        </div>
      </div>

      <!-- 底部 -->
      <div class="py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-xs">© {{ year }} Danyang SenLang Auto Lighting Co., Ltd.</p>
        <div class="flex items-center gap-4 text-xs">
          <a href="https://wa.me/8618625286812" target="_blank" class="hover:text-ink hover:underline">WhatsApp</a>
          <span class="w-px h-3 bg-line"></span>
          <a href="https://www.facebook.com/profile.php?id=61576500899489" target="_blank" class="hover:text-ink hover:underline">Facebook</a>
        </div>
      </div>

    </div>
  </footer>
</template>
