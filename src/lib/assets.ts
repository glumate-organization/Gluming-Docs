// 자가완결 에셋 중앙 모듈.
// gluming/assets/ 에서 docs/src/assets/ 로 복사된 이미지를 import 하여 한곳에서 관리한다.
// Astro 가 빌드 시 webp 변환 + 해시 파일명으로 dist/ 에 출력 → GitHub Pages 가 함께 서빙(외부 의존 0).

import type { ImageMetadata } from 'astro';

// ── 로고 (새싹 마스코트 세트) ───────────────────────────
// 마스코트 몸(#FCF5EE)은 배경(--bg #F7F5F0)과 대비가 1.03:1 이라 그대로 두면 안 보인다.
// 그래서 가로 락업은 마스코트를 --primary 초록 라운드 타일 위에 올려 합성했고,
// 워드마크도 --primary 로 맞춰 락업이 한 덩어리로 읽히게 했다.
// 벡터가 필요한 장식 자리는 PNG 대신 components/Sprout.astro (근사 벡터) 를 쓴다.
// 파비콘/앱아이콘은 app_logo.png 원본에서 scripts/gen-favicons.sh 로 뽑아 public/ 에 둔다.
import logoHorizontal from '../assets/logo/full_logo.png'; // 가로 락업(타일 아이콘+워드마크)
import logoVertical from '../assets/logo/full_vertical_logo.png'; // 세로 락업(투명)
import logoIcon from '../assets/logo/icon_logo.png'; // 마스코트 단독(투명)
import logoWordmark from '../assets/logo/text_logo.png'; // 워드마크 전용(투명)

export const logos = {
  horizontal: logoHorizontal, // 네비/푸터 기본 로고
  vertical: logoVertical, // 세로 배치용
  icon: logoIcon, // 마스코트 심볼 — 밝은 배경에 얹을 땐 초록 면 위에
  wordmark: logoWordmark, // 텍스트 워드마크
};

// ── 캐릭터 (글루밍즈) ───────────────────────────────────
// 표정 상태 6종. 표시명/감정-혈당 매핑은 잠정 — 단정적 의료 표현 금지.
export type CharacterState =
  | 'default'
  | 'optimal'
  | 'lazy'
  | 'danger'
  | 'happy'
  | 'sleep';

import dodamiDefault from '../assets/character/dodami/default.png';
import dodamiOptimal from '../assets/character/dodami/optimal.png';
import dodamiLazy from '../assets/character/dodami/lazy.png';
import dodamiDanger from '../assets/character/dodami/danger.png';
import dodamiHappy from '../assets/character/dodami/happy.png';
import dodamiSleep from '../assets/character/dodami/sleep.png';

import lumoDefault from '../assets/character/lumo/default.png';
import lumoOptimal from '../assets/character/lumo/optimal.png';
import lumoLazy from '../assets/character/lumo/lazy.png';
import lumoDanger from '../assets/character/lumo/danger.png';
import lumoHappy from '../assets/character/lumo/happy.png';
import lumoSleep from '../assets/character/lumo/sleep.png';

import ppomiDefault from '../assets/character/ppomi/default.png';
import ppomiOptimal from '../assets/character/ppomi/optimal.png';
import ppomiLazy from '../assets/character/ppomi/lazy.png';
import ppomiDanger from '../assets/character/ppomi/danger.png';
import ppomiHappy from '../assets/character/ppomi/happy.png';
import ppomiSleep from '../assets/character/ppomi/sleep.png';

import ribuniDefault from '../assets/character/ribuni/default.png';
import ribuniOptimal from '../assets/character/ribuni/optimal.png';
import ribuniLazy from '../assets/character/ribuni/lazy.png';
import ribuniDanger from '../assets/character/ribuni/danger.png';
import ribuniHappy from '../assets/character/ribuni/happy.png';
import ribuniSleep from '../assets/character/ribuni/sleep.png';

export type CharacterKey = 'dodami' | 'lumo' | 'ppomi' | 'ribuni';

export interface CharacterInfo {
  key: CharacterKey;
  name: string; // 표시명 (한국어)
  tagline: string; // 한 줄 소개
  accent: string; // CSS 변수명 (var(--...))
  states: Record<CharacterState, ImageMetadata>;
  /** 한국저작권위원회 저작권 등록 (미술저작물) */
  copyright: { no: string; title: string; date: string };
}

export const characters: CharacterInfo[] = [
  {
    key: 'dodami',
    name: '도디',
    tagline: '하루의 작은 기록을 모아 두는 든든한 친구',
    accent: 'var(--primary)',
    copyright: { no: 'C-2026-051747', title: 'Dodi(도디)', date: '2026-10-16' },
    states: {
      default: dodamiDefault,
      optimal: dodamiOptimal,
      lazy: dodamiLazy,
      danger: dodamiDanger,
      happy: dodamiHappy,
      sleep: dodamiSleep,
    },
  },
  {
    key: 'lumo',
    name: '루모',
    tagline: '오늘의 흐름을 환하게 비춰주는 친구',
    accent: 'var(--dusk)',
    copyright: { no: 'C-2026-051746', title: 'Lumo(루모)', date: '2026-10-16' },
    states: {
      default: lumoDefault,
      optimal: lumoOptimal,
      lazy: lumoLazy,
      danger: lumoDanger,
      happy: lumoHappy,
      sleep: lumoSleep,
    },
  },
  {
    key: 'ppomi',
    name: '보미',
    tagline: '작은 움직임도 함께 응원하는 친구',
    accent: 'var(--peach)',
    copyright: { no: 'C-2026-051748', title: 'Bomi(보미)', date: '2026-10-16' },
    states: {
      default: ppomiDefault,
      optimal: ppomiOptimal,
      lazy: ppomiLazy,
      danger: ppomiDanger,
      happy: ppomiHappy,
      sleep: ppomiSleep,
    },
  },
  {
    key: 'ribuni',
    name: '루코',
    tagline: '멋 부리기에 진심인 패셔니스타 친구',
    accent: 'var(--berry)',
    copyright: { no: 'C-2026-051745', title: 'Luco(루코)', date: '2026-10-16' },
    states: {
      default: ribuniDefault,
      optimal: ribuniOptimal,
      lazy: ribuniLazy,
      danger: ribuniDanger,
      happy: ribuniHappy,
      sleep: ribuniSleep,
    },
  },
];

export const charactersByKey: Record<CharacterKey, CharacterInfo> =
  Object.fromEntries(characters.map((c) => [c.key, c])) as Record<
    CharacterKey,
    CharacterInfo
  >;

// 컨디션 표정 라벨 + 파스텔 배경 (app_colors 상태 색상). 의료 단정 아님 — 표정 톤 설명용.
export const stateMeta: Record<
  CharacterState,
  { label: string; bg: string; fg: string }
> = {
  optimal: { label: '산뜻해요', bg: '#D6F2C2', fg: '#5D9A4F' },
  happy: { label: '신나요', bg: '#FFE27A', fg: '#9A6A00' },
  default: { label: '평온해요', bg: '#E3E7EB', fg: '#6F766D' },
  lazy: { label: '나른해요', bg: '#D8CDF0', fg: '#6E58A8' },
  sleep: { label: '쉬는 중', bg: '#C7D6FF', fg: '#536DCA' },
  danger: { label: '조심조심', bg: '#FFB8A8', fg: '#E07B5A' },
};

export const stateOrder: CharacterState[] = [
  'optimal',
  'happy',
  'default',
  'lazy',
  'sleep',
  'danger',
];

// ── 루코 코스튬 (수집 요소) ────────────────────────────
// ⚠️ 앱에 아직 출시되지 않아 사이트에서는 노출하지 않는다(글루밍즈 페이지의
// 코스튬 섹션 제거). 출시되면 다시 살릴 수 있도록 export 는 남겨둔다.
import costumeApple from '../assets/character/ribuni-costume/apple.png';
import costumeStrawberry from '../assets/character/ribuni-costume/strawberry.png';
import costumeTulip from '../assets/character/ribuni-costume/tulip.png';
import costumeSunflower from '../assets/character/ribuni-costume/sunflower.png';
import costumeOrange from '../assets/character/ribuni-costume/orange.png';
import costumeCloud from '../assets/character/ribuni-costume/cloud.png';

export const ribuniCostumes: { label: string; img: ImageMetadata }[] = [
  { label: '사과', img: costumeApple },
  { label: '딸기', img: costumeStrawberry },
  { label: '튤립', img: costumeTulip },
  { label: '해바라기', img: costumeSunflower },
  { label: '오렌지', img: costumeOrange },
  { label: '구름', img: costumeCloud },
];

// ── 기능 일러스트 ───────────────────────────────────────
import featSimulation from '../assets/feature/simulation.png';
import featCandy from '../assets/feature/candy.png';
import featCamera from '../assets/feature/camera.png';
import featNotification from '../assets/feature/notification.png';
import featStar from '../assets/feature/star.png';

export const featureImages = {
  simulation: featSimulation,
  candy: featCandy,
  camera: featCamera,
  notification: featNotification,
  star: featStar,
};

// ── 건강 데이터 연동 ────────────────────────────────────
import appleHealth from '../assets/health/apple_health.png';
import healthConnect from '../assets/health/health_connect.png';

export const healthImages = {
  appleHealth,
  healthConnect,
};

// ── 간편 로그인 아이콘 ──────────────────────────────────
import oauthGoogle from '../assets/oauth/google.png';
import oauthApple from '../assets/oauth/apple.png';
import oauthKakao from '../assets/oauth/kakao.png';
import oauthNaver from '../assets/oauth/naver.png';

export const oauthImages = {
  google: oauthGoogle,
  apple: oauthApple,
  kakao: oauthKakao,
  naver: oauthNaver,
};

// ── 실제 앱 화면 스크린샷 ───────────────────────────────
// 2026-11-27 iPhone 캡처 (1206px 폭). 홈·마켓·미션은 테스트 포인트 칩이 보이는 상단을 잘라 냈다.
// 블로그 글이 상대경로로 쓰는 옛 캡처(report-glucose.png 등)는 파일만 남아 있고 여기서는 쓰지 않는다.
import screenHome from '../assets/screens/app-home.png';
import screenRecord from '../assets/screens/app-record.png';
import screenScore from '../assets/screens/app-score.png';
import screenLabInput from '../assets/screens/app-lab-input.png';
import screenLabResult from '../assets/screens/app-lab-result.png';
import screenLabFull from '../assets/screens/app-lab-full.png';
import screenLabFoods from '../assets/screens/app-lab-foods.png';
import screenMealDetail from '../assets/screens/app-meal-detail.png';
import screenMealDetail2 from '../assets/screens/app-meal-detail-2.png';
import screenReportMeal from '../assets/screens/app-report-meal.png';
import screenReportGlucose from '../assets/screens/app-report-glucose.png';
import screenExercise from '../assets/screens/app-exercise.png';
import screenQuiz from '../assets/screens/app-quiz.png';
import screenMission from '../assets/screens/app-mission.png';
import screenMate from '../assets/screens/app-mate.png';
import screenMateDetail from '../assets/screens/app-mate-detail.png';
import screenMarket from '../assets/screens/app-market.png';

export const screens = {
  home: screenHome, // 홈 · 보미 쉬는 중 · 지금 혈당 129 · 오늘 혈당 흐름 (상단 잘림)
  record: screenRecord, // 하루 기록 · 주간 날짜 · 하루 곡선 · 식사 띠
  score: screenScore, // 홈 아래쪽 · 오늘의 점수 94 · 오늘 할 일
  labInput: screenLabInput, // 혈당실험소 · 음식 담기 · 인원
  labResult: screenLabResult, // 혈당실험소 · 예상 혈당 변화 결과
  labFull: screenLabFull, // 혈당실험소 · 입력 + 결과 한 화면
  labFoods: screenLabFoods, // 음식 검색 목록
  mealDetail: screenMealDetail, // 식후 혈당 상세 · 사진 + 2시간 곡선
  mealDetail2: screenMealDetail2, // 식후 혈당 상세 아래쪽 · 먹은 음식 · 안내
  reportMeal: screenReportMeal, // 식사 리포트 · 많이 오른 끼니
  reportGlucose: screenReportGlucose, // 혈당 리포트 · 평균 하루 · 숫자
  exercise: screenExercise, // 운동별 30분 후 혈당 변화 비교
  quiz: screenQuiz, // 글루밍 퀴즈
  mission: screenMission, // 미션 (상단 잘림)
  mate: screenMate, // 메이트 목록 · 응원하기
  mateDetail: screenMateDetail, // 메이트 상세 · 오늘의 점수
  market: screenMarket, // 마켓 · 캐릭터 (상단 잘림)
};

// ── 기능 페이지 오브젝트 컷 (Higgsfield, 2026-12-07) ────────
// 기존 오브젝트 컷과 같은 꼬리 프롬프트(크림 배경 · 창가 자연광 · 35mm 필름 · 사람/글자 없음).
import fpScaleOnigiri from '../assets/program/scale-onigiri.jpg';
import fpSevenDishes from '../assets/program/seven-dishes.jpg';
import fpMarketTote from '../assets/program/market-tote.jpg';
import fpTangerines from '../assets/program/tangerines.jpg';
import fpBambooSteamer from '../assets/program/bamboo-steamer.jpg';

export const featurePhotos = {
  scaleOnigiri: fpScaleOnigiri, // 주방 저울 위 삼각김밥 → /features/meal-sim
  sevenDishes: fpSevenDishes, // 작은 그릇 일곱 개 → /features/report
  marketTote: fpMarketTote, // 장바구니 → /features/move
  tangerines: fpTangerines, // 귤 두 개 → /features/mate
  bambooSteamer: fpBambooSteamer, // 대나무 찜기 → /features 목록
};

// ── 루프 영상 (Higgsfield Seedance, 4초 · 무음 · 834×1112) ─────
// 포스터는 영상 첫 프레임이라 재생이 시작돼도 화면이 튀지 않는다.
import loopTeapot from '../assets/loops/teapot.mp4';
import loopGlass from '../assets/loops/glass.mp4';
import loopTeapotPoster from '../assets/loops/teapot-poster.jpg';
import loopGlassPoster from '../assets/loops/glass-poster.jpg';

export const featureLoops = {
  teapot: loopTeapot as string,
  glass: loopGlass as string,
  teapotPoster: loopTeapotPoster,
  glassPoster: loopGlassPoster,
};

// ── 홈 기능 카드 장면 (FeatureCarousel) ─────────────────────
// 생활 장면 4초 루프 + 그 위에 얹는 실제 앱 화면 조각. 장면 사진은 사이트에서 여기에만 쓴다.
import sceneMealSim from '../assets/scenes/meal-sim.mp4';
import sceneAfterMeal from '../assets/scenes/after-meal.mp4';
import sceneDaily from '../assets/scenes/daily.mp4';
import sceneReport from '../assets/scenes/report.mp4';
import sceneMove from '../assets/scenes/move.mp4';
import sceneMate from '../assets/scenes/mate.mp4';
import sceneMealSimPoster from '../assets/scenes/meal-sim.jpg';
import sceneAfterMealPoster from '../assets/scenes/after-meal.jpg';
import sceneDailyPoster from '../assets/scenes/daily.jpg';
import sceneReportPoster from '../assets/scenes/report.jpg';
import sceneMovePoster from '../assets/scenes/move.jpg';
import sceneMatePoster from '../assets/scenes/mate.jpg';
import uiMealSim from '../assets/ui/meal-sim.png';
import uiAfterMeal from '../assets/ui/after-meal.png';
import uiDaily from '../assets/ui/daily.png';
import uiReport from '../assets/ui/report.png';
import uiMove from '../assets/ui/move.png';
import uiMate from '../assets/ui/mate.png';
import loopWindowsill from '../assets/scenes/windowsill.mp4';
import loopWindowsillPoster from '../assets/scenes/windowsill.jpg';

export const featureScenes: Record<string, { video: string; poster: ImageMetadata }> = {
  'meal-sim': { video: sceneMealSim as string, poster: sceneMealSimPoster },
  'after-meal': { video: sceneAfterMeal as string, poster: sceneAfterMealPoster },
  daily: { video: sceneDaily as string, poster: sceneDailyPoster },
  report: { video: sceneReport as string, poster: sceneReportPoster },
  move: { video: sceneMove as string, poster: sceneMovePoster },
  mate: { video: sceneMate as string, poster: sceneMatePoster },
};
export const featureUi: Record<string, ImageMetadata> = {
  'meal-sim': uiMealSim,
  'after-meal': uiAfterMeal,
  daily: uiDaily,
  report: uiReport,
  move: uiMove,
  mate: uiMate,
};
/** 홈 글루밍즈 섹션 — 빈 창턱 장면 (네 친구가 그 위에 선다) */
export const homeLoops = {
  windowsill: loopWindowsill as string,
  windowsillPoster: loopWindowsillPoster,
};

// ── 오브젝트 컷 (/app · /program) ─────────────────────
// 단색 종이 배경 + 중심 오브젝트 하나. 사람·장면 대신 물건으로 생활을 말한다.
import progCgmArm from '../assets/program/cgm-arm.jpg';
import progMealTray from '../assets/program/meal-tray.jpg';
import progSneakers from '../assets/program/sneakers.jpg';
import progWaterApple from '../assets/program/water-apple.jpg';
import progTape from '../assets/program/tape.jpg';
import progDesk from '../assets/program/desk.jpg';
import progFamilyShoes from '../assets/program/family-shoes.jpg';
import progBed from '../assets/program/bed.jpg';
import progNotebook from '../assets/program/notebook.jpg';
import progClock from '../assets/program/clock.jpg';
import progBreakfast from '../assets/program/breakfast.jpg';
import progNoodles from '../assets/program/noodles.jpg';
import progFruit from '../assets/program/fruit.jpg';
import progSensorPhone from '../assets/program/sensor-phone.jpg';
import progDoorHooks from '../assets/program/door-hooks.jpg';
import progFamilyMugs from '../assets/program/family-mugs.jpg';
import progCgmKit from '../assets/program/cgm-kit.jpg';
import progWalkKit from '../assets/program/walk-kit.jpg';

export const programImages = {
  cgmArm: progCgmArm, // 팔 뒤쪽에 붙인 CGM 센서
  mealTray: progMealTray, // 잡곡밥·나물·두부·생선 한 상 (위에서)
  sneakers: progSneakers, // 낡은 회색 운동화 한 켤레
  waterApple: progWaterApple, // 물 한 잔과 풋사과 (정사각)
  tape: progTape, // 감긴 줄자 (정사각)
  desk: progDesk, // 사무실 책상 위 노트북·텀블러 (B2B)
  familyShoes: progFamilyShoes, // 현관에 나란한 삼대의 신발
  bed: progBed, // 아침 햇살 든 침대, 베개와 개어 둔 이불
  notebook: progNotebook, // 펼친 작은 노트와 연필
  clock: progClock, // 선반 위 크림색 벽시계
  breakfast: progBreakfast, // 나무 식탁 위 달걀·통밀빵·요거트·물 한 잔 아침
  noodles: progNoodles, // 애호박 칼국수와 김치 (위에서)
  fruit: progFruit, // 도자기 그릇에 담은 사과·포도·귤
  sensorPhone: progSensorPhone, // 리넨 위 CGM 센서와 엎어 둔 휴대폰
  doorHooks: progDoorHooks, // 현관 고리에 걸린 모자 두 개와 에코백, 저녁빛
  familyMugs: progFamilyMugs, // 식탁 위 크기 다른 머그 세 개
  cgmKit: progCgmKit, // 종이 위 CGM 센서·부착기·설명서 (위에서)
  walkKit: progWalkKit, // 벤치 위 개어 둔 바람막이·물병·열쇠
};

// 페이지 사진은 사이트 전체에서 한 번씩만 쓴다 (블로그 표지는 예외).
// 홈: cgmArm·mealTray·sneakers(히어로) / sensorPhone·doorHooks·breakfast·familyMugs / bed·waterApple·notebook·clock
// /app: cgmKit·noodles·walkKit·fruit·tape  /program: programPhotos 전부 (desk·familyShoes 는 지금 안 씀)

// ── 프로그램 운영 현장 사진 (/program) ─────────────────────
// 실제 운영 사진이라 참여자 얼굴은 흐리게 처리한 판본만 둔다. 강사(글루메이트 구성원)만 그대로.
import eduSensorDemo from '../assets/business/edu-sensor-demo.jpg';
import eduHandsOn from '../assets/business/edu-hands-on.jpg';
import citizenMeal from '../assets/business/citizen-meal.jpg';
import citizenCafe from '../assets/business/citizen-cafe.jpg';
// 위 실제 사진을 Higgsfield(gpt_image_2_6)로 사이트 색감의 일러스트로 다시 그린 판본. 사진이 부담스럽다는 피드백(2026-12-07)
import illuEduClass from '../assets/business/illu-edu-class.jpg';
import illuEduHelp from '../assets/business/illu-edu-help.jpg';
import illuMeal from '../assets/business/illu-meal.jpg';

export const programPhotos = {
  sensorDemo: eduSensorDemo, // 강사가 팔에 센서 붙일 자리를 보여 주고 참여자가 따라 하는 장면 (2026.11.21 장대동)
  handsOn: eduHandsOn, // 테이블에서 한 분씩 센서 부착을 돕는 장면
  citizenMeal: citizenMeal, // 지역 식당에서 함께 식사하는 시민 프로그램
  citizenCafe: citizenCafe, // 카페에서 손 들고 이야기 나누는 시민 프로그램
  illuClass: illuEduClass, // sensorDemo 일러스트판 (/program '이런 것도 했어요')
  illuHelp: illuEduHelp, // handsOn 일러스트판
  illuMeal: illuMeal, // citizenMeal 일러스트판
};
