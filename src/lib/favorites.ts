// 「我有興趣」收藏狀態：純用戶端，存在 localStorage。
// 卡片星星、Header 徽章、收藏頁三處都靠 'favorites:change' 事件同步，不共用全域變數。
const KEY = 'favorites';
const EVENT = 'favorites:change';

export function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : [];
  } catch (e) {
    return [];
  }
}

function write(ids: string[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch (e) {}
  window.dispatchEvent(new CustomEvent<string[]>(EVENT, { detail: ids }));
}

export function has(id: string): boolean {
  return read().includes(id);
}

/** 切換收藏，回傳切換後的狀態 */
export function toggle(id: string): boolean {
  const ids = read();
  const i = ids.indexOf(id);
  if (i >= 0) ids.splice(i, 1);
  else ids.push(id);
  write(ids);
  return i < 0;
}

export function clear(): void {
  write([]);
}

export function subscribe(fn: (ids: string[]) => void): void {
  window.addEventListener(EVENT, (e) => fn((e as CustomEvent<string[]>).detail));
  // 另一個分頁改動時也跟著更新
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) fn(read());
  });
}
