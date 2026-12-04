<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  items: HomeContent['floatDock']['items'];
}>();

const hidden = ref(false);
const overHero = ref(false);

const mobileLabel = (label: string) => {
  if (label.includes('전화')) return '전화 상담';
  if (label.includes('카톡')) return '카톡 문의';
  if (label.includes('인스타')) return '인스타';
  return label;
};

onMounted(() => {
  const contact = document.getElementById('contact');
  const footer = document.getElementById('home-footer');
  const hero = document.querySelector('[data-dock-hero]');
  const seen = { contact: false, footer: false };
  const sync = () => {
    hidden.value = seen.contact || seen.footer;
  };

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.target.id === 'contact') seen.contact = entry.isIntersecting;
      if (entry.target.id === 'home-footer') seen.footer = entry.isIntersecting;
    }
    sync();
  }, { threshold: 0, rootMargin: '80px 0px 80px 0px' });

  const heroIo = new IntersectionObserver(([entry]) => {
    overHero.value = !!entry?.isIntersecting;
  }, { threshold: 0, rootMargin: '0px 0px -60% 0px' });

  if (contact) io.observe(contact);
  if (footer) io.observe(footer);
  if (hero) heroIo.observe(hero);
  onUnmounted(() => heroIo.disconnect());

  onUnmounted(() => io.disconnect());
});
</script>

<template>
  <aside
    class="pointer-events-none fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 md:block"
    aria-label="빠른 상담"
  >
    <div
      class="flex flex-col gap-[18px] pr-4 transition-transform duration-300 ease-out will-change-transform lg:pr-6"
      :class="hidden || overHero ? 'pointer-events-none translate-x-full' : 'pointer-events-auto translate-x-0'"
    >
      <a
        v-for="item in items"
        :key="item.label"
        :href="item.href"
        :target="item.external ? '_blank' : undefined"
        :rel="item.external ? 'noopener noreferrer' : undefined"
        class="flex size-[80px] flex-col items-center justify-center gap-2 rounded-[4px] border border-white/10 bg-lux-black/90 px-1.5 text-center shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur transition-all duration-300 hover:-translate-x-1 hover:border-lux-gold/60 min-[1600px]:size-[90px]"
      >
        <img :src="item.iconSrc" alt="" class="h-7 w-7 object-contain brightness-0 invert opacity-90">
        <span class="text-[11px] leading-[1.25] tracking-[0.02em] text-lux-ivory/85">
          {{ item.label }}
        </span>
      </a>
    </div>
  </aside>

  <aside
    class="fixed left-3 right-3 z-30 transition-transform duration-300 ease-out md:hidden"
    :class="hidden ? 'pointer-events-none translate-y-[calc(100%+16px)]' : 'translate-y-0'"
    :style="{ bottom: 'max(12px, env(safe-area-inset-bottom))' }"
    aria-label="빠른 상담"
  >
    <div class="flex items-center rounded-full border border-white/10 bg-lux-black/90 py-2 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md">
      <a
        v-for="item in items"
        :key="`m-${item.label}`"
        :href="item.href"
        :target="item.external ? '_blank' : undefined"
        :rel="item.external ? 'noopener noreferrer' : undefined"
        class="flex w-1/3 min-w-0 flex-col items-center gap-1 px-1 py-1"
      >
        <img :src="item.iconSrc" alt="" class="size-5 object-contain brightness-0 invert opacity-90">
        <span class="text-center text-[10px] leading-[1.2] tracking-[0.02em] text-lux-ivory/85">
          {{ mobileLabel(item.label) }}
        </span>
      </a>
    </div>
  </aside>
</template>
