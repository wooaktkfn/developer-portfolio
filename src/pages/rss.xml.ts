import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { approvedArticles, articleUrl } from '../lib/content';

export const GET: APIRoute = ({ site }) => rss({
  title: 'wooaktkfn 기술 블로그',
  description: '개발 프로젝트에서 살펴본 구현, 설계와 검증',
  site: site!,
  customData: '<language>ko</language>',
  items: [...approvedArticles].sort((a, b) => b.data.date.localeCompare(a.data.date)).map(({ id, data }) => ({
    title: data.title, link: articleUrl(id), description: data.description,
    pubDate: new Date(data.date + 'T00:00:00+09:00'),
  })),
});
