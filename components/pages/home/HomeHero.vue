<script setup lang="ts">
import type { HomeContent } from '~/types/home';

const props = defineProps<{
  hero: HomeContent['hero'];
  marquee: HomeContent['marquee'];
}>();

const splitEmphasis = (line: string) => {
  const word = props.hero.titleEmphasis;
  const idx = word ? line.indexOf(word) : -1;
  if (idx === -1) return [{ text: line, strong: false }];
  return [
    { text: line.slice(0, idx), strong: false },
    { text: word, strong: true },
    { text: line.slice(idx + word.length), strong: false },
  ].filter((part) => part.text);
};

const channels = [
  { en: 'Place', name: '네이버 플레이스' },
  { en: 'Branding Blog', name: '브랜딩 블로그' },
  { en: 'YouTube', name: '유튜브 · 영상' },
  { en: 'Social', name: 'SNS 운영' },
  { en: 'AI Search', name: 'GEO · AEO' },
];

const ticker = ['Medical Marketing', 'In-house Partner', 'Full Agency', 'Branding', 'Performance', 'AI Search', 'Contents', 'Offline'];

const activeChannel = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(() => {
    activeChannel.value = (activeChannel.value + 1) % channels.length;
  }, 2200);
});
onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section id="home-hero" data-dock-hero class="lux-grain relative isolate overflow-hidden bg-lux-black text-lux-ivory">
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="lux-lines absolute inset-0" />
      <div class="lux-glow absolute right-[-10%] top-[-20%] size-[720px] rounded-full bg-[radial-gradient(circle,rgba(194,168,120,0.22),transparent_62%)]" />
      <div class="absolute bottom-[-30%] left-[-15%] size-[640px] rounded-full bg-[radial-gradient(circle,rgba(244,239,228,0.06),transparent_65%)]" />
    </div>

    <div class="relative mx-auto grid max-w-[1440px] gap-14 px-5 pb-16 pt-16 md:px-8 md:pt-24 lg:min-h-[calc(100svh-88px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center lg:gap-10 lg:px-12 lg:pb-24 lg:pt-20">
      <div>
        <p class="hero-in lux-eyebrow text-lux-gold">
          {{ hero.eyebrow }}
        </p>

        <h1 class="hero-in mt-8 break-keep text-[36px] font-semibold leading-[1.22] tracking-[-0.035em] sm:text-[48px] md:text-[60px] xl:text-[72px]" style="animation-delay: 120ms">
          <span v-for="line in hero.titleLines" :key="line" class="block lg:whitespace-nowrap">
            <template v-for="part in splitEmphasis(line)" :key="part.text">
              <span v-if="part.strong" class="lux-gold-text">{{ part.text }}</span>
              <template v-else>{{ part.text }}</template>
            </template>
          </span>
        </h1>

        <p class="hero-in mt-8 max-w-[560px] whitespace-pre-line break-keep text-[15px] leading-[1.9] text-lux-ivory/60 md:text-[17px]" style="animation-delay: 220ms">
          {{ hero.description }}
        </p>

        <div class="hero-in mt-11 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8" style="animation-delay: 320ms">
          <NuxtLink
            :to="hero.primaryCta.href"
            class="group inline-flex items-center justify-center gap-3 rounded-full bg-lux-ivory px-8 py-4 text-[15px] font-semibold tracking-[0.02em] text-lux-black transition-all duration-500 hover:bg-lux-gold"
          >
            {{ hero.primaryCta.label }}
            <svg class="size-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </NuxtLink>
          <NuxtLink
            :to="hero.secondaryCta.href"
            class="group inline-flex items-center justify-center gap-2 py-2 text-[15px] tracking-[0.02em] text-lux-ivory/80 transition-colors hover:text-lux-ivory"
          >
            <span class="relative">
              {{ hero.secondaryCta.label }}
              <span class="absolute inset-x-0 -bottom-1 h-px bg-lux-ivory/30" />
              <span class="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-lux-gold transition-transform duration-500 group-hover:scale-x-100" />
            </span>
          </NuxtLink>
        </div>

        <dl class="hero-in mt-16 grid max-w-[640px] grid-cols-3 border-t border-white/10" style="animation-delay: 420ms">
          <div
            v-for="(badge, index) in hero.badges"
            :key="badge.label"
            class="pr-3 pt-6"
            :class="index > 0 ? 'border-l border-white/10 pl-4 md:pl-6' : ''"
          >
            <dt class="whitespace-nowrap font-serif text-[22px] leading-none text-lux-ivory sm:text-[30px] md:text-[40px]">{{ badge.value }}</dt>
            <dd class="mt-3 break-keep text-[12px] leading-[1.5] text-lux-stone md:text-[13px]">{{ badge.label }}</dd>
          </div>
        </dl>
      </div>

      <div class="hero-in relative mx-auto w-full max-w-[420px] lg:mx-0 lg:justify-self-end" style="animation-delay: 260ms">
        <div class="relative mx-auto size-[220px] md:size-[260px]">
          <svg class="absolute inset-0 size-full animate-[spin_40s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="hero-ring" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
            </defs>
            <text class="fill-lux-gold/80 font-serif text-[11.5px] tracking-[0.32em]">
              <textPath href="#hero-ring">WORLDBEST MARKETING · ALL-IN-ONE MEDICAL · </textPath>
            </text>
          </svg>
          <div class="absolute inset-[34px] rounded-full border border-lux-gold/25" />
          <div class="absolute inset-[50px] flex items-center justify-center rounded-full bg-gradient-to-b from-white/[0.06] to-transparent">
            <img src="/images/brand/wb-logo-light.png" alt="" class="w-[46%] object-contain">
          </div>
        </div>

        <ul class="mt-12 border-t border-white/10">
          <li
            v-for="(channel, index) in channels"
            :key="channel.en"
            class="relative flex items-baseline gap-5 border-b border-white/10 py-4 transition-colors duration-700"
            :class="activeChannel === index ? 'text-lux-ivory' : 'text-lux-ivory/35'"
          >
            <span
              class="absolute bottom-[-1px] left-0 h-px bg-lux-gold transition-all duration-[1800ms] ease-out"
              :class="activeChannel === index ? 'w-full' : 'w-0'"
            />
            <span class="w-6 font-serif text-[14px] italic text-lux-gold/80">0{{ index + 1 }}</span>
            <span class="font-serif text-[22px] leading-none md:text-[24px]">{{ channel.en }}</span>
            <span class="ml-auto text-[12.5px] tracking-[0.02em]">{{ channel.name }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
      <span class="text-[10px] tracking-[0.4em] text-lux-stone">SCROLL</span>
      <span class="relative block h-12 w-px overflow-hidden bg-white/10">
        <span class="lux-scroll-line absolute inset-0 bg-lux-gold" />
      </span>
    </div>

    <div class="marquee-mask relative overflow-hidden border-t border-white/10 py-6 md:py-8" aria-hidden="true">
      <div class="flex w-max animate-[marquee_60s_linear_infinite] motion-reduce:animate-none">
        <div v-for="dup in 2" :key="dup" class="flex shrink-0 items-center">
          <span
            v-for="word in ticker"
            :key="`${dup}-${word}`"
            class="flex items-center font-serif text-[28px] italic text-lux-ivory/25 md:text-[40px]"
          >
            <span class="px-8 md:px-12">{{ word }}</span>
            <span class="text-[14px] not-italic text-lux-gold/60">✦</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
