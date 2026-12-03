<script setup lang="ts">
import type { HomeContent } from '~/types/home';

defineProps<{
  content: HomeContent;
}>();
</script>

<template>
  <div id="home-top" class="bg-white">
    <HomeNavbar :navbar="content.navbar" />
    <HomeHero :hero="content.hero" :marquee="content.marquee" />
    <HomeServices :section="content.services" />
    <HomeAbout :intro="content.aboutIntro" :cards="content.about" :points="content.pain.points" />
    <HomeAiSearch :section="content.aiSearch" />
    <HomeProcess :section="content.process" />
    <HomeCtaBanner :section="content.ctaBanner" />
    <HomeFaq :section="content.faq" />
    <HomeContact :section="content.contact" />
    <HomeFooter :footer="content.footer" />
    <HomeFloatDock :items="content.floatDock.items" />
  </div>
</template>
