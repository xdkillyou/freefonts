// 用戶端字體載入工具：注入字體 CSS <link>，以網址去重，且不阻塞渲染。
// 供 LazyFonts（卡片）與字體組合器共用。
const loaded = new Set<string>();

export function injectFontCss(href: string): void {
  if (!href || loaded.has(href)) return;
  loaded.add(href);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  // ClientRouter 換頁時會清掉新頁 <head> 沒有的元素。這兩個標記讓注入的字體
  // CSS 留下來（persist），並讓 syncFromDom() 能在換頁後核對實際還在不在。
  link.dataset.fontCss = '';
  link.dataset.astroTransitionPersist = `font:${href}`;
  // 先以 print media 載入避免阻塞，載完再切回 all
  link.media = 'print';
  link.addEventListener('load', () => {
    link.media = 'all';
  });
  document.head.appendChild(link);
  // 若瀏覽器同步命中快取，補切回 all 避免卡在 print
  if (link.sheet) link.media = 'all';
}

/**
 * 確保 <head> 中非阻塞載入的頁面字體樣式表（data-page-font）在換頁／上下頁後
 * 不會因預載快取未重觸發 inline onload 而卡在 media="print"。
 */
export function ensurePageFontsActive(): void {
  document.querySelectorAll<HTMLLinkElement>('link[data-page-font][media="print"]').forEach((link) => {
    if (link.sheet) {
      link.media = 'all';
    } else {
      link.addEventListener(
        'load',
        () => {
          link.media = 'all';
        },
        { once: true },
      );
    }
  });
}

/**
 * 讓去重快取與實際的 <head> 對齊。
 *
 * `loaded` 是模組層變數，ClientRouter 換頁不會重置；但它注入的 <link> 若被
 * 換頁清掉，之後 injectFontCss 會一律 early-return，字體再也不會載入。
 * 因此每次換頁後都要以 DOM 為準重建這份快取。
 */
export function syncFromDom(): void {
  const present = new Set<string>();
  document.querySelectorAll<HTMLLinkElement>('link[data-font-css]').forEach((el) => {
    present.add(el.href);
  });
  for (const href of loaded) {
    // link.href 是絕對化後的網址，故以 new URL() 正規化再比對
    let abs = href;
    try {
      abs = new URL(href, location.href).href;
    } catch (e) {}
    if (!present.has(abs)) loaded.delete(href);
  }
}
