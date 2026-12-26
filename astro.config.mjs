// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from 'unocss/astro';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { site } from './src/lib/site.ts';
import { locales, defaultLocale, htmlLang } from './src/lib/i18n.ts';

// 站台正式網址的唯一來源為 src/lib/site.ts（robots.txt 與 canonical 也讀同一份）
const SITE = site.url;

// 讀取各字體 YAML 的 license.verifiedAt 作為 sitemap <lastmod>，其餘頁面用本次建置日期
const buildIsoDate = new Date().toISOString();
const fontVerifiedMap = new Map();
try {
  const fontsDir = join(process.cwd(), 'src/data/fonts');
  for (const file of readdirSync(fontsDir)) {
    if (!file.endsWith('.yaml')) continue;
    const raw = readFileSync(join(fontsDir, file), 'utf8');
    const match = raw.match(/verifiedAt:\s*["']?(\d{4}-\d{2}-\d{2})["']?/);
    if (match) {
      fontVerifiedMap.set(file.replace(/\.yaml$/, ''), `${match[1]}T00:00:00.000Z`);
    }
  }
} catch {
  // 讀取失敗時退回 buildIsoDate
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  // 語系清單的唯一來源為 src/lib/i18n.ts
  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    UnoCSS({ injectReset: true }),
    sitemap({
      // 「我有興趣」是 noindex 的個人化頁面，不該進 sitemap（否則與 noindex 自相矛盾）
      filter: (page) => !page.includes('/favorites'),
      serialize(item) {
        const match = item.url.match(/\/font\/([^/]+)\/$/);
        item.lastmod = (match && fontVerifiedMap.get(match[1])) || buildIsoDate;
        return item;
      },
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((l) => [l, htmlLang[l]])),
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssCodeSplit: true,
    },
  },
});
