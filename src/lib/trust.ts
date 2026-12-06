// 신뢰 정보 단일 출처 — 등록·수상·언론 보도·함께한 곳·프로그램 성과.
// /program · /business 가 같은 값을 쓴다. 사실 확인된 것만 넣는다.

/**
 * 글루밍 소식 — 수상·선정·등록·보도를 한 목록에 최신순으로. Credentials.astro 가 매거진 목록처럼 그린다.
 * 원문이 있는 항목은 회사 매거진(glumate.co.kr/magazine) 또는 기사 원문으로 연결한다(본문·사진은 가져오지 않는다).
 * 사실 확인된 것만 넣는다.
 */
export type NewsKind = '수상' | '선정' | '등록' | '보도';
export const news: {
  kind: NewsKind;
  date?: string;
  org: string;
  title: string;
  summary: string;
  url?: string;
}[] = [
  {
    kind: '수상',
    date: '2026.11.27',
    org: '(사)한국창업학회',
    title: '창업아이디어경진대회(전국) 최우수상',
    summary: '2026 추계학술대회 창업아이디어경진대회에서 글루밍 아이디어로 최우수상을 받았어요.',
    url: 'https://glumate.co.kr/magazine/kase-idea-award/',
  },
  {
    kind: '보도',
    date: '2026.11.10',
    org: '스타트업타임즈',
    title: '글루메이트, ‘장대 웰니스 메이커스’ 대상 수상…혈당 체험 프로그램 전개',
    summary: '대상 수상과 시민 혈당 체험 프로그램 소식이 기사로 실렸어요.',
    url: 'https://www.startuptimes.kr/article/%EA%B8%80%EB%A3%A8%EB%A9%94%EC%9D%B4%ED%8A%B8-%EC%9E%A5%EB%8C%80-%EC%9B%B0%EB%8B%88%EC%8A%A4-%EB%A9%94%EC%9D%B4%EC%BB%A4%EC%8A%A4-%EB%8C%80%EC%83%81-%EC%88%98%EC%83%81%ED%98%88%EB%8B%B9-%EC%B2%B4%ED%97%98-%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%A8-%EC%A0%84%EA%B0%9C',
  },
  {
    kind: '선정',
    date: '2026.11.09',
    org: '충남대학교 소프트웨어중심대학사업단',
    title: '2026년 CNU SW우수창업기업 선정',
    summary: '글루밍을 만드는 글루메이트가 SW우수창업기업으로 선정됐어요.',
    url: 'https://glumate.co.kr/magazine/cnu-sw-startup/',
  },
  {
    kind: '수상',
    date: '2026.10.17',
    org: '대전광역시',
    title: '장대 웰니스 메이커스 프로그램 대상',
    summary: '대전광역시장상을 받고, 이어서 장대동 상인·주민과 혈당 체험을 함께했어요.',
    url: 'https://glumate.co.kr/magazine/jangdae-wellness-makers/',
  },
  {
    kind: '등록',
    org: '국민건강보험공단',
    title: '당뇨병 관리기기 준요양기관 등록업소',
    summary: '국민건강보험공단에 당뇨병 관리기기 준요양기관으로 등록되어 있어요.',
  },
];

/** 회사 매거진 전체 목록 */
export const magazineUrl = 'https://glumate.co.kr/magazine/';

/**
 * 지식재산 — 상패 아래 한 줄로 작게. '출원'과 '등록'을 섞지 않는다 (출원은 아직 심사 중).
 * 등록되면 kind 를 '등록'으로 옮긴다.
 */
export const ipSummary = [
  { kind: '출원', label: '특허', count: 3 },
  { kind: '출원', label: '상표', count: 3 },
  { kind: '출원', label: '디자인', count: 2 },
  { kind: '등록', label: '저작권', count: 4 },
];

/**
 * 글루밍과 함께한 곳. 관계(role)를 반드시 함께 표시한다 —
 * 모든 곳을 "도입 고객"으로 읽히게 묶지 않기 위해서다.
 * 지금은 /business 에 노출하지 않는다(초기엔 빼고 진행). 다시 노출할 땐 섹션만 되살린다.
 * 로고는 각 기관의 사용 허락을 받은 뒤 src/assets 에 넣어 교체한다.
 */
export const partners = [
  { name: '대전광역시', role: '웰니스 프로그램 운영' },
  { name: '(주)프리너', role: '대표·임직원 사용' },
  { name: '(주)아이센스', role: '개발 파트너십' },
  { name: '중소벤처기업진흥공단', role: '청년창업사관학교 선정' },
  { name: '(주)넥시클', role: 'MOU 체결' },
];

/**
 * 장대 웰니스 메이커스 혈당관리 프로그램 성과.
 * ⚠️ 측정·집계가 확인되기 전까지 verified: false 로 둔다.
 *    false 이면 /business 성과 섹션은 개발 서버(npm run dev)에서만 보이고 배포 빌드에는 나오지 않는다.
 *    실제 값과 대상·기간·측정 방법(note)을 채운 뒤 true 로 바꾼다.
 */
export const outcomes: {
  verified: boolean;
  program: string;
  note: string;
  items: { label: string; before: number; after: number; unit: string }[];
} = {
  verified: false,
  program: '장대 웰니스 메이커스 프로그램',
  note: 'TODO: 참여 인원 · 기간 · 측정 방법',
  // TODO: 실제 측정값으로 교체 (아래는 레이아웃 확인용 임시값)
  items: [
    { label: '평균 혈당', before: 112, after: 104, unit: 'mg/dL' },
    { label: '허리둘레', before: 84.9, after: 81.6, unit: 'cm' },
    { label: '체지방률', before: 31.2, after: 29.8, unit: '%' },
  ],
};

/** 공개 페이지에 성과를 렌더해도 되는지 — 검증 전에는 개발 서버에서만 */
export const showOutcomes = outcomes.verified || import.meta.env.DEV;
