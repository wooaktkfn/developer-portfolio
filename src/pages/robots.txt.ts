import type { APIRoute } from 'astro';
import { sitePath } from '../lib/paths';
import { isReview } from '../lib/content';
export const GET: APIRoute = ({ site }) => new Response(
  isReview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: ' + new URL(sitePath('sitemap-index.xml'), site) + '\n',
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
