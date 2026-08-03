// 字串拼 HTML 時的跳脫工具。字體 / 文章 / i18n 資料雖然目前全由 repo 控制，
// 但一旦接受外部貢獻就會直接變成注入點，故所有插值都先過這裡。

/** 供 innerHTML 模板字串使用：文字內容與屬性值皆適用（含 " 的跳脫） */
export function esc(s: string): string {
  return s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

/**
 * 供 <script set:html> 使用。Astro 的 set:html 完全不跳脫，資料若含 `</script>`
 * 會提前關閉標籤並注入 HTML。把 `<` 換成 `<` —— 在 JSON 中兩者等價，
 * 解析結果不變，但不可能再構成標籤。
 */
export function jsonScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
