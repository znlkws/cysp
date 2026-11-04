<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { imgUrl } from '@/utils/index'

const slides = [
  imgUrl('banner01.png'),
  imgUrl('banner02.png'),
  imgUrl('banner03.png'),
  imgUrl('banner05.png')
]

const autoplay = {
  delay: 4200,
  disableOnInteraction: false,
  pauseOnMouseEnter: true
}

const brands = [
  'VOLVO', 'SCANIA', 'MERCEDES-BENZ', 'MAN', 'ISUZU', 'HINO',
  'DAF', 'IVECO', 'RENAULT', 'KAMAZ', 'HOWO / SITRAK', 'SHACMAN', 'FAW'
]

const features = [
  {
    title: 'OEM-grade engineering.',
    desc: 'In-house tooling and assembly built to OEM standards — from lens optics to housing sealing.',
    link: 'How we build',
    to: '#/about',
    dark: false,
  },
  {
    title: 'Precise beam pattern.',
    desc: 'Projector optics with sharp cut-off and controlled glare, tuned for real road conditions.',
    link: 'See the difference',
    to: '#/category',
    dark: true,
  },
  {
    title: '24V and 12V ready.',
    desc: 'Designed for heavy-duty European 24V and Japanese 12V electrical architectures.',
    link: 'View fitments',
    to: '#/category',
    dark: false,
  },
  {
    title: 'Plug and play.',
    desc: 'Model-specific connectors and mounts. No vehicle modification, no wiring rework.',
    link: 'Find your lamp',
    to: '#/category',
    dark: false,
  },
]

const spotlight = [
  {
    no: '01',
    title: 'Sharp cut-off line.',
    desc: 'Projector lenses produce a defined beam edge — maximum road illumination without blinding oncoming traffic.',
  },
  {
    no: '02',
    title: 'Thermal stability.',
    desc: 'Die-cast aluminium housings and managed LED drivers keep light output consistent through long-haul nights.',
  },
  {
    no: '03',
    title: 'Sealed and tested.',
    desc: 'Every unit is beam-tested and inspected before shipment, so your customers never see a failed lamp.',
  },
]

const FEATUREDPRODUCTS = [
  { id: '01', name: 'VOLVO FH', type: 'Headlamp · European', cover: 'CY-VLO-10.png' },
  { id: '02', name: 'SCANIA G440', type: 'Headlamp · European', cover: 'CY-SCA-01.jpg' },
  { id: '03', name: 'BENZ MP6', type: 'Headlamp · European', cover: 'CY-BENZ-05.png' },
  { id: '04', name: 'ISUZU 700', type: 'Headlamp · Japanese', cover: 'home-featrue04_03.png' },
]
</script>

<template>
  <main class="w-full bg-paper text-ink">

    <!-- ================= HERO ================= -->
    <section class="relative overflow-hidden text-center">
      <!-- 背景光晕 -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2
                    w-[820px] h-[820px] rounded-full glow-pulse
                    bg-[radial-gradient(circle,rgba(245,99,0,0.14)_0%,rgba(0,113,227,0.08)_45%,transparent_70%)]" />
      </div>

      <div class="relative max-w-[1024px] mx-auto px-6 pt-24 md:pt-32">
        <p v-reveal class="label mb-5">
          SenLang Auto Lighting · Danyang, China
        </p>

        <h1 v-reveal="{ delay: 80 }" class="display text-[clamp(2.8rem,7vw,5.8rem)]">
          Precision light.<br />
          Built for <span class="text-gradient">heavy duty</span>.
        </h1>

        <p v-reveal="{ delay: 160 }" class="mt-7 text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
          LED projector headlamps for European and Japanese trucks.
          OEM-grade performance, plug &amp; play fitment, 24V / 12V ready.
        </p>

        <div v-reveal="{ delay: 240 }" class="mt-9 flex items-center justify-center gap-6 flex-wrap">
          <a href="#/category" class="btn btn-accent">View Products</a>
          <a href="#/contact" class="link-arrow">Contact us</a>
        </div>
      </div>

      <!-- 大产品图（轮播） -->
      <div v-reveal="{ delay: 300 }" class="relative max-w-[1100px] mx-auto px-6 mt-14 md:mt-16">
        <div class="relative w-full h-[320px] md:h-[520px] float-slow">
          <Swiper
            :modules="[Autoplay, EffectFade]"
            :slides-per-view="1"
            :loop="true"
            effect="fade"
            :fadeEffect="{ crossFade: true }"
            :autoplay="autoplay"
            :speed="900"
            class="w-full h-full"
          >
            <SwiperSlide v-for="(s, idx) in slides" :key="idx" class="w-full h-full">
              <img
                :src="s"
                alt="SenLang LED projector headlamp programme"
                class="w-full h-full object-contain object-center block
                       [filter:drop-shadow(0_40px_60px_rgba(0,0,0,0.18))]"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>

      <!-- 规格条 -->
      <div class="relative max-w-[1024px] mx-auto px-6 mt-16 pb-16">
        <div v-reveal class="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-line pt-10">
          <div>
            <p class="text-sm font-semibold">EU &amp; JP platforms</p>
            <p class="text-sm text-muted mt-1">Volvo, Scania, MAN, Benz, Isuzu, Hino and more.</p>
          </div>
          <div>
            <p class="text-sm font-semibold">24V / 12V systems</p>
            <p class="text-sm text-muted mt-1">Built for heavy-duty electrical architectures.</p>
          </div>
          <div>
            <p class="text-sm font-semibold">OEM / ODM</p>
            <p class="text-sm text-muted mt-1">Custom development and private label welcome.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= FEATURE GRID ================= -->
    <section class="bg-paper-soft">
      <div class="max-w-[1024px] mx-auto px-6 py-20 md:py-28">
        <div v-reveal class="text-center mb-14">
          <h2 class="display text-[clamp(2rem,4.4vw,3.4rem)]">
            Why upgrade with SenLang.
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            v-for="(f, i) in features"
            :key="f.title"
            v-reveal="{ delay: i * 60 }"
            class="rounded-[28px] p-10 md:p-12 min-h-[300px] flex flex-col
                   transition-transform duration-500 hover:scale-[1.015]"
            :class="f.dark
              ? 'bg-night text-white relative overflow-hidden'
              : 'bg-white'"
          >
            <!-- 暗卡的琥珀光 -->
            <div
              v-if="f.dark"
              class="absolute inset-0 pointer-events-none
                     bg-[radial-gradient(ellipse_at_80%_110%,rgba(245,99,0,0.35),transparent_60%)]"
            />

            <div class="relative flex-1">
              <h3 class="display text-[clamp(1.6rem,2.6vw,2.2rem)]">{{ f.title }}</h3>
              <p class="mt-4 text-[15px] leading-relaxed max-w-md"
                 :class="f.dark ? 'text-white/60' : 'text-muted'">
                {{ f.desc }}
              </p>
            </div>

            <a :href="f.to" class="relative link-arrow mt-8 self-start">{{ f.link }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= SPOTLIGHT（黑底 sticky） ================= -->
    <section class="bg-night text-white overflow-hidden">
      <div class="max-w-[1024px] mx-auto px-6 py-24 md:py-32">
        <div class="grid md:grid-cols-2 gap-14 md:gap-20">

          <!-- 左：sticky 产品图 -->
          <div class="relative">
            <div class="md:sticky md:top-28">
              <div class="relative">
                <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                            w-[420px] h-[420px] rounded-full glow-pulse pointer-events-none
                            bg-[radial-gradient(circle,rgba(245,99,0,0.4)_0%,transparent_65%)]" />
                <img
                  :src="imgUrl('CY-VLO-10.png')"
                  alt="SenLang LED projector headlamp"
                  class="relative w-full max-w-[420px] mx-auto object-contain
                         [filter:drop-shadow(0_30px_50px_rgba(0,0,0,0.6))]"
                />
              </div>
            </div>
          </div>

          <!-- 右：滚动文案 -->
          <div class="flex flex-col justify-center">
            <p v-reveal class="label !text-white/40 mb-4">The headlamp, in detail</p>

            <div
              v-for="(s, i) in spotlight"
              :key="s.no"
              v-reveal="{ delay: i * 80 }"
              class="py-12 md:py-16 border-b border-white/10 last:border-0"
            >
              <span class="text-ember font-semibold text-sm">{{ s.no }}</span>
              <h3 class="display text-3xl md:text-4xl mt-3">{{ s.title }}</h3>
              <p class="mt-4 text-white/60 leading-relaxed text-[15px] max-w-md">
                {{ s.desc }}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ================= FEATURED PRODUCTS ================= -->
    <section class="bg-paper-soft">
      <div class="max-w-[1024px] mx-auto px-6 py-20 md:py-28">

        <div v-reveal class="flex items-end justify-between mb-12 flex-wrap gap-4">
          <h2 class="display text-[clamp(2rem,4.4vw,3.4rem)]">Featured headlamps.</h2>
          <a href="#/category" class="link-arrow">View all products</a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a
            v-for="(i, idx) in FEATUREDPRODUCTS"
            :key="i.id"
            v-reveal="{ delay: idx * 60 }"
            href="#/category"
            class="group bg-white rounded-[24px] p-6 block
                   shadow-[0_2px_12px_rgba(0,0,0,0.04)]
                   transition-all duration-500
                   hover:shadow-[0_20px_40px_rgba(0,0,0,0.10)]
                   hover:scale-[1.03] hover:-translate-y-1"
          >
            <div class="aspect-[4/3] flex items-center justify-center overflow-hidden">
              <img
                :src="imgUrl(i.cover)"
                :alt="i.name + ' LED projector headlamp'"
                class="max-w-full max-h-full object-contain
                       transition-transform duration-500 group-hover:scale-[1.06]"
              />
            </div>

            <div class="mt-5">
              <h3 class="font-semibold text-[15px] tracking-tight">{{ i.name }}</h3>
              <p class="text-[13px] text-muted mt-1">{{ i.type }}</p>
            </div>
          </a>
        </div>

      </div>
    </section>

    <!-- ================= BRAND STRIP ================= -->
    <section class="bg-paper">
      <div class="max-w-[1024px] mx-auto px-6 py-16 text-center">
        <p v-reveal class="label mb-8">Fitment for the trucks that keep the world moving</p>
        <div v-reveal="{ delay: 100 }" class="flex flex-wrap justify-center gap-x-8 gap-y-4">
          <span
            v-for="b in brands"
            :key="b"
            class="text-[13px] font-semibold tracking-wide text-muted/80"
          >
            {{ b }}
          </span>
        </div>
      </div>
    </section>

    <!-- ================= CTA ================= -->
    <section class="bg-paper-soft">
      <div class="max-w-[1024px] mx-auto px-6 py-24 md:py-32 text-center">
        <h2 v-reveal class="display text-[clamp(2.2rem,5vw,4.2rem)]">
          Let's build your<br />next order.
        </h2>
        <p v-reveal="{ delay: 80 }" class="mt-6 text-lg text-muted max-w-xl mx-auto">
          Pricing, catalogues, fitment lists and OEM/ODM cooperation —
          a real person replies within one business day.
        </p>
        <div v-reveal="{ delay: 160 }" class="mt-10 flex justify-center gap-5 flex-wrap">
          <a href="#/contact" class="btn btn-accent">Contact Us</a>
          <a href="https://wa.me/8618625286812" target="_blank" class="btn btn-ink">WhatsApp</a>
        </div>
      </div>
    </section>

  </main>
</template>
