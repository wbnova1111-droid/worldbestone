<script setup lang="ts">
import type { HomeContent } from '~/types/home';

const props = defineProps<{
  section: HomeContent['aiSearch'];
}>();

const rootRef = ref<HTMLElement | null>(null);
const typed = ref('');
const answerVisible = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;

const play = () => {
  const text = props.section.question;
  let index = 0;
  typed.value = '';
  answerVisible.value = false;
  const step = () => {
    index += 1;
    typed.value = text.slice(0, index);
    if (index < text.length) {
      timer = setTimeout(step, 55);
    } else {
      timer = setTimeout(() => {
        answerVisible.value = true;
      }, 450);
    }
  };
  timer = setTimeout(step, 300);
};

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !rootRef.value) {
    typed.value = props.section.question;
    answerVisible.value = true;
    return;
  }
  const io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return;
    play();
    io.disconnect();
  }, { threshold: 0.35 });
  io.observe(rootRef.value);
  onUnmounted(() => io.disconnect());
});

onUnmounted(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <section class="relative overflow-hidden bg-lux-bone py-20 text-lux-black md:py-28 lg:py-36">
    <div class="pointer-events-none absolute inset-0">
      <div class="absolute -left-24 top-10 size-[520px] rounded-full bg-white/60 blur-[120px]" />
      
    </div>

    <div class="relative mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
      <div v-reveal>
        <p class="lux-eyebrow text-lux-bronze">{{ section.eyebrow }}</p>
        <h2 class="mt-6 break-keep text-[28px] font-semibold leading-[1.35] tracking-[-0.03em] md:text-[46px]">
          <span class="block">{{ section.titleLines[0] }}</span>
          <span class="block text-lux-bronze">{{ section.titleLines[1] }}</span>
        </h2>
        <p class="mt-5 max-w-[520px] whitespace-pre-line break-keep text-[15px] leading-[1.9] text-lux-black/55 md:text-[17px]">
          {{ section.description }}
        </p>

        <ul class="mt-10 flex flex-col border-t border-lux-black/10">
          <li v-for="(point, index) in section.points" :key="point.title" class="flex gap-5 border-b border-lux-black/10 py-5">
            <span class="w-7 shrink-0 pt-0.5 font-serif text-[16px] italic text-lux-bronze">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <div>
              <p class="text-[16px] font-semibold md:text-[18px]">{{ point.title }}</p>
              <p class="mt-1 break-keep text-[14px] leading-[1.7] text-lux-black/50 md:text-[15px]">{{ point.description }}</p>
            </div>
          </li>
        </ul>

        <NuxtLink
          :to="section.ctaHref"
          class="mt-10 inline-flex items-center gap-3 rounded-full bg-lux-black px-8 py-4 text-[15px] font-medium tracking-[0.02em] text-lux-ivory transition-colors duration-500 hover:bg-lux-bronze"
        >
          {{ section.ctaLabel }}
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <div ref="rootRef" v-reveal="120" class="relative" aria-hidden="true">
        <div class="lux-grain relative overflow-hidden rounded-[28px] bg-lux-black p-6 text-lux-ivory shadow-[0_40px_100px_-30px_rgba(11,11,11,0.55)] md:p-9">
          <div class="flex items-center gap-2 border-b border-white/10 pb-4">
            <img src="/images/brand/wb-logo-light.png" alt="" class="h-5 w-auto">
            
            
            <span class="ml-2 text-[11px] tracking-[0.3em] text-lux-stone">AI SEARCH</span>
          </div>

          <div class="mt-6 flex justify-end">
            <p class="min-h-[48px] max-w-[85%] rounded-2xl rounded-br-sm bg-lux-ivory px-5 py-3.5 text-[14px] font-medium text-lux-black md:text-[15px]">
              {{ typed }}<span class="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-caret bg-lux-black" />
            </p>
          </div>

          <div
            class="mt-4 transition-all duration-700"
            :class="answerVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'"
          >
            <div class="max-w-[92%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-5 py-5">
              <p class="break-keep text-[14px] leading-[1.8] text-lux-ivory/80 md:text-[15px]">{{ section.answer }}</p>
              <div class="mt-4 border-t border-white/10 pt-3">
                <p class="text-[11px] tracking-[0.2em] text-lux-stone">참고한 출처</p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <span
                    v-for="source in section.sources"
                    :key="source"
                    class="inline-flex items-center gap-1.5 rounded-full border border-lux-gold/40 px-3 py-1 text-[12px] text-lux-gold"
                  >
                    <span class="size-1 rotate-45 bg-lux-gold" />
                    {{ source }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p class="mt-5 text-center text-[12px] text-lux-black/40">AI는 정리된 공식 정보를 근거로 답변을 만듭니다.</p>
      </div>
    </div>
  </section>
</template>
