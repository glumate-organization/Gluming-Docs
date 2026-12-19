// 빌드 타임 llms.txt — AI 답변 엔진·에이전트가 사이트를 한 번에 파악하도록 돕는 요약 (llmstxt.org 형식).
// 기능 질문은 features.ts, 혈당 노트 목록은 컬렉션에서 가져와 글이 늘어도 자동으로 따라간다.
// 본문 전체는 /llms-full.txt.
import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_NAME_EN, SITE_SUMMARY, SITE_URL } from '../lib/seo';
import { getPublishedPosts, postPath } from '../lib/blog';
import { features } from '../lib/features';
import { companySite, contactEmail, storeLinks } from '../lib/links';

const CATEGORIES = ['혈당 기초', '식사', '운동', '생활습관'] as const;

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const body = [
    `# ${SITE_NAME} (${SITE_NAME_EN})`,
    '',
    `> ${SITE_SUMMARY}`,
    '',
    `- 앱 다운로드(App Store): ${storeLinks.appStore}`,
    `- 앱 다운로드(Google Play): ${storeLinks.playStore}`,
    `- 운영사 글루메이트: ${companySite}`,
    `- 문의: ${contactEmail}`,
    `- 대상: 식단·체중 관리를 혈당 흐름으로 시작하려는 분, 건강검진에서 혈당 이야기를 들은 분, 임신 중 혈당을 살피는 분. 1형 당뇨는 대상이 아닙니다.`,
    '',
    '## 페이지',
    '',
    `- [기능](${SITE_URL}/features/): 질문별 기능 안내`,
    `- [앱 소개](${SITE_URL}/app/): 혈당 흐름으로 시작하는 다이어트·건강관리 앱의 원리와 사용 흐름, 자주 묻는 질문`,
    `- [혈당 관리 프로그램 도입](${SITE_URL}/program/): 보건소·지자체·기업·단체와 함께 운영하는 혈당 관리 프로그램. 센서 부착 교육, 시민과 함께한 체험 프로그램, 참여자 소감`,
    `- [혈당 노트](${SITE_URL}/blog/): 혈당과 생활습관에 관한 글 모음 (RSS: ${SITE_URL}/rss.xml, 본문 전체: ${SITE_URL}/llms-full.txt)`,
    `- [글루밍즈](${SITE_URL}/characters/): 컨디션을 함께 살피는 캐릭터 (저작권 등록 미술저작물)`,
    `- [데스크톱 앱](${SITE_URL}/desktop/): 컴퓨터 화면 위에서 함께하는 글루밍즈`,
    `- [의료 정보 기준·출처](${SITE_URL}/medical/): 혈당 기준 범위, TIR, 운동 강도(MET), 예측 모델의 근거와 출처`,
    `- [서비스 이용약관](${SITE_URL}/terms/) · [개인정보처리방침](${SITE_URL}/privacy/) · [배송·환불 규정](${SITE_URL}/shipping/)`,
    '',
    '## 기능',
    '',
    ...features.map(
      (f) => `- [${f.name}](${SITE_URL}/features/${f.slug}/): ${f.question} ${f.answer}`
    ),
    ...CATEGORIES.flatMap((c) => {
      const list = posts.filter((p) => p.data.category === c);
      if (!list.length) return [];
      return [
        '',
        `## 혈당 노트: ${c}`,
        '',
        ...list.map((p) => `- [${p.data.title}](${SITE_URL}${postPath(p)}): ${p.data.answer ?? p.data.description}`),
      ];
    }),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
