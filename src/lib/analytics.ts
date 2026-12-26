/**
 * 輕量自訂分析事件封裝。
 * 同一個事件同時送往兩處：BaseLayout <Analytics /> 注入的 window.va（Vercel Web Analytics）
 * 與 GoogleAnalytics.astro 定義的 window.gtag（GA4）。兩者都不增加額外套件體積，
 * 任一個沒載入（被擋、未設定評估 ID）就自動略過；要換服務只需改動此檔。
 */

export type AnalyticsEvents = {
  copy_embed: { font: string; kind: 'html' | 'css' | 'font-face' | 'tailwind' | 'npm' | 'notice' };
  get_font: { font: string; provider: string };
  copy_mix_css: { count: number };
  share_mix: { count: number };
  toggle_favorite: { font: string; action: 'add' | 'remove' };
};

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
    window.va?.('event', { name, data: payload });
    window.gtag?.('event', name, payload);
  } catch {
    // 分析失敗不應影響任何使用者互動
  }
}
