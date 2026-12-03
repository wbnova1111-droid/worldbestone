<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  intro: HomeContent['aboutIntro'];
  cards: HomeContent['about'];
  points: HomeContent['pain']['points'];
}>();

const emphasize = (line: string, words: string[] = []) => {
  if (!words.length) return [{ text: line, strong: false }];
  const parts: { text: string; strong: boolean }[] = [];
  let rest = line;
  for (const word of words) {
    const idx = rest.indexOf(word);
    if (idx === -1) continue;
    if (idx > 0) parts.push({ text: rest.slice(0, idx), strong: false });
    parts.push({ text: word, strong: true });
    rest = rest.slice(idx + word.length);
  }
  if (rest) parts.push({ text: rest, strong: false });
  return parts.length ? parts : [{ text: line, strong: false }];
};
</script>

<template>
  <section class="lux-grain relative isolate overflow-hidden bg-lux-ink py-20 text-lux-ivory md:py-28 lg:py-36">
    <img
      src="/images/brand/wb-logo-light.png"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute -right-20 top-10 -z-10 w-[520px] opacity-[0.035] blur-[1px] md:w-[760px]"
    >
    <div class="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
      <div v-reveal class="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <p class="lux-eyebrow self-start text-lux-gold">{{ intro.eyebrow }}</p>
        <div>
          <h2 class="whitespace-pre-line break-keep text-[28px] font-semibold leading-[1.4] tracking-[-0.03em] md:text-[46px]">
            {{ intro.title }}
          </h2>
          <p class="mt-7 max-w-[600px] break-keep text-[15px] leading-[1.9] text-lux-ivory/55 md:text-[17px]">{{ intro.description }}</p>
        </div>
      </div>

      <div class="mt-16 grid border-t border-white/10 md:mt-24 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="(card, index) in cards"
          :key="`${index}-${card.title}`"
          v-reveal="index * 90"
          class="lux-card group relative flex flex-col border-b border-white/10 py-9 md:min-h-[340px] md:px-8 md:py-10 md:[&:nth-child(odd)]:border-r xl:border-r xl:last:border-r-0 xl:first:pl-0"
        >
          <span class="font-serif text-[64px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(194,168,120,0.55)] md:text-[84px]" aria-hidden="true">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <h3 class="mt-8 whitespace-pre-line break-keep text-[22px] font-semibold leading-[1.35] tracking-[-0.02em] md:mt-auto md:text-[26px]">
            {{ card.title }}
          </h3>
          <p class="mt-4 break-keep text-[14px] leading-[1.8] text-lux-ivory/50 md:text-[15px]">
            <template v-for="(line, lineIndex) in card.lines" :key="`${line}-${lineIndex}`">
              <span
                v-for="part in emphasize(line, card.emphasis)"
                :key="part.text"
                :class="part.strong ? 'text-lux-ivory' : ''"
              >{{ part.text }}</span>{{ ' ' }}
            </template>
          </p>
          <span class="absolute bottom-[-1px] left-0 h-px w-0 bg-lux-gold transition-all duration-700 group-hover:w-full" />
        </article>
      </div>

      <ul class="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        <li
          v-for="(point, index) in points"
          :key="point.title"
          v-reveal="index * 60"
          class="flex gap-4"
        >
          <span class="mt-2.5 size-1.5 shrink-0 rotate-45 bg-lux-gold" />
          <div>
            <p class="text-[15px] font-medium tracking-[-0.01em] text-lux-ivory md:text-[16px]">{{ point.title }}</p>
            <p class="mt-1.5 break-keep text-[13px] leading-[1.7] text-lux-ivory/45 md:text-[14px]">{{ point.description }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
