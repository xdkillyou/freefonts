// 用戶端字體載入工具：注入字體 CSS <link>，以網址去重，且不阻塞渲染。
// 供 LazyFonts（卡片）與字體組合器共用。
const loaded = new Set<string>();

export function injectFontCss(href: string): void {
  if (!href || loaded.has(href)) return;
  loaded.add(href);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  // 先以 print media 載入避免阻塞，載完再切回 all
  link.media = 'print';
  link.addEventListener('load', () => {
    link.media = 'all';
  });
  document.head.appendChild(link);
}
