<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  section: HomeContent['services'];
}>();
</script>

<template>
  <section id="services" class="bg-lux-paper py-20 text-lux-black md:py-28 lg:py-36">
    <div class="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
      <div v-reveal class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <p class="lux-eyebrow text-lux-bronze">{{ section.eyebrow }}</p>
          <h2 class="mt-6 whitespace-pre-line break-keep text-[28px] font-semibold leading-[1.35] tracking-[-0.03em] md:text-[44px]">
            {{ section.title }}
          </h2>
        </div>
        <div class="flex flex-col gap-6 lg:items-end lg:text-right">
          <p class="max-w-[440px] break-keep text-[15px] leading-[1.85] text-lux-black/55 md:text-[16px]">{{ section.description }}</p>
          <NuxtLink
            :to="section.moreHref"
            class="group inline-flex items-center gap-3 self-start text-[14px] font-medium tracking-[0.06em] lg:self-auto"
          >
            <span class="border-b border-lux-black/30 pb-1 transition-colors group-hover:border-lux-bronze group-hover:text-lux-bronze">{{ section.moreLabel }}</span>
            <span class="flex size-9 items-center justify-center rounded-full border border-lux-black/20 transition-all duration-500 group-hover:border-lux-black group-hover:bg-lux-black group-hover:text-lux-ivory">
              <svg class="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </NuxtLink>
        </div>
      </div>

      <div class="mt-14 grid border-l border-t border-lux-black/10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        <NuxtLink
          v-for="(item, index) in section.items"
          :key="item.title"
          v-reveal="(index % 3) * 90"
          :to="section.moreHref"
          class="lux-card group relative flex min-h-[200px] flex-col border-b border-r border-lux-black/10 p-6 hover:bg-lux-black hover:text-lux-ivory md:min-h-[300px] md:p-9"
        >
          <div class="flex items-start justify-between">
            <span class="font-serif text-[15px] italic text-lux-bronze transition-colors duration-500 group-hover:text-lux-gold">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <svg class="size-5 -translate-x-2 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 14 14 6M7 6h7v7" /></svg>
          </div>
          <h3 class="mt-auto pt-10 text-[20px] font-semibold tracking-[-0.02em] md:text-[24px]">{{ item.title }}</h3>
          <p class="mt-3 break-keep text-[14px] leading-[1.75] text-lux-black/55 transition-colors duration-500 group-hover:text-lux-ivory/60 md:text-[15px]">{{ item.description }}</p>
          <p class="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[12px] tracking-[0.04em] text-lux-black/40 transition-colors duration-500 group-hover:text-lux-gold/80">
            <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
          </p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
