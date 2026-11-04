<script setup>
const sections = [
  {
    label: 'What we do',
    text: `We develop and manufacture heavy-duty truck headlamp upgrade solutions, focusing on LED and projector-based systems with OEM-grade beam patterns. Our products are designed to integrate seamlessly with 24V and 12V electrical systems and support model-specific plug & play installation.`,
  },
  {
    label: 'Quality & engineering',
    text: `Product development is driven by real operating conditions, with emphasis on structural reliability, thermal stability, and consistent light output. Each unit is inspected before shipment to ensure stable performance for long-term use.`,
  },
  {
    label: 'Location & logistics',
    text: `Located in Jiepai Town, Danyang City — one of China's leading manufacturing bases for automotive body and lighting components — our facility benefits from a mature industrial environment and efficient logistics network. Convenient access to major transportation hubs supports reliable production scheduling and global delivery.`,
  },
  {
    label: 'Our philosophy',
    text: `We believe truck lighting upgrades should be functional, dependable, and engineered for real-world application. Our focus is long-term value, consistent quality, and stable cooperation with professional customers.`,
  },
]
</script>

<template>
  <main class="bg-paper text-ink">

    <!-- HERO 居中 -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute left-1/2 top-0 -translate-x-1/2
                    w-[700px] h-[500px] rounded-full glow-pulse
                    bg-[radial-gradient(circle,rgba(0,113,227,0.08)_0%,transparent_65%)]" />
      </div>

      <div class="relative max-w-[1024px] mx-auto px-6 pt-24 lg:pt-32 pb-20 text-center">
        <p v-reveal class="label mb-5">About SenLang</p>
        <h1 v-reveal="{ delay: 80 }" class="display text-[clamp(2.6rem,6vw,5rem)] max-w-3xl mx-auto">
          A lighting factory.<br />
          <span class="text-gradient">Not a trading company.</span>
        </h1>
        <p v-reveal="{ delay: 160 }" class="mt-8 text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
          We specialize in heavy-duty truck headlamp modification and lighting
          solutions for European and Japanese trucks — designed, tooled and
          assembled under one roof in Danyang, Jiangsu.
        </p>
      </div>
    </section>

    <!-- CONTENT -->
    <section class="bg-paper-soft">
      <div class="max-w-[1024px] mx-auto px-6 py-20 lg:py-28">
        <div class="grid gap-5">
          <div
            v-for="(s, i) in sections"
            :key="s.label"
            v-reveal="{ delay: i * 60 }"
            class="bg-white rounded-[28px] p-10 md:p-14
                   transition-transform duration-500 hover:scale-[1.01]"
          >
            <p class="label !text-accent mb-4">{{ s.label }}</p>
            <p class="text-lg md:text-xl leading-relaxed text-ink-soft max-w-3xl">
              {{ s.text }}
            </p>
          </div>
        </div>

        <!-- 底部 CTA -->
        <div v-reveal class="text-center mt-16">
          <h2 class="display text-[clamp(1.8rem,3.6vw,2.8rem)]">
            Want to see the factory line?
          </h2>
          <div class="mt-8">
            <a href="#/contact" class="btn btn-accent">Get in Touch</a>
          </div>
        </div>
      </div>
    </section>

  </main>
</template>
