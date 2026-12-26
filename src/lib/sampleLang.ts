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

/**
 * 字體是否支援某樣本語言：英文一律支援（所有字體都含拉丁字符）；
 * CJK 樣本必須 scripts 含有「該字集本身」——繁中與簡中分開判斷。
 */
export function supportsSample(scripts: readonly string[], lang: SampleLang): boolean {
  return lang === 'en' || scripts.includes(lang);
}
