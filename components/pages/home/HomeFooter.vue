<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  footer: HomeContent['footer'];
}>();
</script>

<template>
  <footer id="home-footer" class="border-t border-white/10 bg-lux-black text-lux-ivory">
    <div class="mx-auto max-w-[1920px] px-6 pb-28 pt-16 md:pb-16 lg:px-[221px] lg:py-[62px]">
      <div class="flex items-center gap-3">
        <img :src="footer.logoSrc" alt="" class="h-10 w-auto object-contain">
        <div class="leading-normal">
          <p class="text-[13px] tracking-[0.32em] text-lux-ivory">{{ footer.brandName }}</p>
          <p class="mt-1 text-[10px] tracking-[0.3em] text-lux-gold">{{ footer.brandSub }}</p>
        </div>
      </div>
      <p class="mt-8 font-serif text-[24px] italic tracking-[0.01em] text-lux-ivory/80 md:text-[30px]">{{ footer.slogan }}</p>
      <span class="mt-8 block h-px w-full bg-white/10" />

      <div class="mt-10 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div class="text-[13px] leading-[1.9] text-lux-stone">
          <p v-for="line in footer.companyLines" :key="line">{{ line }}</p>
        </div>

        <div
          v-if="footer.introLinks?.length || footer.socialTitle"
          class="flex gap-16 lg:w-[429px] lg:justify-between"
        >
          <div v-if="footer.introLinks?.length">
            <p class="text-[16px] font-semibold tracking-[-0.4px] text-lux-ivory">{{ footer.introTitle }}</p>
            <div class="mt-5 flex flex-col gap-4 text-[16px] text-lux-ivory/60">
              <NuxtLink v-for="link in footer.introLinks" :key="link.label" :to="link.href">
                {{ link.label }}
              </NuxtLink>
            </div>
          </div>
          <div v-if="footer.socialTitle">
            <p class="text-[16px] font-semibold tracking-[-0.4px] text-lux-ivory">{{ footer.socialTitle }}</p>
            <div class="mt-4 flex items-center gap-4">
              <img src="/images/home-figma/footer/blog.svg" alt="블로그" class="size-11 object-contain">
              <img src="/images/home-figma/footer/instagram.svg" alt="인스타그램" class="h-[30px] w-[30px] object-contain">
              <img src="/images/home-figma/footer/kakao.svg" alt="카카오톡" class="h-[49px] w-[49px] object-contain">
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
