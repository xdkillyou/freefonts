/**
 * 預覽樣本語言（示範網站／收藏對比）與 CJK 字集的共用定義。
 * 這個檔案刻意不含任何文案資料，用戶端腳本可以直接 import 而不會把 demoCopy 打包進去。
 */

/** CJK 字集代碼（與字體 YAML 的 scripts 值相同） */
export type CjkScript = 'zh-Hant' | 'zh-Hans' | 'ja' | 'ko';
export const cjkScripts: readonly CjkScript[] = ['zh-Hant', 'zh-Hans', 'ja', 'ko'];

export function isCjkScript(s: string): s is CjkScript {
  return (cjkScripts as readonly string[]).includes(s);
}

/** 樣本語言：英文＋各 CJK 字集。與站台語系清單同集合，但彼此獨立（看的是字體支援什麼） */
export type SampleLang = 'en' | CjkScript;

/** 樣本語言按鈕的順序（英文為基準放最後） */
export const sampleLangOrder: readonly SampleLang[] = ['zh-Hant', 'zh-Hans', 'ja', 'ko', 'en'];

/** 樣本語言按鈕標籤（各語言以自身寫法呈現，不隨介面語系翻譯） */
export const sampleLangLabel: Record<SampleLang, string> = {
  'zh-Hant': '繁體中文',
  'zh-Hans': '简体中文',
  ja: '日本語',
  ko: '한국어',
  en: 'English',
};

/** 判斷樣本支援所需的欄位（字體 YAML 與收藏頁的 JSON 索引共用） */
export interface SampleSupport {
  /** 字體的設計字集 */
  scripts: readonly string[];
  /** 設計字集以外、實測也有完整字符的 CJK 語言：只開放樣本，不影響篩選與字集標籤 */
  sampleScripts: readonly string[];
}

/**
 * 字體是否支援某樣本語言：英文一律支援（所有字體都含拉丁字符）；
 * CJK 樣本必須 scripts 或 sampleScripts 含有「該字集本身」——繁中與簡中分開判斷。
 */
export function supportsSample(font: SampleSupport, lang: SampleLang): boolean {
  return lang === 'en' || font.scripts.includes(lang) || font.sampleScripts.includes(lang);
}

/**
 * 字體無法用某語言示範時的原因，用來選提示文案：
 * - none：完全沒有該語言的字（純拉丁字體，或沒有諺文的字體）
 * - partial：有部分共用漢字，但不完整
 * - undefined：支援，不需提示
 */
export function missingSampleReason(
  font: SampleSupport,
  lang: SampleLang,
): 'none' | 'partial' | undefined {
  if (supportsSample(font, lang)) return undefined;
  return lang === 'ko' || !font.scripts.some(isCjkScript) ? 'none' : 'partial';
}
