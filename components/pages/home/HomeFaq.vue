<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  section: HomeContent['faq'];
}>();

const openIndex = ref(-1);

const toggle = (index: number) => {
  openIndex.value = openIndex.value === index ? -1 : index;
};
</script>

<template>
  <section id="faq" class="relative z-0 bg-lux-paper text-lux-black">
    <div class="mx-auto flex max-w-[1440px] flex-col gap-12 px-5 py-20 md:px-8 md:py-28 lg:flex-row lg:justify-between lg:gap-20 lg:px-12 lg:py-36">
      <div v-reveal class="shrink-0 lg:w-[340px]">
        <p class="lux-eyebrow text-lux-bronze">FAQ</p>
        <h2 class="mt-6 break-keep text-[28px] font-semibold leading-[1.35] tracking-[-0.03em] md:text-[44px]">
          <span class="block">{{ section.titleLines[0] }}</span>
          <span class="block">{{ section.titleLines[1] }}</span>
        </h2>
        <p class="mt-4 break-keep text-[15px] leading-[1.9] text-lux-black/55 md:text-[17px]">{{ section.prompt }}</p>
        <a
          v-if="section.email"
          :href="`mailto:${section.email}`"
          class="mt-3 inline-block border-b border-lux-black/30 pb-1 font-serif text-[24px] tracking-[0.02em] transition-colors hover:border-lux-bronze hover:text-lux-bronze"
        >
          {{ section.email }}
        </a>
      </div>

      <div class="flex w-full max-w-[860px] flex-col border-t border-lux-black/15">
        <article
          v-for="(item, index) in section.items"
          :key="item.question"
          class="border-b border-lux-black/15 py-6 transition-colors sm:py-8"
          
        >
          <button
            type="button"
            class="flex w-full items-center gap-5 text-left"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span class="w-8 shrink-0 font-serif text-[17px] italic text-lux-bronze sm:text-[19px]">{{ String(index + 1).padStart(2, '0') }}</span>
            <p class="flex-1 break-keep text-[16px] font-medium tracking-[-0.02em] sm:text-[19px]">{{ item.question }}</p>
            <span
              class="flex size-9 shrink-0 items-center justify-center rounded-full transition-colors sm:size-10"
              :class="openIndex === index ? 'bg-lux-black' : 'border border-lux-black/20'"
            >
              <img
                :src="openIndex === index ? '/images/home-figma/faq/close.svg' : '/images/home-figma/faq/plus.svg'"
                alt=""
                class="size-5 object-contain"
                :class="openIndex === index ? 'brightness-0 invert' : ''"
              >
            </span>
          </button>
          <div
            class="grid transition-[grid-template-rows] duration-300 ease-out"
            :class="openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
          >
            <div class="min-h-0 overflow-hidden">
              <div class="pl-[52px] pt-5 sm:pl-[52px]">
                <p class="whitespace-pre-line break-keep text-[14px] leading-[1.9] text-lux-black/60 md:text-[16px]">
                  {{ item.answer }}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
