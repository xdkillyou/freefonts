import type { CollectionEntry } from 'astro:content';

export type FontEntry = CollectionEntry<'fonts'>;
export type FontData = FontEntry['data'];

/** 預設中英混合預覽樣句（字體未指定 previewText 時使用） */
export const DEFAULT_PREVIEW = '字體之美 Typeface 0123';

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
export function previewCssUrl(font: FontData): string {
  const text = font.previewText || DEFAULT_PREVIEW;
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
  return font.scripts.some((s) => s === 'zh-Hant' || s === 'zh-Hans' || s === 'ja' || s === 'ko');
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
