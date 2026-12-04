<script setup lang="ts">
import type { ServiceVisualKind } from './ProductServiceVisual.vue';

interface ServiceScope {
  title: string;
  desc: string;
}

interface ServiceCard {
  short: string;
  en: string;
  kind: ServiceVisualKind;
  title: string;
  subtitle: string;
  body: string;
  scope: ServiceScope[];
}

const promiseText = '월드베스트가 약속드립니다';
const typed = ref('');
const effects = [
  {
    number: '01',
    title: '마케팅 관리 효율',
    value: '+ 120%',
    body: '기획부터 콘텐츠, 디자인, 광고까지\n여러 업무를 한곳에서 관리할 수 있습니다.',
  },
  {
    number: '02',
    title: '브랜드 접점',
    value: '+ 130%',
    body: '어디서 봐도 같은 병원으로 광고, SNS, 홈페이지, 오프라인 디자인까지 병원의 이미지와 메시지를 일관되게 보여줍니다.',
  },
  {
    number: '03',
    title: '매출 성장 가능성',
    value: '+ 150%',
    body: '환자 유입부터 상담, 예약, 내원까지 이어지는 과정을 살펴 실질적인 매출 성장으로 이어질 수 있는 구조를 만들어갑니다.',
  },
];

const cards: ServiceCard[] = [
  {
    short: 'GEO · AEO',
    en: 'AI Search Optimization',
    kind: 'ai',
    title: 'AI 검색에서도 발견되는\nGEO · AEO 최적화',
    subtitle: '변화하는 검색 환경까지 준비합니다',
    body: '홈페이지, 블로그, 영상 등 다양한 채널에 병원의 전문 정보를 체계적으로 쌓아 AI 검색 환경에서도 참고될 수 있는 정보 기반을 구축합니다.',
    scope: [
      { title: 'GEO 전략', desc: 'AI가 병원을 어떻게 설명하는지 진단하고 방향을 설계합니다.' },
      { title: 'AEO 대응', desc: '환자가 실제로 묻는 질문에 답하는 형태로 정보를 정리합니다.' },
      { title: '정보 구조화', desc: '진료·의료진·위치 정보를 AI가 읽기 쉬운 구조로 맞춥니다.' },
      { title: 'AI 검색 분석', desc: '주요 AI 답변에 병원이 어떻게 언급되는지 주기적으로 점검합니다.' },
    ],
  },
  {
    short: '플레이스',
    en: 'Naver Place',
    kind: 'place',
    title: '지역 검색에서 먼저 보이는\n네이버 플레이스',
    subtitle: '환자가 병원을 발견하는 첫 번째 접점',
    body: '병원의 위치, 진료 정보, 후기, 사진 등 환자가 병원을 처음 탐색할 때 필요한 정보를 체계적으로 관리하고 검색 환경에 맞춰 노출과 유입을 설계합니다.',
    scope: [
      { title: '플레이스 SEO 최적화', desc: '지역·진료 키워드에 맞춰 플레이스 정보를 최적화합니다.' },
      { title: '병원 정보 세팅 및 관리', desc: '진료시간, 사진, 메뉴, 공지까지 최신 상태로 유지합니다.' },
      { title: '리뷰 관리', desc: '방문자 리뷰 흐름을 살피고 답글과 응대 방향을 함께 관리합니다.' },
      { title: '키워드 분석', desc: '환자가 검색하는 지역 키워드를 분석해 노출 전략을 세웁니다.' },
    ],
  },
  {
    short: '블로그',
    en: 'Branding Blog',
    kind: 'blog',
    title: '신뢰가 쌓이는\n병원 브랜딩 블로그',
    subtitle: '검색을 신뢰로 바꾸는 콘텐츠',
    body: '환자가 실제로 궁금해하는 주제를 찾아 병원의 전문성과 진료 정보를 콘텐츠로 풀어냅니다.',
    scope: [
      { title: '콘텐츠 기획', desc: '진료 과목과 시즌에 맞춘 월간 주제 캘린더를 설계합니다.' },
      { title: '키워드 분석', desc: '검색량과 경쟁도를 보고 우선순위 키워드를 선정합니다.' },
      { title: '원고 작성', desc: '의료광고 기준을 지키면서 전문성이 드러나는 원고를 씁니다.' },
      { title: 'SEO 최적화', desc: '제목·구성·이미지까지 검색에 잘 읽히도록 다듬어 발행합니다.' },
    ],
  },
  {
    short: 'SNS',
    en: 'Social Media',
    kind: 'sns',
    title: 'SNS 콘텐츠\n관리 및 운영',
    subtitle: '병원의 분위기까지 보여주는 콘텐츠',
    body: '병원의 전문성뿐만 아니라 의료진과 공간, 일상까지 다양한 콘텐츠로 병원만의 이미지를 만들어갑니다.',
    scope: [
      { title: '콘텐츠 기획', desc: '병원의 톤앤매너를 정하고 피드 전체의 흐름을 설계합니다.' },
      { title: '피드 디자인', desc: '한눈에 같은 병원으로 보이도록 통일된 디자인으로 제작합니다.' },
      { title: '릴스 메타광고 제작', desc: '짧은 영상과 메타 광고 소재를 기획부터 제작까지 맡습니다.' },
      { title: '채널 운영 대행', desc: '업로드, 댓글·DM 응대 가이드까지 채널 운영을 대신합니다.' },
    ],
  },
  {
    short: '유튜브',
    en: 'YouTube',
    kind: 'youtube',
    title: '유튜브\n기획·촬영·편집·업로드·채널 관리',
    subtitle: '관심을 신뢰로 바꾸는 영상',
    body: '의료진의 전문성과 진료 철학이 잘 전달될 수 있도록 주제 선정부터 촬영, 편집까지 영상 콘텐츠를 제작합니다.',
    scope: [
      { title: '콘텐츠 기획', desc: '환자가 궁금해하는 주제로 시리즈와 대본을 구성합니다.' },
      { title: '방문 촬영', desc: '병원으로 직접 방문해 장비와 조명을 갖춰 촬영합니다.' },
      { title: '영상 편집', desc: '자막, 그래픽, 썸네일까지 채널 톤에 맞춰 편집합니다.' },
      { title: '업로드 및 채널 운영 대행', desc: '제목·설명·태그 최적화와 업로드 일정을 관리합니다.' },
    ],
  },
  {
    short: '메디컬 플랫폼',
    en: 'Medical Platform',
    kind: 'platform',
    title: '환자가 찾는 플랫폼까지\n메디컬 플랫폼 통합 관리',
    subtitle: '입점부터 운영까지 한 번에',
    body: '병원과 진료 특성에 맞는 메디컬 플랫폼을 선정하고, 입점부터 상세페이지·이벤트·콘텐츠 관리까지 체계적으로 운영합니다.',
    scope: [
      { title: '플랫폼 입점', desc: '진료 특성에 맞는 플랫폼을 골라 입점 절차를 진행합니다.' },
      { title: '상세페이지 관리', desc: '시술 정보와 의료진 소개를 담은 상세페이지를 제작합니다.' },
      { title: '이벤트 등록', desc: '시즌과 병원 상황에 맞는 이벤트를 기획하고 등록합니다.' },
      { title: '성과 분석', desc: '조회·상담 흐름을 확인하고 운영 방향을 조정합니다.' },
    ],
  },
  {
    short: '광고 · 디자인',
    en: 'Advertising & Design',
    kind: 'design',
    title: '온라인부터 오프라인까지\n광고 · 디자인 통합 제작',
    subtitle: '보이는 모든 곳에 하나의 병원 브랜드 제작',
    body: '디지털 광고부터 배너, 포스터, 리플렛, 옥외광고까지 병원의 브랜드가 어느 접점에서도 일관되게 보이도록 제작하고 관리합니다.',
    scope: [
      { title: '광고 디자인', desc: '온라인 배너와 광고 소재를 채널 규격에 맞춰 제작합니다.' },
      { title: '옥외광고', desc: '간판, 엘리베이터, 버스 등 오프라인 매체를 기획·집행합니다.' },
      { title: '인쇄물 제작', desc: '리플렛, 포스터, 명함까지 인쇄 사양에 맞춰 제작합니다.' },
      { title: '브랜드 관리', desc: '로고와 컬러 가이드를 정리해 모든 접점의 톤을 맞춥니다.' },
    ],
  },
  {
    short: '소프트웨어',
    en: 'Custom Software',
    kind: 'software',
    title: '병원 운영까지 편리하게\n소프트웨어 맞춤개발',
    subtitle: '병원에 필요한 업무 기능 맞춤 개발',
    body: '재고관리, 직원 스케줄 관리 등 병원마다 다른 업무 프로세스에 맞춰 필요한 관리 기능을 직접 설계하고 개발합니다.',
    scope: [
      { title: '재고 관리', desc: '약품·소모품 입출고와 부족 알림을 한 화면에서 관리합니다.' },
      { title: '직원 관리', desc: '근무 스케줄과 휴무, 업무 배정을 손쉽게 정리합니다.' },
      { title: '기능 개발', desc: '병원 업무 흐름을 듣고 꼭 필요한 기능만 설계해 개발합니다.' },
      { title: '시스템 확장', desc: '운영하면서 필요해지는 기능을 단계적으로 덧붙입니다.' },
    ],
  },
  {
    short: '홈페이지',
    en: 'Premium Website',
    kind: 'website',
    title: '병원에 꼭 맞게 만드는\n맞춤형 프리미엄 홈페이지',
    subtitle: '브랜드와 환자 유입을 함께 고려한 맞춤 제작',
    body: '병원의 강점과 운영 방식에 맞춰 디자인과 기능을 개별 설계하고, 상담·예약까지 자연스럽게 이어지는 홈페이지를 제작하며, 병원 내부에서도 쉽게 수정 가능한 관리자 페이지도 제작합니다.',
    scope: [
      { title: '맞춤 디자인', desc: '템플릿이 아닌 병원 브랜드에 맞춘 디자인으로 제작합니다.' },
      { title: '기능 개발', desc: '상담 신청, 예약, 이벤트 등 필요한 기능을 개발합니다.' },
      { title: '관리자 페이지', desc: '병원 내부에서 쉽게 수정할 수 있는 관리 화면을 제공합니다.' },
      { title: 'CRM 연동', desc: '상담 문의가 놓치지 않고 관리되도록 고객 관리와 연결합니다.' },
    ],
  },
];

const activeIndex = ref(0);
const sectionRefs = ref<HTMLElement[]>([]);
const chipNav = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

watch(activeIndex, (index) => {
  const chip = chipNav.value?.querySelectorAll('a')[index];
  chip?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
});

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = sectionRefs.value.indexOf(entry.target as HTMLElement);
        if (index !== -1) activeIndex.value = index;
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sectionRefs.value.forEach((el) => observer?.observe(el));

  let index = 0;
  const tick = () => {
    if (index <= promiseText.length) {
      typed.value = promiseText.slice(0, index);
      index += 1;
    } else {
      index = 0;
    }
  };
  tick();
  const timer = window.setInterval(tick, 140);
  onUnmounted(() => window.clearInterval(timer));
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <div class="bg-lux-paper text-lux-black">
    <section data-dock-hero class="lux-grain relative isolate overflow-hidden bg-lux-black text-lux-ivory">
      <div class="pointer-events-none absolute inset-0 -z-10">
        <div class="lux-lines absolute inset-0" />
        <div class="lux-glow absolute left-[-10%] top-[-30%] size-[720px] rounded-full bg-[radial-gradient(circle,rgba(194,168,120,0.2),transparent_62%)]" />
      </div>

      <div class="mx-auto grid max-w-[1440px] gap-14 px-5 pb-20 pt-16 md:px-8 md:pt-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-16 lg:px-12 lg:pb-28 lg:pt-28">
        <div>
          <p class="hero-in lux-eyebrow text-lux-gold">Marketing Service</p>
          <h1 class="hero-in mt-8 break-keep text-[34px] font-semibold leading-[1.28] tracking-[-0.035em] sm:text-[46px] md:text-[60px] xl:text-[68px]" style="animation-delay: 120ms">
            <span class="block">뻔한 병원 마케팅은 여기까지.</span>
            <span class="block"><span class="lux-gold-text">마케팅</span>도 결국 <span class="lux-gold-text">감각</span>이니까.</span>
          </h1>
          <p class="hero-in mt-8 font-serif text-[22px] italic text-lux-ivory/50 md:text-[28px]" style="animation-delay: 220ms">
            All-in-One Medical Marketing Service
          </p>
          <p class="hero-in mt-6 max-w-[520px] break-keep text-[15px] leading-[1.9] text-lux-ivory/60 md:text-[17px]" style="animation-delay: 300ms">
            병원에 필요한 전문 마케팅 영역, 빠짐없이 준비되어 있습니다.<br class="hidden sm:block">
            트렌드를 선점하는 월드베스트가 기획부터 실행까지 한 팀으로 맡습니다.
          </p>
        </div>

        <ol class="hero-in grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-1" style="animation-delay: 260ms">
          <li v-for="(card, index) in cards" :key="card.en" class="border-b border-white/10 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6 lg:odd:border-r-0 lg:odd:pr-0 lg:even:pl-0">
            <a :href="`#service-${index + 1}`" class="group flex items-baseline gap-4 py-3.5 transition-colors hover:text-lux-gold">
              <span class="w-6 font-serif text-[13px] italic text-lux-gold/80">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="font-serif text-[19px] leading-none md:text-[21px]">{{ card.en }}</span>
              <span class="ml-auto text-[12px] text-lux-stone transition-colors group-hover:text-lux-gold">{{ card.short }}</span>
            </a>
          </li>
        </ol>
      </div>
    </section>

    <nav class="sticky top-[68px] z-40 border-b border-lux-black/10 bg-lux-paper/90 backdrop-blur-xl lg:top-[88px]" aria-label="서비스 바로가기">
      <div ref="chipNav" class="mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-5 py-3 [scrollbar-width:none] md:px-8 lg:justify-between lg:px-12 [&::-webkit-scrollbar]:hidden">
        <a
          v-for="(card, index) in cards"
          :key="card.short"
          :href="`#service-${index + 1}`"
          class="shrink-0 rounded-full px-4 py-2 text-[13px] tracking-[0.01em] transition-colors duration-300"
          :class="activeIndex === index ? 'bg-lux-black text-lux-ivory' : 'text-lux-black/55 hover:text-lux-black'"
        >
          {{ card.short }}
        </a>
      </div>
    </nav>

    <div class="mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
      <article
        v-for="(card, index) in cards"
        :id="`service-${index + 1}`"
        :key="card.en"
        ref="sectionRefs"
        class="grid scroll-mt-[140px] items-center gap-10 border-b border-lux-black/10 py-16 md:py-24 lg:scroll-mt-[160px] lg:grid-cols-2 lg:gap-20 lg:py-28"
      >
        <div v-reveal :class="index % 2 ? 'lg:order-2' : ''">
          <div class="flex items-end gap-4">
            <span class="font-serif text-[64px] leading-[0.8] text-lux-black md:text-[88px]">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="pb-1 font-serif text-[15px] italic text-lux-bronze md:text-[17px]">/ 09 · {{ card.en }}</span>
          </div>
          <h2 class="mt-8 whitespace-pre-line break-keep text-[26px] font-semibold leading-[1.38] tracking-[-0.03em] md:text-[38px]">{{ card.title }}</h2>
          <p class="mt-4 text-[15px] font-medium text-lux-bronze md:text-[17px]">{{ card.subtitle }}</p>
          <p class="mt-5 max-w-[560px] break-keep text-[15px] leading-[1.9] text-lux-black/60 md:text-[16px]">{{ card.body }}</p>

          <p class="mt-10 text-[11px] tracking-[0.3em] text-lux-black/45">WHAT WE DO</p>
          <ul class="mt-4 grid border-t border-lux-black/10 sm:grid-cols-2 sm:gap-x-8">
            <li v-for="item in card.scope" :key="item.title" class="flex gap-3 border-b border-lux-black/10 py-4">
              <span class="mt-[7px] size-1.5 shrink-0 rotate-45 bg-lux-bronze" />
              <div>
                <p class="text-[15px] font-semibold tracking-[-0.01em]">{{ item.title }}</p>
                <p class="mt-1 break-keep text-[13px] leading-[1.7] text-lux-black/55">{{ item.desc }}</p>
              </div>
            </li>
          </ul>

          <NuxtLink to="/#contact" class="group mt-8 inline-flex items-center gap-3 text-[14px] font-medium tracking-[0.04em]">
            <span class="border-b border-lux-black/30 pb-1 transition-colors group-hover:border-lux-bronze group-hover:text-lux-bronze">이 서비스 상담하기</span>
            <span class="flex size-9 items-center justify-center rounded-full border border-lux-black/20 transition-all duration-500 group-hover:border-lux-black group-hover:bg-lux-black group-hover:text-lux-ivory">
              <svg class="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </NuxtLink>
        </div>

        <div v-reveal="120" :class="index % 2 ? 'lg:order-1' : ''">
          <ProductServiceVisual :kind="card.kind" />
        </div>
      </article>
    </div>

    <section class="lux-grain relative isolate mt-20 overflow-hidden bg-lux-black px-5 py-20 text-center text-lux-ivory md:mt-28 md:px-8 md:py-28 lg:px-12 lg:py-36">
      <p class="pointer-events-none absolute inset-x-0 top-6 -z-10 select-none font-serif text-[80px] italic leading-none text-white/[0.04] md:text-[200px] lg:text-[280px]">Effect</p>
      <p v-reveal class="lux-eyebrow text-lux-gold">Effect</p>
      <h2 v-reveal class="mt-6 break-keep text-[26px] font-semibold leading-[1.4] tracking-[-0.03em] md:text-[46px]">
        마케팅을 <span class="lux-gold-text">월드베스트</span>에 맡기면<br>
        병원에 어떤 변화가 생길까요?
      </h2>
      <p v-reveal="80" class="mx-auto mt-6 max-w-[720px] break-keep text-[15px] leading-[1.9] text-lux-ivory/55 md:text-[18px]">
        여러 채널을 따로 관리할 때와 필요한 마케팅을 함께 운영할 때는 생각보다 큰 차이가 생깁니다.
      </p>
      <div class="mx-auto mt-14 grid max-w-[1200px] border-t border-white/10 text-left md:mt-20 lg:grid-cols-3">
        <article
          v-for="(item, index) in effects"
          :key="item.number"
          v-reveal="index * 90"
          class="border-b border-white/10 py-10 lg:px-10 lg:first:pl-0 lg:last:pr-0"
          :class="index < 2 ? 'lg:border-r' : ''"
        >
          <p class="flex items-center gap-3 text-[14px] text-lux-ivory/70"><span class="font-serif text-[15px] italic text-lux-gold">{{ item.number }}</span>{{ item.title }}</p>
          <p class="mt-6 font-serif text-[56px] leading-none text-lux-ivory md:text-[72px]">{{ item.value }}</p>
          <p class="mt-6 whitespace-pre-line break-keep text-[14px] leading-[1.85] text-lux-ivory/50 md:text-[15px]">{{ item.body }}</p>
        </article>
      </div>
      <p class="mt-14 min-h-[40px] text-[20px] font-semibold tracking-[-0.02em] sm:min-h-[56px] sm:text-[28px] md:text-[40px]" aria-live="polite">
        {{ typed }}<span class="ml-1 inline-block h-[1em] w-px translate-y-[0.1em] animate-caret bg-lux-gold align-middle" />
      </p>
    </section>

    <section class="px-5 py-20 md:px-8 md:py-28 lg:px-12">
      <div class="mx-auto grid max-w-[1440px] items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div v-reveal>
          <p class="lux-eyebrow text-lux-bronze">Partnership</p>
          <h2 class="mt-6 break-keep text-[28px] font-semibold leading-[1.35] tracking-[-0.03em] md:text-[52px]">
            병원 마케팅의 모든 과정을<br>
            <span class="text-lux-bronze">함께하고싶어요!</span>
          </h2>
          <p class="mt-6 text-[15px] leading-[1.9] text-lux-black/60 md:text-[18px]">
            여러 업체가 아닌 하나의 파트너로.<br>
            트렌디한 마케팅을 선도합니다.
          </p>
        </div>
        <NuxtLink
          to="/#contact"
          class="group inline-flex items-center justify-center gap-3 rounded-full bg-lux-black px-10 py-5 text-[16px] font-medium tracking-[0.04em] text-lux-ivory transition-colors duration-500 hover:bg-lux-bronze"
        >
          문의하기
          <svg class="size-4 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
