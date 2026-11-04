<script setup>
import PhoneIcon from '@/assets/svg/phone.svg'
import MailIcon from '@/assets/svg/mail.svg'
import FacebookIcon from '@/assets/svg/facebook.svg'
import WhatsappIcon from '@/assets/svg/whatsapp.svg'
import LocationIcon from '@/assets/svg/location.svg'
</script>

<template>
  <main class="bg-paper text-ink">

    <div class="max-w-[1024px] mx-auto px-6 py-20 lg:py-28">
      <!-- 页头 居中 -->
      <div v-reveal class="text-center mb-16 lg:mb-24">
        <p class="label mb-4">Contact</p>
        <h1 class="display text-[clamp(2.4rem,5.5vw,4.4rem)]">
          Talk to a person,<br />not a form.
        </h1>
        <p class="text-muted mt-6 text-lg max-w-xl mx-auto">
          Product details, pricing and cooperation —
          we reply within one business day.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        <!-- 左侧信息卡 -->
        <div v-reveal class="lg:col-span-7">
          <div class="bg-paper-soft rounded-[28px] p-8 md:p-12">
            <p class="font-semibold text-ink mb-8 text-lg tracking-tight">
              Danyang SenLang Auto Lighting Co., Ltd.
            </p>

            <div class="space-y-7">
              <!-- Address -->
              <div class="flex items-start gap-4">
                <span class="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <LocationIcon class="w-4 h-4 text-accent" />
                </span>
                <div>
                  <p class="text-[13px] font-semibold text-ink">Address</p>
                  <p class="text-[14px] text-muted leading-relaxed mt-1">
                    No. 10 Fengshou Road, Jiepai Town,<br />
                    Danyang City, Jiangsu Province, China
                  </p>
                </div>
              </div>

              <!-- Tel -->
              <div class="flex items-start gap-4">
                <span class="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <PhoneIcon class="w-4 h-4 text-accent" />
                </span>
                <div>
                  <p class="text-[13px] font-semibold text-ink">Tel</p>
                  <a href="tel:+8615306107111" class="text-[15px] text-accent hover:underline mt-1 inline-block">
                    +86-153-0610-7111
                  </a>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start gap-4">
                <span class="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <MailIcon class="w-4 h-4 text-accent" />
                </span>
                <div>
                  <p class="text-[13px] font-semibold text-ink">Email</p>
                  <a href="mailto:lili@dysenlang.com" class="text-[15px] text-accent hover:underline mt-1 inline-block">
                    lili@dysenlang.com
                  </a>
                </div>
              </div>

              <!-- Social -->
              <div class="flex items-start gap-4 pt-2">
                <span class="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <WhatsappIcon class="w-4 h-4 text-accent" />
                </span>
                <div class="flex gap-3 flex-wrap">
                  <a
                    href="https://www.facebook.com/profile.php?id=61576500899489"
                    target="_blank"
                    class="btn btn-line !px-5 !py-2 !text-[13px] bg-white"
                  >
                    <FacebookIcon class="w-4 h-4" />
                    Facebook
                  </a>
                  <a
                    href="https://wa.me/8618625286812"
                    target="_blank"
                    class="btn btn-accent !px-5 !py-2 !text-[13px]"
                  >
                    <WhatsappIcon class="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧二维码 -->
        <div v-reveal="{ delay: 120 }" class="lg:col-span-5">
          <div class="grid grid-cols-2 gap-5">
            <div>
              <div class="bg-paper-soft rounded-[24px] p-6 flex items-center justify-center aspect-square">
                <img src="@/assets/img/wechat.png" class="object-contain w-full" alt="WeChat QR code" />
              </div>
              <p class="text-[13px] text-muted mt-3 text-center">WeChat</p>
            </div>

            <div>
              <div class="bg-paper-soft rounded-[24px] p-6 flex items-center justify-center aspect-square">
                <img src="@/assets/img/whatsapp.png" class="object-contain w-full" alt="WhatsApp QR code" />
              </div>
              <p class="text-[13px] text-muted mt-3 text-center">WhatsApp</p>
            </div>
          </div>

          <p class="text-[13px] text-muted leading-relaxed mt-8 max-w-sm">
            Scan to add us directly — quotes, catalogues and fitment lists
            are all available on request.
          </p>
        </div>

      </div>
    </div>
  </main>
</template>
