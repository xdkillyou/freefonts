/**
 * 輕量滑動膠囊指示器（Sliding Pill Indicator），靈感來自現代微互動分段控制。
 * 僅操作 transform / width（GPU 合成），支援 Astro View Transitions 與 prefers-reduced-motion。
 *
 * 用法：容器加上 class="pill-group"（position: relative），內部按鈕用 aria-pressed="true" 或 .is-active 標示選中項。
 */
export function attachSlidingPill(
  container: HTMLElement | null,
  selector: string,
  isActive: (el: HTMLElement) => boolean,
): (() => void) | void {
  if (!container) return;

  // 若容器內已存在 pill 節點則沿用
  let pill = container.querySelector<HTMLElement>(':scope > [data-sliding-pill]');
  if (!pill) {
    pill = document.createElement('span');
    pill.dataset.slidingPill = '';
    pill.setAttribute('aria-hidden', 'true');
    pill.className = 'sliding-pill';
    container.prepend(pill);
  }

  let initialized = false;

  const update = (animate = true) => {
    const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
    const active = items.find((el) => !el.hidden && isActive(el));
    if (!active) {
      pill!.style.opacity = '0';
      return;
    }

    const left = active.offsetLeft;
    const top = active.offsetTop;
    const width = active.offsetWidth;
    const height = active.offsetHeight;

    if (!animate || !initialized) {
      pill!.style.transition = 'none';
    } else {
      pill!.style.transition = '';
    }

    pill!.style.width = `${width}px`;
    pill!.style.height = `${height}px`;
    pill!.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    pill!.style.opacity = '1';

    if (!initialized) {
      // 強制讀取一次 layout，確保首次定位不觸發過渡動畫
      void pill!.offsetWidth;
      pill!.style.transition = '';
      initialized = true;
    }
  };

  // 初次定位（字體／版面就緒後補校準一次）
  requestAnimationFrame(() => update(false));

  const onClick = () => requestAnimationFrame(() => update(true));
  container.addEventListener('click', onClick);

  const onResize = () => update(false);
  window.addEventListener('resize', onResize, { passive: true });

  // 監看容器內按鈕的 aria-pressed / class / hidden 變化（支援外部程式切換）
  const mo = new MutationObserver(() => update(true));
  mo.observe(container, {
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'class', 'hidden'],
  });

  return () => {
    container.removeEventListener('click', onClick);
    window.removeEventListener('resize', onResize);
    mo.disconnect();
  };
}
