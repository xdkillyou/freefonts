/**
 * 站台語系清單（唯一來源）。順序即語系切換選單、hreflang 與 sitemap 的順序。
 * astro.config.mjs、content.config.ts、BaseLayout／404 的 inline 語系導向腳本都由此衍生。
 */
export const locales = ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** 非預設語系（會帶網址前綴），供路徑判斷與 hreflang 產生 */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale) as Exclude<
  Locale,
  typeof defaultLocale
>[];

/** HTML lang 屬性值 */
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  'zh-Hant': 'zh-Hant',
  'zh-Hans': 'zh-Hans',
  ja: 'ja',
  ko: 'ko',
};

/** 語系顯示名稱（各語言以自身寫法呈現，供語系切換選單使用） */
export const localeName: Record<Locale, string> = {
  en: 'English',
  'zh-Hant': '繁體中文',
  'zh-Hans': '简体中文',
  ja: '日本語',
  ko: '한국어',
};

/** Open Graph locale */
export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  'zh-Hant': 'zh_TW',
  'zh-Hans': 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
};

/** Intl API（DateTimeFormat 等）用的地區代碼 */
export const intlLocale: Record<Locale, string> = {
  en: 'en-US',
  'zh-Hant': 'zh-TW',
  'zh-Hans': 'zh-CN',
  ja: 'ja-JP',
  ko: 'ko-KR',
};

/** 從網址路徑判斷 locale（/zh-Hant/… → zh-Hant、/ko/… → ko 等，其餘 → en） */
export function localeFromPath(pathname: string): Locale {
  for (const l of prefixedLocales) {
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) return l;
  }
  return 'en';
}

/** 去掉 locale 前綴，回傳「無語系」的基準路徑（永遠以 / 開頭、無結尾斜線，除了根） */
export function stripLocale(pathname: string): string {
  let p = pathname;
  for (const l of prefixedLocales) {
    if (p === `/${l}` || p === `/${l}/`) return '/';
    if (p.startsWith(`/${l}/`)) {
      p = p.slice(l.length + 1); // 去掉 "/{locale}"
      break;
    }
  }
  // 正規化結尾斜線
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p || '/';
}

/** 把基準路徑套上指定 locale 的前綴（en 為預設，不帶前綴；目錄路徑一律帶結尾斜線以與 canonical/sitemap 一致） */
export function localizedPath(basePath: string, locale: Locale): string {
  const normalized = basePath.startsWith('/') ? basePath : `/${basePath}`;
  const isFile = /\/[^/]+\.[a-z0-9]+$/i.test(normalized);
  const withSlash =
    normalized === '/' || isFile || normalized.endsWith('/') ? normalized : `${normalized}/`;
  if (locale === defaultLocale) return withSlash;
  return withSlash === '/' ? `/${locale}/` : `/${locale}${withSlash}`;
}

/** 由目前完整路徑求另一語系的對應路徑 */
export function alternatePath(currentPath: string, targetLocale: Locale): string {
  return localizedPath(stripLocale(currentPath), targetLocale);
}
