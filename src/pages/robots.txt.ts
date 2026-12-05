import type { APIRoute } from 'astro';
import { site } from '@/lib/site';

// 動態產生，讓網域只需在 src/lib/site.ts 維護一份
// 明確歡迎傳統搜尋與 AI 搜尋爬蟲（GEO）索引本站公開內容
export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /

# AI search & citation crawlers
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Applebot
Allow: /

# Machine-readable site & font catalog summaries for LLMs:
# ${new URL('/llms.txt', site.url).href}
# ${new URL('/llms-full.txt', site.url).href}

Sitemap: ${new URL('/sitemap-index.xml', site.url).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
