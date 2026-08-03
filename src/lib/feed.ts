import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getUI } from '@/i18n/ui';
import { type Locale, localizedPath } from '@/lib/i18n';
import { site } from '@/lib/site';

/** 各語系的 RSS 路徑（同時給路由與 <link rel="alternate"> 使用） */
export function feedPath(locale: Locale): string {
  return localizedPath('/rss.xml', locale);
}

/**
 * 產生指定語系的 RSS。文章為單一語系撰寫，故只收該語系的非草稿文章
 * （與 ArticlesListPage 的過濾條件一致）。
 */
export async function buildFeed(locale: Locale) {
  const t = getUI(locale);
  const posts = (await getCollection('articles'))
    .filter((p) => p.data.lang === locale && !p.data.draft)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: `${t.articles.title}｜${t.site.name}`,
    description: t.articles.metaDesc,
    site: site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: localizedPath(`/articles/${p.id}/`, locale),
      categories: p.data.tags,
    })),
    customData: `<language>${locale}</language>`,
  });
}
