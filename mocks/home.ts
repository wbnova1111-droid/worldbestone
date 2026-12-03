import type { HomeContent } from '~/types/home';

const asset = (name: string) => `/images/home-figma/${name}`;

export const homeMock: HomeContent = {
  navbar: {
    logoSrc: '/images/brand/wb-logo-light.png',
    wordmark: 'WORLD BEST',
    tagline: '병의원 올인원 마케팅',
    navItems: [
      { label: '회사 소개', href: '/company' },
      { label: '마케팅 서비스', href: '/products' },
    ],
    ctaLabel: '문의하기',
    ctaHref: '#contact',
  },
  hero: {
    eyebrow: '병의원에 필요한 모든 영역, 올인원 마케팅 실행사',
    titleLines: ['병원에 필요한 모든 마케팅,', '월드베스트 한 곳에서.'],
    titleEmphasis: '월드베스트',
    description:
      '네이버 플레이스·블로그·SNS·유튜브·홈페이지부터 AI 검색(GEO·AEO)까지.\n여러 업체에 나눠 맡기던 마케팅을 하나의 팀이 기획하고 직접 실행합니다.',
    primaryCta: { label: '무료 상담 신청', href: '#contact' },
    secondaryCta: { label: '마케팅 서비스 보기', href: '/products' },
    badges: [
      { value: '9개', label: '마케팅 채널 통합 운영' },
      { value: '1개월', label: '단위 부담 없는 계약' },
      { value: '1영업일', label: '이내 담당자 회신' },
    ],
  },
  marquee: [
    { lines: ['GEO · AEO', '최적화'], icons: [asset('marquee/geo-icon.png'), asset('marquee/aeo-icon.png')] },
    { lines: ['병원 맞춤', '소프트웨어 개발'], icons: [asset('marquee/software.png')], iconContain: true },
    { lines: ['병원 맞춤', '홈페이지 제작'], icons: [asset('marquee/homepage.png')] },
    { lines: ['네이버 플레이스', '지도 상위노출'], icons: [asset('marquee/place.png')] },
    { lines: ['네이버 브랜딩', '블로그 대행'], icons: [asset('marquee/blog.png')] },
    { lines: ['유튜브', '기획 · 촬영 · 편집'], icons: [asset('marquee/youtube.png')] },
    { lines: ['SNS', '콘텐츠 관리 및 운영'], icons: [asset('marquee/sns.png'), asset('marquee/sns-2.png')] },
    { lines: ['메디컬플랫폼', '입점 · 관리'], icons: [asset('marquee/medical-1.png'), asset('marquee/medical-2.png'), asset('marquee/medical-3.png')] },
    { lines: ['온 · 오프라인', '디자인'], icons: [asset('marquee/ad.png')] },
  ],
  services: {
    eyebrow: 'ALL-IN-ONE SERVICE',
    title: '병원 마케팅에 필요한 9가지 영역,\n빠짐없이 한 팀이 맡습니다',
    description: '채널마다 업체를 따로 찾을 필요 없이, 병원 상황에 맞는 조합으로 설계하고 운영합니다.',
    moreLabel: '서비스 자세히 보기',
    moreHref: '/products',
    items: [
      {
        title: 'GEO · AEO 최적화',
        description: 'ChatGPT·Gemini 등 AI 검색이 참고할 수 있도록 병원 정보를 구조화합니다.',
        tags: ['AI 검색 대응', '정보 구조화'],
        iconSrc: asset('marquee/geo-icon.png'),
      },
      {
        title: '네이버 플레이스',
        description: '지역 검색에서 먼저 보이도록 병원 정보·리뷰·키워드를 관리합니다.',
        tags: ['플레이스 SEO', '리뷰 관리'],
        iconSrc: asset('marquee/place.png'),
      },
      {
        title: '브랜딩 블로그',
        description: '환자가 실제로 궁금해하는 주제로 병원의 전문성을 콘텐츠로 쌓습니다.',
        tags: ['키워드 분석', '원고 작성'],
        iconSrc: asset('marquee/blog.png'),
      },
      {
        title: 'SNS 운영',
        description: '의료진·공간·일상까지 병원만의 분위기를 보여주는 콘텐츠를 운영합니다.',
        tags: ['피드 디자인', '릴스·메타 광고'],
        iconSrc: asset('marquee/sns.png'),
      },
      {
        title: '유튜브 제작',
        description: '주제 선정부터 방문 촬영, 편집, 업로드, 채널 관리까지 진행합니다.',
        tags: ['방문 촬영', '채널 운영'],
        iconSrc: asset('marquee/youtube.png'),
      },
      {
        title: '프리미엄 홈페이지',
        description: '상담·예약으로 이어지는 맞춤 홈페이지와 관리자 페이지를 제작합니다.',
        tags: ['맞춤 디자인', 'CRM 연동'],
        iconSrc: asset('marquee/homepage.png'),
      },
      {
        title: '메디컬 플랫폼',
        description: '진료 특성에 맞는 플랫폼 입점부터 이벤트·상세페이지까지 관리합니다.',
        tags: ['플랫폼 입점', '이벤트 등록'],
        iconSrc: asset('marquee/medical-1.png'),
      },
      {
        title: '온·오프라인 디자인',
        description: '광고 소재부터 배너·리플렛·옥외광고까지 하나의 브랜드로 제작합니다.',
        tags: ['광고 디자인', '인쇄물'],
        iconSrc: asset('marquee/ad.png'),
      },
      {
        title: '맞춤 소프트웨어',
        description: '재고·직원 스케줄 등 병원 업무에 맞춘 관리 기능을 직접 개발합니다.',
        tags: ['재고 관리', '기능 개발'],
        iconSrc: asset('marquee/software.png'),
        iconContain: true,
      },
    ],
  },
  aboutIntro: {
    eyebrow: 'WHY WORLD BEST',
    title: '맡기고 끝나는 대행사가 아니라,\n함께 운영하는 파트너',
    description: '여러 업체를 관리하느라 쓰던 시간과 비용을, 병원의 성장에 다시 씁니다.',
  },
  about: [
    {
      title: '시간은 아끼고',
      lines: ['업체마다 반복해서 설명하고', '요청사항을 전달할 필요 없이', '한 곳에서 빠르게', '소통해보세요.'],
      emphasis: ['한 곳에서 빠르게'],
      tone: 'teal',
    },
    {
      title: '성과는 더 크고',
      lines: ['병원에 필요한 모든 영역을', '일관된 메시지로', '통합 관리하여 마케팅 성과를', '극대화시킵니다.'],
      emphasis: ['마케팅 성과를', '극대화'],
      tone: 'black',
    },
    {
      title: '효율을 높이는',
      lines: ['여러 업체를 각각 계약하고', '관리하는 비용을 줄여', '마케팅 예산을 더 효율적으로', '사용할 수 있습니다.'],
      emphasis: ['마케팅 예산을 더 효율적'],
      tone: 'teal',
    },
    {
      title: '인하우스처럼\n함께하는 파트너십',
      lines: ['병원의 성장을 목표로 하고', '인하우스보다 가까이,', '한 번 맡기고 끝이 아닌,', '함께 고민하고 성장하는', '든든한 파트너입니다.'],
      emphasis: ['든든한 파트너'],
      tone: 'black',
    },
  ],
  aiSearch: {
    eyebrow: 'AI SEARCH · GEO · AEO',
    titleLines: ['이제 환자는', 'AI에게 병원을 묻습니다'],
    description:
      'AI는 홈페이지·블로그·플레이스에 쌓인 병원 정보를 근거로 답합니다.\n흩어진 정보를 정리해 AI 답변에서도 우리 병원이 참고되도록 준비합니다.',
    points: [
      { title: '정보 구조화', description: '진료과목·위치·진료시간 등 핵심 정보를 AI가 읽기 쉬운 구조로 정리합니다.' },
      { title: '질문형 콘텐츠', description: '환자가 실제로 묻는 질문에 답하는 블로그·FAQ 콘텐츠를 설계합니다.' },
      { title: '채널 일관성', description: '홈페이지·플레이스·블로그의 정보를 하나의 메시지로 맞춥니다.' },
    ],
    question: '일산에 야간 진료하는 피부과 추천해줘',
    answer: '공식 홈페이지와 블로그, 네이버 플레이스에 정리된 진료시간·진료과목 정보를 바탕으로 조건에 맞는 병원을 안내해 드릴게요.',
    sources: ['공식 홈페이지', '네이버 플레이스', '병원 블로그'],
    ctaLabel: 'GEO · AEO 서비스 보기',
    ctaHref: '/products',
  },
  pain: {
    titleLines: ['수정 한 번 요청할 때마다', '추가 비용부터 걱정하고 계신가요?'],
    body: '배너 문구 하나, 디자인 수정 하나, 콘텐츠 방향 변경 하나에도\n추가 견적을 고민하고 확인해야 한다면 마케팅은 점점 느려질 수밖에 없습니다.',
    partnerPrefix: '월드베스트는 단순 제작 대행이 아니라',
    partnerEmphasis: '병원과 함께 운영하는 마케팅 파트너를 지향',
    partnerSuffix: '합니다.',
    points: [
      {
        title: '요청은 더 편하게',
        description: '작은 수정 하나에도 비용부터 고민하지 않도록.',
        iconSrc: asset('pain/request.png'),
      },
      {
        title: '피드백은 더 빠르게',
        description: '병원의 의견을 바로 반영해 기다림을 최소화.',
        iconSrc: asset('pain/feedback.png'),
      },
      {
        title: '제안은 더 자유롭게',
        description: '“이것도 가능한가요?” 망설이지 않고 편하게.',
        iconSrc: asset('pain/suggest.png'),
      },
      {
        title: '운영은 더 유연하게',
        description: '수시로 바뀌는 내부 이벤트에 맞춰 더욱 발빠르게.',
        iconSrc: asset('pain/operate.png'),
      },
    ],
  },
  process: {
    title: '체계적인 마케팅 프로세스',
    subtitle: '하나부터 열까지. 병원의 상황을 분석하고, 맞춤 솔루션을 제공합니다.',
    steps: [
      {
        number: '01',
        ko: '병원 분석',
        en: 'Hospital Analysis',
        summary: '병원의 운영 상태와 유입 경로, 경쟁 상권을 분석합니다',
        detail:
          '마케팅을 시작하기 전 병원과 상권, 경쟁 병원부터 꼼꼼하게 살펴봐요. 현재 운영 중인 방향과 검색 환경까지 분석해 우리 병원만의 강점을 찾아냅니다.',
        imageSrc: asset('process/step-1.png'),
      },
      {
        number: '02',
        ko: '전략 설계',
        en: 'Strategy Design',
        summary: '병원에 맞는 마케팅 전략을 설계합니다',
        detail: '병원의 핵심 진료 · 시술과 지역 특성, 병원의 강점을 바탕으로 마케팅 우선순위와 방향을 설정합니다.',
        imageSrc: asset('process/step-2.png'),
      },
      {
        number: '03',
        ko: '기획 실행',
        en: 'Planning & Execution',
        summary: '맞춤 컨텐츠를 기획하고 직접 실행합니다',
        detail:
          '좋은 기획도 그대로 실행되지 않으면 의미가 없어요. 콘텐츠 제작, 디자인, 촬영, 영상 편집, 광고 집행, 채널 운영까지 기획한 전략을 직접 실행합니다.',
        imageSrc: asset('process/step-3.png'),
      },
      {
        number: '04',
        ko: '성과 분석',
        en: 'Performance Analysis',
        summary: '광고와 콘텐츠의 성과를 데이터로 확인합니다',
        detail: '유입·문의·예약·전환 데이터를 바탕으로 효과적인 채널과 개선이 필요한 지점을 명확하게 구분합니다.',
        imageSrc: asset('process/step-4.png'),
      },
      {
        number: '05',
        ko: '지속 개선',
        en: 'Improvement',
        summary: '분석한 결과를 다시 실행에 반영합니다',
        detail: '병원의 운영 현황과 마케팅 성과를 바탕으로 효율이 낮은 부분은 보완하고, 효과가 검증된 방향은 더욱 강화합니다.',
        imageSrc: asset('process/step-5.png'),
      },
    ],
  },
  contact: {
    title: '문의를 남겨주세요',
    description: '병원마케팅, 어디서부터 시작해야 할지 고민이신가요?\n간단한 문의를 남겨주시면 병원 상황에 맞는 방향을 제안해드립니다.',
    logoSrc: asset('contact-logo.svg'),
    formTitle: '월드베스트 마케팅 문의하기',
    formSubtitle: '평균 1 영업일 이내 담당자가 회신드립니다.',
    hospitalName: { label: '병원명', placeholder: '병원명을 입력해주세요', type: 'text', required: true },
    name: { label: '성함', placeholder: '예: 홍길동', type: 'text', required: true },
    phone: { label: '휴대전화번호', placeholder: '010-0000-0000', type: 'tel', required: true },
    source: {
      label: '월드베스트를 알게 된 경로',
      optionalHint: '(선택)',
      placeholder: '경로를 선택해주세요',
      type: 'select',
      options: ['네이버 검색', '지인 소개', '블로그', '인스타그램', '유튜브', '기타'],
    },
    submitLabel: '상담 신청하기',
  },
  faq: {
    titleLines: ['원장님들이', '자주 묻는 질문 FAQ'],
    prompt: '더 궁금하신게 있으신가요? 문의 주시면 자세한 상담 도와드리겠습니다.',
    items: [
      {
        question: '병·의원 마케팅만 전문적으로 하시나요? 어떤 서비스에서 차이가 있나요?',
        answer:
          '네, 맞습니다. 저희 월드베스트는 병의원 전문 마케팅 회사로, 병의원에 필요한 모든 마케팅 서비스를 제공하려고 노력하며 항상 트렌드에 맞춰 성장하고 지속적으로 발전하고 있습니다.',
      },
      {
        question: '계약 기간이 어떻게 되나요?',
        answer: '계약 기간은 기본 1개월 계약으로 진행합니다.',
      },
      {
        question: '비용은 어느 정도인가요?',
        answer: '경쟁 강도, 위치에 따라 차이가 발생합니다. 문의 주시면 자세한 상담 도와드리겠습니다.',
      },
      {
        question: '필요한 서비스만 선택하여 진행할 수도 있나요?',
        answer: '물론입니다. 다만 마케팅 관점에서 필요해 보이시는 건 추천해 드릴 수는 있습니다.',
      },
      {
        question: '이미 인하우스 마케팅 담당자가 있어도 이용할 수 있나요?',
        answer: '네. 저희는 인하우스 이상의 파트너가 되는 것이 목표이며, 단순 바이럴이 아닌 상위노출과 전문적인 부분만 함께 맞춰 나가셔도 됩니다.',
      },
    ],
  },
  ctaBanner: {
    titleLines: ['우리 병원에 맞는 마케팅,', '지금 무료로 진단받아 보세요'],
    description: '병원 상황과 경쟁 환경을 살펴보고, 꼭 필요한 채널부터 제안해 드립니다.',
    buttonLabel: '무료 상담 신청',
    href: '#contact',
    phoneLabel: '010-4492-3816',
    phoneHref: 'tel:010-4492-3816',
  },
  floatDock: {
    items: [
      {
        label: '24시간 전화 상담',
        href: 'tel:010-4492-3816',
        iconSrc: asset('float/phone.png'),
      },
      {
        label: '1:1 카톡 문의',
        href: 'https://open.kakao.com/o/sqLSGEoi',
        iconSrc: asset('float/kakao.png'),
        external: true,
      },
      {
        label: '인스타그램',
        href: 'https://www.instagram.com/worldbest_marketingagency/',
        iconSrc: asset('float/instagram.png'),
        external: true,
      },
    ],
  },
  footer: {
    logoSrc: '/images/brand/wb-logo-light.png',
    brandName: 'WORLDBEST',
    brandSub: 'Marketing Agency',
    slogan: '병원 성장을 함께 만드는 올인원 마케팅 파트너',
    companyLines: [
      '상호: 월드베스트',
      '대표: 임원빈',
      '주소: 경기도 고양시 일산동구 호수로 646-30',
      '이메일: wbnova@naver.com',
      '사업자등록번호: 192-67-00786',
      '© 2025 월드베스트. All rights reserved.',
    ],
  },
};
