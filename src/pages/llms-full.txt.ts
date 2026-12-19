// 빌드 타임 llms-full.txt — 공개된 혈당 노트 본문을 한 파일로 이어 붙인다 (목차는 /llms.txt).
// 이미지와 그 캡션 줄은 뺀다. 예약 글·초안은 getPublishedPosts() 가 걸러 준다.
import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_SUMMARY, SITE_URL } from '../lib/seo';
import { BLOG_DESCRIPTION, BLOG_TITLE, getPublishedPosts, isoDate, postPath, type Post } from '../lib/blog';

/** Markdown 본문에서 이미지 줄(![..](..))과 바로 뒤따르는 *캡션* 줄을 지운다. */
function textOnly(md: string): string {
  return md
    .replace(/^!\[[^\]]*\]\([^)]*\)[ \t]*\n(?:[ \t]*\n)*(?:\*[^*\n]+\*[ \t]*\n?)?/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function section(p: Post): string {
  const d = p.data;
  return [
    `## ${d.title}`,
    '',
    `- URL: ${SITE_URL}${postPath(p)}`,
    `- 분류: ${d.category}`,
    `- 발행: ${isoDate(d.publishDate)}${d.updatedDate ? ` (수정 ${isoDate(d.updatedDate)})` : ''}`,
    `- 키워드: ${d.keywords.join(', ')}`,
    '',
    ...(d.answer ? [`짧은 답: ${d.answer}`, ''] : []),
    // 글 안의 소제목(##)은 한 단계 내려 글 제목 아래로 둔다
    textOnly(p.body ?? '').replace(/^(#{2,5}) /gm, '#$1 '),
    '',
    '참고한 자료:',
    ...d.sources.map((s) => `- ${s.title} ${s.url}`),
    '',
  ].join('\n');
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const body = [
    `# ${SITE_NAME} ${BLOG_TITLE}`,
    '',
    `> ${BLOG_DESCRIPTION} ${SITE_SUMMARY}`,
    '',
    ...posts.map(section),
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
