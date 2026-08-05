// 用戶端腳本的生命週期橋接（因為啟用了 View Transitions / ClientRouter）。
//
// 兩件事必須同時處理，缺一就會壞：
// 1. module script 一個 URL 只會執行一次。換頁時 DOM 被換掉但腳本不再跑，
//    所以所有 setup 都得掛在 astro:page-load（首次載入也會觸發）。
// 2. 掛在 window / document 上的監聽器不會隨 DOM 一起被換掉。若不解除，
//    每換一頁就多累積一組，而且閉包還抓著已經離開文件的舊節點。
//
// 用法：init 可回傳一個 cleanup，會在下次換頁前（astro:before-swap）被呼叫。
// 只在頁面自身元素上綁事件的腳本不必回傳 cleanup —— 那些節點本來就會被丟掉。
type Cleanup = () => void;

export function onPageLoad(init: () => Cleanup | void): void {
  let cleanup: Cleanup | void;
  let ran = false;

  const run = () => {
    if (ran) return; // 同一次頁面顯示只跑一次
    ran = true;
    cleanup = init();
  };

  document.addEventListener('astro:page-load', run);

  document.addEventListener('astro:before-swap', () => {
    cleanup?.();
    cleanup = undefined;
    ran = false;
  });

  // 導航到「第一次出現這支腳本」的頁面時，模組可能在該次 astro:page-load
  // 之後才被求值，會整個錯過。這裡補跑一次（run 自帶去重，不會重複執行）。
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    queueMicrotask(run);
  }
}
