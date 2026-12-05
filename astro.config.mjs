// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from 'unocss/astro';
import sitemap from '@astrojs/sitemap';
import { site } from './src/lib/site.ts';

// 站台正式網址的唯一來源為 src/lib/site.ts（robots.txt 與 canonical 也讀同一份）
const SITE = site.url;

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hant', 'ja'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    UnoCSS({ injectReset: true }),
    sitemap({
      // 「我有興趣」是 noindex 的個人化頁面，不該進 sitemap（否則與 noindex 自相矛盾）
      filter: (page) => !page.includes('/favorites'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          'zh-Hant': 'zh-Hant',
          ja: 'ja',
        },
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
