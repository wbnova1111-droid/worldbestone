<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  section: HomeContent['ctaBanner'];
}>();
</script>

<template>
  <section id="home-cta" class="bg-lux-paper px-5 pt-20 md:px-8 md:pt-28 lg:px-12 lg:pt-36">
    <div class="lux-grain relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[4px] bg-lux-black px-6 py-16 text-center text-lux-ivory md:px-14 md:py-24">
      <div class="pointer-events-none absolute inset-0 -z-10">
        <div class="lux-lines absolute inset-0 opacity-70" />
        <div class="lux-glow absolute left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,168,120,0.2),transparent_60%)]" />
      </div>

      <div v-reveal class="mx-auto flex max-w-[760px] flex-col items-center">
        <img src="/images/brand/wb-logo-light.png" alt="" class="h-12 w-auto md:h-14">
        <span class="mt-8 h-10 w-px bg-gradient-to-b from-lux-gold/0 via-lux-gold/70 to-lux-gold/0" />
        <h2 class="mt-8 break-keep text-[28px] font-semibold leading-[1.4] tracking-[-0.03em] md:text-[44px]">
          <span v-for="line in section.titleLines" :key="line" class="block">{{ line }}</span>
        </h2>
        <p v-if="section.description" class="mt-6 max-w-[540px] break-keep text-[15px] leading-[1.9] text-lux-ivory/55 md:text-[17px]">
          {{ section.description }}
        </p>

        <div class="mt-11 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <NuxtLink
            :to="section.href"
            class="group inline-flex items-center justify-center gap-3 rounded-full bg-lux-ivory px-9 py-4 text-[15px] font-semibold tracking-[0.02em] text-lux-black transition-colors duration-500 hover:bg-lux-gold"
          >
            {{ section.buttonLabel }}
            <svg class="size-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </NuxtLink>
          <a
            v-if="section.phoneHref"
            :href="section.phoneHref"
            class="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-9 py-4 text-[15px] tracking-[0.04em] text-lux-ivory transition-colors duration-500 hover:border-lux-gold hover:text-lux-gold"
          >
            <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4.5 3h3l1.5 4-2 1.2a10 10 0 0 0 4.8 4.8L13 11l4 1.5v3A1.5 1.5 0 0 1 15.5 17 13 13 0 0 1 3 4.5 1.5 1.5 0 0 1 4.5 3Z" /></svg>
            {{ section.phoneLabel }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
