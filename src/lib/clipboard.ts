// 複製到剪貼簿 ＋ 按鈕回饋。組合器與字體詳細頁共用。
//
// 原本兩處都是 `catch {}` 完全靜默：使用者按下去沒有任何反應，也不知道
// 是複製成功還是失敗（非 HTTPS、權限被拒、瀏覽器不支援都會落到這裡）。

interface Labels {
  /** 平常顯示的文字 */
  idle: string;
  /** 成功 */
  copied: string;
  /** 失敗 */
  failed: string;
}

/** 重播 CSS 動畫：先移除 class、強制 reflow、再加回去 */
function pop(el: HTMLElement): void {
  el.classList.remove('is-copied');
  void el.offsetWidth;
  el.classList.add('is-copied');
  setTimeout(() => el.classList.remove('is-copied'), 400);
}

/** 舊版後備：navigator.clipboard 需要文件處於聚焦狀態，拿不到時改用 execCommand */
function legacyCopy(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  // 不能用 display:none／visibility:hidden，否則選取不到內容
  ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {
    ok = false;
  }
  ta.remove();
  return ok;
}

export async function copyWithFeedback(
  text: string,
  labelEl: HTMLElement | null,
  labels: Labels,
  popEl?: HTMLElement | null,
): Promise<void> {
  let ok = false;
  try {
    // writeText 在文件失焦時可能永遠不 settle，會讓按鈕完全沒有回饋。
    // 加上逾時，逾時就走後備方案。
    await Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 800)),
    ]);
    ok = true;
  } catch (e) {
    ok = legacyCopy(text);
  }

  if (popEl && ok) pop(popEl);
  if (!labelEl) return;
  labelEl.textContent = ok ? labels.copied : labels.failed;
  setTimeout(() => {
    labelEl.textContent = labels.idle;
  }, 1500);
}
