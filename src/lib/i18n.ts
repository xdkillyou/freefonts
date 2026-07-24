export const locales = ['en', 'zh-Hant', 'ja'] as const;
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
  ja: 'ja',
};

/** 語系顯示名稱（各語言以自身寫法呈現，供語系切換選單使用） */
export const localeName: Record<Locale, string> = {
  en: 'English',
  'zh-Hant': '繁體中文',
  ja: '日本語',
};

/** Open Graph locale */
export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  'zh-Hant': 'zh_TW',
  ja: 'ja_JP',
};

/** 從網址路徑判斷 locale（/zh-Hant/… → zh-Hant、/ja/… → ja，其餘 → en） */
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

/** 把基準路徑套上指定 locale 的前綴（en 為預設，不帶前綴） */
export function localizedPath(basePath: string, locale: Locale): string {
  const base = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (locale === defaultLocale) return base;
  return base === '/' ? `/${locale}/` : `/${locale}${base}`;
}

/** 由目前完整路徑求另一語系的對應路徑 */
export function alternatePath(currentPath: string, targetLocale: Locale): string {
  return localizedPath(stripLocale(currentPath), targetLocale);
}
