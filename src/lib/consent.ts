/**
 * 分析 cookie 同意狀態的唯一來源。
 *
 * 選擇存在 localStorage（不是 cookie：伺服器端用不到，也不想為了記住「拒絕」
 * 反而多寫一個 cookie）。`GoogleAnalytics.astro` 的 inline script 在 first paint
 * 前直接讀同一個 key，之後靠 `CONSENT_EVENT` 得知變更 —— 它是 `is:inline`，
 * 沒辦法 import 這個模組，所以 key 與事件名稱由那邊以 `define:vars` 帶入。
 */
export const CONSENT_KEY = 'analytics-consent';
export const CONSENT_EVENT = 'analytics-consent-change';

export type Consent = 'granted' | 'denied';

/** 尚未選擇（或 localStorage 不可用）時回傳 null */
export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

/** 記住選擇並通知 GoogleAnalytics.astro 立即套用 */
export function setConsent(choice: Consent): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // localStorage 被停用時仍讓這一頁的選擇生效，只是下次造訪會再問一次
  }
  document.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: choice }));
}
