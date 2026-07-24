// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from 'unocss/astro';
import sitemap from '@astrojs/sitemap';

// 站台正式網址（部署到 Vercel 後可改成自訂網域）
const SITE = 'https://font-web.vercel.app';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  output: 'static',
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
