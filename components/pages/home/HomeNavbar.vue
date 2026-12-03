<script setup lang="ts">
import type { HomeContent } from '~/types/home';

const props = defineProps<{
  navbar: HomeContent['navbar'];
}>();

const route = useRoute();
const isMenuOpen = ref(false);

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false;
  },
);

watch(isMenuOpen, (open) => {
  if (typeof document === 'undefined') return;
  document.body.style.overflow = open ? 'hidden' : '';
});

onUnmounted(() => {
  document.body.style.overflow = '';
});

const ctaTo = computed(() => {
  if (props.navbar.ctaHref.startsWith('#')) {
    return route.path === '/' ? props.navbar.ctaHref : `/${props.navbar.ctaHref}`;
  }
  return props.navbar.ctaHref;
});

const goHome = async () => {
  if (route.path !== '/') {
    await navigateTo('/');
  }
  isMenuOpen.value = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/[0.08] bg-lux-black/[0.96] text-lux-ivory backdrop-blur-xl">
    <div class="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:px-8 lg:h-[88px] lg:px-12">
      <a
        href="/"
        class="flex min-w-0 items-center gap-3 lg:gap-4"
        aria-label="홈 맨 위로 이동"
        @click.prevent="goHome"
      >
        <img
          :src="navbar.logoSrc"
          alt="WORLDBEST MARKETING"
          class="h-8 w-auto shrink-0 object-contain lg:h-10"
        >
        <span class="hidden h-6 w-px bg-white/15 sm:block" />
        <span class="hidden flex-col leading-none sm:flex">
          <span class="text-[11px] font-medium tracking-[0.32em] text-lux-ivory lg:text-[12px]">WORLDBEST MARKETING</span>
          <span class="mt-1.5 text-[10.5px] tracking-[0.06em] text-lux-stone lg:text-[11px]">{{ navbar.tagline }}</span>
        </span>
      </a>

      <div class="flex items-center gap-4 lg:gap-12">
        <nav class="hidden items-center gap-10 text-[15px] tracking-[0.02em] text-lux-ivory/75 lg:flex">
          <NuxtLink
            v-for="item in navbar.navItems"
            :key="item.label"
            :to="item.href"
            class="group relative py-2 transition-colors duration-300 hover:text-lux-ivory"
          >
            {{ item.label }}
            <span class="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-lux-gold transition-transform duration-500 group-hover:scale-x-100" />
          </NuxtLink>
        </nav>
        <NuxtLink
          :to="ctaTo"
          class="group hidden items-center gap-2.5 rounded-full border border-lux-gold/50 px-6 py-2.5 text-[14px] font-medium tracking-[0.04em] text-lux-ivory transition-colors duration-500 hover:border-lux-ivory hover:bg-lux-ivory hover:text-lux-black lg:inline-flex"
        >
          {{ navbar.ctaLabel }}
          <svg class="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </NuxtLink>
        <button
          type="button"
          class="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 lg:hidden"
          :aria-label="isMenuOpen ? '메뉴 닫기' : '메뉴 열기'"
          :aria-expanded="isMenuOpen"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span
            class="absolute left-1/2 top-[12px] h-0.5 w-5 -translate-x-1/2 bg-lux-ivory transition-transform duration-300"
            :class="isMenuOpen ? 'translate-y-[7px] rotate-45' : ''"
          />
          <span
            class="absolute left-1/2 top-[19px] h-0.5 w-5 -translate-x-1/2 bg-lux-ivory transition-opacity duration-200"
            :class="isMenuOpen ? 'opacity-0' : 'opacity-100'"
          />
          <span
            class="absolute left-1/2 top-[26px] h-0.5 w-5 -translate-x-1/2 bg-lux-ivory transition-transform duration-300"
            :class="isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''"
          />
        </button>
      </div>
    </div>

    <div
      class="grid border-white/10 bg-lux-black transition-[grid-template-rows] duration-300 ease-out lg:hidden"
      :class="isMenuOpen ? 'grid-rows-[1fr] border-t' : 'grid-rows-[0fr]'"
    >
      <nav class="min-h-0 overflow-hidden">
        <div class="flex flex-col gap-1 px-5 py-4">
          <NuxtLink
            v-for="item in navbar.navItems"
            :key="item.label"
            :to="item.href"
            class="border-b border-white/[0.06] py-3.5 text-[15px] tracking-[0.02em] text-lux-ivory/85"
            @click="isMenuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
          <NuxtLink
            :to="ctaTo"
            class="mt-4 inline-flex justify-center rounded-full bg-lux-ivory px-5 py-3.5 text-sm font-medium tracking-[0.04em] text-lux-black"
            @click="isMenuOpen = false"
          >
            {{ navbar.ctaLabel }}
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>
