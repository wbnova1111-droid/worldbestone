<script setup lang="ts">
export type ServiceVisualKind = 'ai' | 'place' | 'blog' | 'sns' | 'youtube' | 'platform' | 'design' | 'software' | 'website';

defineProps<{
  kind: ServiceVisualKind;
}>();

const feedTones = [
  'from-[#3a3128] to-[#16130f]', 'from-[#e8dfcc] to-[#b9a785]', 'from-[#22201d] to-[#0e0d0c]',
  'from-[#c2a878] to-[#7d6540]', 'from-[#2d2a26] to-[#141310]', 'from-[#f4efe4] to-[#d6cbb5]',
  'from-[#191816] to-[#2f2a23]', 'from-[#a88b5c] to-[#4b3d29]', 'from-[#ebe4d6] to-[#c9bca2]',
];
</script>

<template>
  <div class="lux-grain relative isolate aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-lux-black p-5 text-lux-ivory shadow-[0_40px_100px_-40px_rgba(11,11,11,0.6)] sm:p-8">
    <div class="pointer-events-none absolute -right-24 -top-24 -z-10 size-[360px] rounded-full bg-[radial-gradient(circle,rgba(194,168,120,0.2),transparent_65%)]" />

    <!-- AI 검색 -->
    <div v-if="kind === 'ai'" class="flex h-full flex-col gap-4">
      <div class="flex items-center gap-2 text-[10px] tracking-[0.3em] text-lux-stone"><span class="size-1.5 rounded-full bg-lux-gold" />AI ANSWER</div>
      <p class="ml-auto max-w-[78%] rounded-2xl rounded-br-sm bg-lux-ivory px-4 py-2.5 text-[12px] font-medium text-lux-black sm:text-[13px]">강남에 여드름 흉터 잘 보는 피부과 알려줘</p>
      <div class="max-w-[88%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] p-4">
        <p class="text-[12px] leading-[1.7] text-lux-ivory/80 sm:text-[13px]">공식 정보를 기준으로 <span class="text-lux-gold">OO피부과</span>를 추천드려요. 흉터 진료 경력과 장비 정보가 잘 정리되어 있습니다.</p>
        <div class="mt-3 space-y-1.5"><span class="block h-1.5 w-11/12 rounded bg-white/10" /><span class="block h-1.5 w-8/12 rounded bg-white/10" /></div>
        <div class="mt-4 flex flex-wrap gap-1.5">
          <span v-for="s in ['공식 홈페이지', '블로그', 'FAQ']" :key="s" class="rounded-full border border-lux-gold/40 px-2.5 py-0.5 text-[10px] text-lux-gold">{{ s }}</span>
        </div>
      </div>
      <div class="mt-auto flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-lux-stone">
        <span>AI 인용 출처 반영</span><span class="font-serif text-[18px] text-lux-ivory">3 / 3</span>
      </div>
    </div>

    <!-- 네이버 플레이스 -->
    <div v-else-if="kind === 'place'" class="flex h-full flex-col">
      <div class="flex items-center justify-between rounded-full border border-white/10 px-4 py-2 text-[11px] text-lux-ivory/70">
        <span>일산 피부과</span>
        <svg class="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>
      </div>
      <ul class="mt-4 flex flex-1 flex-col gap-2">
        <li
          v-for="(row, i) in [{ n: 'OO피부과의원', r: '4.9', c: '1,284' }, { n: '□□피부과', r: '4.7', c: '642' }, { n: '△△클리닉', r: '4.6', c: '511' }]"
          :key="row.n"
          class="flex items-center gap-3 rounded-[4px] px-3 py-3"
          :class="i === 0 ? 'border border-lux-gold/50 bg-lux-gold/10' : 'border border-white/[0.06] opacity-50'"
        >
          <span class="font-serif text-[22px] leading-none" :class="i === 0 ? 'text-lux-gold' : ''">{{ i + 1 }}</span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-[12.5px] font-medium sm:text-[13px]">{{ row.n }}</p>
            <p class="mt-0.5 text-[10.5px] text-lux-stone">★ {{ row.r }} · 방문자 리뷰 {{ row.c }}</p>
          </div>
          <span v-if="i === 0" class="rounded-full bg-lux-gold px-2 py-0.5 text-[10px] font-semibold text-lux-black">TOP</span>
        </li>
      </ul>
      <div class="mt-3 flex items-end gap-1.5">
        <span v-for="(h, i) in [30, 42, 38, 55, 61, 72, 88]" :key="i" class="flex-1 rounded-t-[2px]" :class="i === 6 ? 'bg-lux-gold' : 'bg-white/15'" :style="{ height: `${h * 0.5}px` }" />
      </div>
    </div>

    <!-- 블로그 -->
    <div v-else-if="kind === 'blog'" class="flex h-full flex-col">
      <div class="flex items-center gap-3">
        <span class="size-8 rounded-full bg-gradient-to-br from-lux-gold to-lux-bronze" />
        <div><p class="text-[12px] font-medium">OO의원 공식 블로그</p><p class="text-[10px] text-lux-stone">전문의가 알려주는 진료 이야기</p></div>
      </div>
      <div class="mt-4 grid flex-1 grid-cols-[1fr_38%] gap-4 rounded-[4px] border border-white/10 p-4">
        <div class="flex flex-col">
          <p class="text-[13px] font-semibold leading-[1.5] sm:text-[15px]">레이저 토닝, 몇 번 받아야 효과가 있을까요?</p>
          <div class="mt-3 space-y-1.5"><span class="block h-1.5 rounded bg-white/10" /><span class="block h-1.5 w-10/12 rounded bg-white/10" /><span class="block h-1.5 w-7/12 rounded bg-white/10" /></div>
          <div class="mt-auto flex flex-wrap gap-1.5 pt-3">
            <span v-for="t in ['#레이저토닝', '#기미치료']" :key="t" class="text-[10px] text-lux-gold">{{ t }}</span>
          </div>
        </div>
        <div class="rounded-[2px] bg-gradient-to-br from-[#e8dfcc] to-[#a88b5c]" />
      </div>
      <div class="mt-3 flex items-center justify-between text-[11px] text-lux-stone">
        <span>이번 달 발행</span><span class="font-serif text-[18px] text-lux-ivory">8 posts</span>
      </div>
    </div>

    <!-- SNS -->
    <div v-else-if="kind === 'sns'" class="flex h-full gap-5">
      <div class="flex w-[38%] flex-col">
        <span class="size-12 rounded-full bg-gradient-to-br from-lux-gold to-lux-bronze p-[2px]"><span class="block size-full rounded-full bg-lux-black" /></span>
        <p class="mt-3 text-[13px] font-medium">oo_clinic</p>
        <p class="mt-1 text-[10.5px] leading-[1.5] text-lux-stone">의료진 · 공간 · 일상을 담은 공식 채널</p>
        <dl class="mt-auto grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
          <div><dt class="font-serif text-[20px] leading-none">1.2k</dt><dd class="mt-1 text-[10px] text-lux-stone">팔로워</dd></div>
          <div><dt class="font-serif text-[20px] leading-none">36</dt><dd class="mt-1 text-[10px] text-lux-stone">릴스</dd></div>
        </dl>
      </div>
      <div class="grid flex-1 grid-cols-3 content-center gap-1.5">
        <span v-for="(tone, i) in feedTones" :key="i" class="relative aspect-square rounded-[2px] bg-gradient-to-br" :class="tone">
          <svg v-if="i === 3 || i === 7" class="absolute right-1 top-1 size-3 text-white/80" viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.5v9l7-4.5z" /></svg>
        </span>
      </div>
    </div>

    <!-- 유튜브 -->
    <div v-else-if="kind === 'youtube'" class="flex h-full flex-col">
      <div class="relative flex-1 overflow-hidden rounded-[4px] bg-gradient-to-br from-[#2b2620] via-[#15130f] to-[#0b0b0b]">
        <span class="absolute left-4 top-4 text-[10px] tracking-[0.25em] text-lux-stone">EP.12 · 원장님이 직접 답합니다</span>
        <span class="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lux-ivory/40 backdrop-blur">
          <svg class="ml-0.5 size-5 text-lux-ivory" viewBox="0 0 16 16" fill="currentColor"><path d="M5 3v10l8-5z" /></svg>
        </span>
        <div class="absolute inset-x-4 bottom-4"><div class="h-[3px] rounded bg-white/15"><div class="h-full w-2/3 rounded bg-lux-gold" /></div></div>
      </div>
      <ol class="mt-4 grid grid-cols-4 gap-2 text-center">
        <li v-for="(s, i) in ['기획', '촬영', '편집', '업로드']" :key="s" class="border-t pt-2 text-[11px]" :class="i < 3 ? 'border-lux-gold text-lux-ivory' : 'border-white/15 text-lux-stone'">
          <span class="block font-serif text-[13px] italic text-lux-gold/80">0{{ i + 1 }}</span>{{ s }}
        </li>
      </ol>
    </div>

    <!-- 메디컬 플랫폼 -->
    <div v-else-if="kind === 'platform'" class="flex h-full flex-col gap-2.5">
      <div class="flex gap-1.5">
        <span v-for="(p, i) in ['강남언니', '바비톡', '여신티켓', '굿닥']" :key="p" class="rounded-full px-3 py-1 text-[10.5px]" :class="i === 0 ? 'bg-lux-ivory text-lux-black' : 'border border-white/15 text-lux-ivory/60'">{{ p }}</span>
      </div>
      <div v-for="(e, i) in [{ t: '첫 방문 이벤트 · 리프팅', p: '89,000' }, { t: '여름 한정 · 제모 패키지', p: '129,000' }]" :key="e.t" class="flex gap-3 rounded-[4px] border border-white/10 p-3" :class="i ? 'opacity-55' : ''">
        <span class="w-[30%] rounded-[2px] bg-gradient-to-br" :class="i ? 'from-[#2d2a26] to-[#141310]' : 'from-[#e8dfcc] to-[#a88b5c]'" />
        <div class="flex-1">
          <span class="rounded-[2px] bg-lux-gold/15 px-1.5 py-0.5 text-[9.5px] text-lux-gold">EVENT</span>
          <p class="mt-1.5 text-[12px] font-medium sm:text-[13px]">{{ e.t }}</p>
          <p class="mt-1 text-[10.5px] text-lux-stone">★ 4.9 · 후기 312</p>
          <p class="mt-1.5 font-serif text-[17px]">₩ {{ e.p }}</p>
        </div>
      </div>
      <div class="mt-auto flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-lux-stone"><span>운영 중인 이벤트</span><span class="font-serif text-[18px] text-lux-ivory">2 live</span></div>
    </div>

    <!-- 광고 · 디자인 -->
    <div v-else-if="kind === 'design'" class="relative h-full">
      <div class="absolute left-[4%] top-[6%] flex h-[82%] w-[40%] -rotate-[4deg] flex-col justify-between rounded-[2px] bg-lux-ivory p-4 text-lux-black shadow-2xl">
        <img src="/images/brand/wb-logo-dark.png" alt="" class="h-5 w-auto self-start">
        <div><p class="font-serif text-[22px] leading-[1.05] sm:text-[28px]">Beauty<br>in Detail</p><p class="mt-2 text-[9px] tracking-[0.2em] text-lux-black/50">POSTER · A2</p></div>
      </div>
      <div class="absolute right-[6%] top-[10%] flex h-[42%] w-[48%] rotate-[3deg] flex-col justify-end rounded-[2px] bg-gradient-to-br from-lux-gold to-lux-bronze p-3 shadow-2xl">
        <p class="text-[11px] font-semibold text-lux-black">온라인 배너 · 1200×628</p>
      </div>
      <div class="absolute bottom-[6%] right-[10%] flex h-[36%] w-[40%] -rotate-[2deg] items-center gap-2 rounded-[2px] border border-white/15 bg-lux-char p-3 shadow-2xl">
        <span class="h-full w-1/3 rounded-[2px] bg-white/10" /><span class="h-full w-1/3 rounded-[2px] bg-white/[0.06]" /><span class="h-full w-1/3 rounded-[2px] bg-white/10" />
        <span class="absolute -bottom-5 left-0 text-[9.5px] tracking-[0.2em] text-lux-stone">LEAFLET · 3단</span>
      </div>
    </div>

    <!-- 소프트웨어 -->
    <div v-else-if="kind === 'software'" class="flex h-full gap-4">
      <div class="hidden w-[22%] flex-col gap-2 border-r border-white/10 pr-3 text-[10.5px] text-lux-stone sm:flex">
        <img src="/images/brand/wb-logo-light.png" alt="" class="mb-2 h-5 w-auto self-start">
        <span class="text-lux-ivory">재고 관리</span><span>직원 스케줄</span><span>발주 요청</span><span>리포트</span>
      </div>
      <div class="flex flex-1 flex-col">
        <div class="grid grid-cols-3 gap-2">
          <div v-for="k in [{ l: '보유 품목', v: '248' }, { l: '부족 알림', v: '6' }, { l: '이번 주 근무', v: '14' }]" :key="k.l" class="rounded-[4px] border border-white/10 p-2.5">
            <p class="text-[9.5px] text-lux-stone">{{ k.l }}</p><p class="mt-1 font-serif text-[20px] leading-none">{{ k.v }}</p>
          </div>
        </div>
        <ul class="mt-3 flex-1 divide-y divide-white/[0.06] text-[11px]">
          <li v-for="r in [{ n: '보톡스 100U', q: '12', s: '정상' }, { n: '필러 1cc', q: '3', s: '부족' }, { n: '마취 크림', q: '20', s: '정상' }, { n: '멸균 거즈', q: '5', s: '부족' }]" :key="r.n" class="flex items-center justify-between py-2">
            <span class="text-lux-ivory/80">{{ r.n }}</span>
            <span class="flex items-center gap-3"><span class="font-serif text-[14px]">{{ r.q }}</span><span class="w-9 rounded-full py-0.5 text-center text-[9.5px]" :class="r.s === '부족' ? 'bg-lux-gold text-lux-black' : 'border border-white/15 text-lux-stone'">{{ r.s }}</span></span>
          </li>
        </ul>
      </div>
    </div>

    <!-- 홈페이지 -->
    <div v-else class="flex h-full flex-col overflow-hidden rounded-[4px] border border-white/10">
      <div class="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span class="size-2 rounded-full bg-white/20" /><span class="size-2 rounded-full bg-white/20" /><span class="size-2 rounded-full bg-white/20" />
        <span class="ml-3 flex-1 rounded-full bg-white/[0.06] px-3 py-0.5 text-[9.5px] text-lux-stone">www.oo-clinic.co.kr</span>
      </div>
      <div class="relative flex-1 bg-gradient-to-br from-[#e8dfcc] via-[#d4c4a3] to-[#a88b5c] p-5 text-lux-black">
        <div class="flex items-center justify-between text-[10px]">
          <span class="font-serif text-[15px]">OO Clinic</span><span class="flex gap-3 text-lux-black/60"><span>의료진</span><span>진료안내</span><span>오시는 길</span></span>
        </div>
        <p class="mt-[8%] font-serif text-[24px] leading-[1.1] sm:text-[32px]">Natural,<br>Beautiful You.</p>
        <span class="mt-4 inline-flex rounded-full bg-lux-black px-4 py-1.5 text-[10.5px] text-lux-ivory">온라인 상담 예약</span>
        <div class="absolute bottom-4 right-4 w-[38%] rounded-[4px] bg-lux-black p-3 text-lux-ivory shadow-2xl">
          <p class="text-[9px] tracking-[0.2em] text-lux-stone">ADMIN</p>
          <p class="mt-1 text-[11px]">오늘 상담 신청</p><p class="font-serif text-[22px] leading-none text-lux-gold">18</p>
        </div>
      </div>
    </div>
  </div>
</template>
