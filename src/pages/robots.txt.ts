import type { APIRoute } from 'astro';
import { site } from '@/lib/site';

// 動態產生，讓網域只需在 src/lib/site.ts 維護一份
// 註：文章與 RSS 於本版暫時下架（src/pages/_articles、_rss.xml.ts），故不列 Feed
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap-index.xml', site.url).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
