/**
 * 輕量自訂分析事件封裝。
 * 同一個事件同時送往兩處：BaseLayout <Analytics /> 注入的 window.va（Vercel Web Analytics）
 * 與 GoogleAnalytics.astro 定義的 window.gtag（GA4）。兩者都不增加額外套件體積，
 * 任一個沒載入（被擋、未設定評估 ID）就自動略過；要換服務只需改動此檔。
 *
 * ⚠️ 新增事件參數時，要到 GA 後台（管理 → 自訂定義）註冊同名的事件範圍自訂維度，
 * 否則報表看不到那個參數，而且不會回溯。目前已註冊的清單在 README 的
 * 「Google Analytics 4」段。`search_term` 是 GA 內建維度，不用註冊。
 */

export type AnalyticsEvents = {
  copy_embed: { font: string; kind: 'html' | 'css' | 'font-face' | 'tailwind' | 'npm' | 'notice' };
  get_font: { font: string; provider: string };
  copy_mix_css: { count: number };
  share_mix: { count: number };
  toggle_favorite: { font: string; action: 'add' | 'remove' };
  /** 首頁搜尋框。事件與參數名稱沿用 GA4 建議事件，`search_term` 會直接出現在內建的「搜尋字詞」維度 */
  search: { search_term: string; results: number };
};

/**
 * 只送 GA、不送 Vercel 的事件。搜尋字詞是訪客自己打的文字，只在 GA 已啟用時
 * 送出（`window.gtag` 載入 GA 後才存在，訪客可以關閉）；Vercel Web Analytics 無法由訪客
 * 關閉，所以不送。隱私權政策第 3 節是照這個行為寫的，改這裡要同步改五語系。
 */
const GA_ONLY: ReadonlySet<keyof AnalyticsEvents> = new Set(['search']);

type EventProps = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    va?: (event: 'beforeSend' | 'event' | 'pageview', properties?: unknown) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent<K extends keyof AnalyticsEvents>(
  name: K,
  data: AnalyticsEvents[K],
): void {
  try {
    if (typeof window === 'undefined') return;
    const payload: EventProps = data;
    if (!GA_ONLY.has(name)) window.va?.('event', { name, data: payload });
    window.gtag?.('event', name, payload);
  } catch {
    // 分析失敗不應影響任何使用者互動
  }
}
