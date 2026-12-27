import type { CollectionEntry } from 'astro:content';
import type { Locale } from '@/lib/i18n';
import { type CjkScript, isCjkScript } from '@/lib/sampleLang';

export type FontEntry = CollectionEntry<'fonts'>;
export type FontData = FontEntry['data'];

/**
 * 字體支援的第一個 CJK 字集（依 YAML scripts 陣列的順序）。
 * 用於預覽文字的 lang 屬性（讓瀏覽器挑對地區字形的 fallback）與預設樣本語言。
 */
export function primaryCjkScript(font: Pick<FontData, 'scripts'>): CjkScript | undefined {
  return font.scripts.find(isCjkScript);
}

/**
 * 字體的「母語名稱」，作為非中文語系介面的副標：
 * 韓文字體用 name.ko；只支援簡中（不含繁中）的字體用簡體名；其餘用 name.zh（繁中名）。
 */
export function nativeFontName(font: Pick<FontData, 'name' | 'scripts'>): string {
  const n = font.name;
  if (font.scripts.includes('ko') && n.ko) return n.ko;
  if (font.scripts.includes('zh-Hans') && !font.scripts.includes('zh-Hant') && n['zh-Hans']) {
    return n['zh-Hans'];
  }
  return n.zh;
}

/**
 * 依介面語系決定字體的主名稱與副名稱（全站唯一規則，卡片／詳細頁／組合器／收藏頁共用）。
 * - zh-Hant：主 name.zh，副 name.en
 * - zh-Hans：主 name['zh-Hans'] ?? name.zh，副 name.en
 * - ko：主 name.ko ?? name.en，副為母語名稱
 * - en / ja：主 name.en，副為母語名稱
 * 副名稱與主名稱相同時改用英文名；仍相同則省略（避免「Roboto / Roboto」）。
 */
export function fontDisplayName(
  font: Pick<FontData, 'name' | 'scripts'>,
  locale: Locale,
): { name: string; subName?: string } {
  const n = font.name;
  let name: string;
  let sub: string;
  switch (locale) {
    case 'zh-Hant':
      name = n.zh;
      sub = n.en;
      break;
    case 'zh-Hans':
      name = n['zh-Hans'] ?? n.zh;
      sub = n.en;
      break;
    case 'ko':
      name = n.ko ?? n.en;
      sub = nativeFontName(font);
      break;
    default:
      name = n.en;
      sub = nativeFontName(font);
  }
  // 例：韓文介面看韓文字體時，母語名稱即主名稱，改以英文名當副標
  if (sub === name) sub = n.en;
  return { name, subName: sub === name ? undefined : sub };
}

/** 主名稱＋副名稱合成單行標籤（下拉選單、title 提示用） */
export function fontLabel(
  font: Pick<FontData, 'name' | 'scripts'>,
  locale: Locale,
  sep = '・',
): string {
  const { name, subName } = fontDisplayName(font, locale);
  return subName ? `${name}${sep}${subName}` : name;
}

/**
 * 字體所有名稱變體（去重），供搜尋比對與 keywords 使用。
 * 前兩項維持 name.zh、name.en 的順序：首頁「名稱 A–Z」排序也是讀同一個 data-name。
 */
export function fontNameVariants(font: Pick<FontData, 'name'>): string[] {
  const n = font.name;
  return [
    ...new Set(
      [n.zh, n.en, n['zh-Hans'], n.ja, n.ko, n.es, n['pt-BR']].filter((v): v is string =>
        Boolean(v),
      ),
    ),
  ];
}

/** 搜尋用的小寫 haystack（首頁卡片與組合器字體池的 data-name） */
export function fontSearchText(font: Pick<FontData, 'name'>): string {
  return fontNameVariants(font).join(' ').toLowerCase();
}

/** 各語言的通用卡片預覽句：字體本身的 previewText 不是訪客語言時使用 */
const LOCALE_PREVIEW: Record<CjkScript, string> = {
  'zh-Hant': '字體之美 Typeface 0123',
  'zh-Hans': '字体之美 Typeface 0123',
  ja: '文字の美しさ Type 0123',
  ko: '글꼴의 아름다움 Type 0123',
};

/** 預設中英混合預覽樣句（字體未指定 previewText 時使用） */
const DEFAULT_PREVIEW = LOCALE_PREVIEW['zh-Hant'];

/**
 * 卡片預覽文字與其 lang（首頁、相關字體、收藏頁共用）。盡量讓訪客看到自己的語言，
 * 但絕不用字體沒有的字，避免瀏覽器 fallback 讓人誤判字體樣貌：
 * - 介面語系在設計字集內：用字體自己的 previewText
 * - 介面語系只在 sampleScripts 內：用該語言的通用句
 * - 英文介面：previewText 沒有英文字時，換成「英文＋原文第一個詞」，保留 CJK 字體的特色
 * - 字體不支援介面語系：維持 previewText
 */
export function cardPreview(
  font: Pick<FontData, 'previewText' | 'scripts' | 'sampleScripts'>,
  locale: Locale,
): { text: string; lang?: CjkScript } {
  const own = font.previewText || DEFAULT_PREVIEW;
  const lang = primaryCjkScript(font);
  if (locale === 'en') {
    return { text: /[A-Za-z]/.test(own) ? own : `Typeface ${own.split(' ')[0]}`, lang };
  }
  if (!font.scripts.includes(locale) && font.sampleScripts.includes(locale)) {
    return { text: LOCALE_PREVIEW[locale], lang: locale };
  }
  return { text: own, lang };
}

/**
 * 首頁推薦排序的語系分層（小者在前）：0 為該語言設計的字體、1 實測有該語言的字、2 其餘。
 * 英文所有字體都支援，因此不分層。
 */
export function localeRank(
  font: Pick<FontData, 'scripts' | 'sampleScripts'>,
  locale: Locale,
): number {
  if (locale === 'en' || font.scripts.includes(locale)) return 0;
  return font.sampleScripts.includes(locale) ? 1 : 2;
}

const GF_BASE = 'https://fonts.googleapis.com/css2';

/** 將 family 名稱轉為 Google Fonts URL 用的 + 連接形式 */
function familyParam(family: string): string {
  return family.trim().replace(/\s+/g, '+');
}

/**
 * 組 Google Fonts CSS2 網址。
 * @param opts.text 若提供，僅下載這些字符的子集（CJK 由數 MB 降到數 KB）
 */
export function googleCssUrl(opts: {
  family: string;
  weights: number[];
  text?: string;
}): string {
  const weights = [...new Set(opts.weights)].sort((a, b) => a - b);
  const fam = `${familyParam(opts.family)}:wght@${weights.join(';')}`;
  // Google Fonts 的 family 參數不可被過度編碼（+ / : / @ / ; 需保留）
  let url = `${GF_BASE}?family=${fam}&display=swap`;
  if (opts.text && opts.text.length > 0) {
    url += `&text=${encodeURIComponent(opts.text)}`;
  }
  return url;
}

/** 卡片預覽用的 CSS 網址：google 走 &text= 子集、cdn 走完整 CSS */
export function previewCssUrl(font: FontData, text: string): string {
  if (font.source.type === 'google') {
    // 預覽只需單一字重（取最接近 400 者），最省
    const weight = pickPreviewWeight(font.weights);
    return googleCssUrl({ family: font.source.family, weights: [weight], text });
  }
  return font.source.cssUrl!;
}

/**
 * Demo 頁用的 CSS 網址：需支援自訂輸入與語系切換，故載入完整字集（不加 text=）。
 * google 載入全部字重；cdn 走其完整 CSS。
 */
export function demoCssUrl(font: FontData): string {
  if (font.source.type === 'google') {
    return googleCssUrl({ family: font.source.family, weights: font.weights });
  }
  return font.source.cssUrl!;
}

/** 從可用字重中挑一個最接近 400 的作為預覽字重 */
export function pickPreviewWeight(weights: number[]): number {
  return [...weights].sort((a, b) => Math.abs(a - 400) - Math.abs(b - 400))[0] ?? 400;
}

/** 依分類回傳 fallback 字族，套用字體失敗時仍不失真 */
const CATEGORY_FALLBACK: Record<FontData['category'], string> = {
  sans: 'system-ui, sans-serif',
  serif: 'Georgia, "Noto Serif TC", serif',
  mono: 'ui-monospace, "Courier New", monospace',
  handwriting: 'cursive',
  display: 'system-ui, sans-serif',
  rounded: 'system-ui, sans-serif',
};

/** 產生帶 fallback 的 font-family CSS 值 */
export function fontFamilyStack(font: FontData): string {
  return `"${font.source.family}", ${CATEGORY_FALLBACK[font.category]}`;
}

/** 是否為 CJK 字體（組合器用來判斷排序建議） */
export function isCJKFont(font: FontData): boolean {
  return font.scripts.some(isCjkScript);
}

/** 產生「在你的網站使用」的嵌入語法（HTML link + CSS） */
export function embedSnippet(font: FontData): { html: string; css: string } {
  const url =
    font.source.type === 'google'
      ? googleCssUrl({ family: font.source.family, weights: font.weights })
      : font.source.cssUrl!;
  const html = `<link rel="stylesheet"\n  href="${url}">`;
  const css = `body {\n  font-family: ${fontFamilyStack(font)};\n}`;
  return { html, css };
}

/** 產生進階取用方式：自架 @font-face、Tailwind/UnoCSS、npm (Fontsource)、授權聲明文字 */
export function extraEmbedSnippets(
  font: FontData,
  slug: string,
  licenseName: string,
): {
  fontFace: string;
  tailwind: string;
  npm: string | null;
  licenseNotice: string;
} {
  const primaryWeight = pickPreviewWeight(font.weights);
  const weightRange = font.variable
    ? `${Math.min(...font.weights)} ${Math.max(...font.weights)}`
    : String(primaryWeight);

  const fontFace = `@font-face {\n  font-family: "${font.source.family}";\n  src: url("/fonts/${slug}.woff2") format("woff2");\n  font-weight: ${weightRange};\n  font-style: normal;\n  font-display: swap;\n}`;

  const fallbackList = CATEGORY_FALLBACK[font.category]
    .split(',')
    .map((s) => s.trim().replace(/^"|"$/g, ''));
  const key = font.category === 'mono' ? 'mono' : font.category === 'serif' ? 'serif' : 'sans';
  const tailwind = `// tailwind.config.js (or uno.config.ts theme.fontFamily)\nfontFamily: {\n  ${key}: [${[font.source.family, ...fallbackList].map((n) => `'${n}'`).join(', ')}],\n}`;

  const npm = font.source.npm
    ? `npm install ${font.source.npm}\n\n// In your entry file:\nimport '${font.source.npm}';`
    : null;

  const licUrl = font.license.url ?? font.downloadUrl ?? '';
  const designerPart = font.designer ? ` by ${font.designer}` : '';
  const licenseNotice = `${font.name.en}${designerPart}\nLicense: ${licenseName}${licUrl ? `\nSource: ${licUrl}` : ''}`;

  return { fontFace, tailwind, npm, licenseNotice };
}

// 顯示用的分類 / 字集標籤已移至 src/i18n/ui.ts（locale-aware）。
