# 免費商用字體庫 · Free Commercial Fonts

精選**可完全免費商用**的中／日／英字體展示站。卡片即時預覽、示範網站實際套用、字體組合器、授權說明。

- 正式站：https://freefontsforwork.com
- 技術：Astro 5（SSG，`output: 'static'`）＋ UnoCSS ＋ TypeScript
- 部署：Vercel（靜態輸出，無 adapter、無伺服器端邏輯）

---

## 開發

Astro 5 需要 Node 18.17+／20.3+／22+（本專案在 Node 22 開發，`package.json` 未鎖 `engines`）。

```bash
npm install
npm run dev        # 開發伺服器
npm run build      # 建置到 dist/（目前 265 頁）
npm run preview    # 預覽建置結果
npm run gen:og     # 重新產生 og.png 與 PWA 圖示
node scripts/check-download-urls.mjs   # 檢查字體的「取得字型」連結
```

## 專案結構

```
src/
  data/fonts/*.json      # 字體資料，一款一檔（檔名即 slug）
  data/licenses/*.json   # 授權資料（檔名即 id）
  data/articles/*.md     # 字型文章（目前下架，見下方）
  components/pages/*     # 各頁主體
  pages/                 # 薄殼路由：en 置根、zh-Hant/ 與 ja/ 帶前綴
  lib/fonts.ts           # 字體 CSS 網址組裝（子集化的核心）
  lib/loadFont.ts        # injectFontCss：延遲注入、以網址去重
  lib/html.ts            # esc() / jsonScript()：拼 HTML 與 set:html 的跳脫
  lib/site.ts            # 全站設定（網域、Ko-fi、AdSense）
  i18n/ui.ts, content.ts # 三語系翻譯
vercel.json              # 安全標頭與快取策略
```

頁面主體都在 `src/components/pages/*`，`src/pages/**` 只是帶 `locale` 的薄殼。

---

## 新增字體

### 硬性條件

**只收錄完全免費商用的字體。** 需付費授權（含「個人免費、商用需付費」）一律不收。`license.commercialOk` 必須為 `true`，且授權需公開可查。

**廠商「免費商用」字體不收錄**（阿里普惠、鴻蒙、OPPO、方正、站酷、MiSans、LINE Seed 等）—— 非開源、條款可由廠商單方撤銷。只收 OFL / Apache 等開源授權。

### 來源限制（這決定了載入速度）

字體**只能**來自以下兩個可子集化的來源，否則會嚴重拖慢載入：

| 來源 | `source.type` | 子集化方式 |
|---|---|---|
| Google Fonts | `google` | CSS2 `&text=`，卡片預覽只下載預覽字（CJK 由數 MB 降到數 KB） |
| emfont `font.emtech.cc` | `cdn` | unicode-range 分塊 woff2，瀏覽器只抓用得到的區塊 |

查詢可用字體：

```bash
curl https://fonts.google.com/metadata/fonts   # 回應開頭有 )]}' 要先剝掉
curl https://font.emtech.cc/list               # emfont 全表
```

不在這兩處的字體（Sarasa Gothic、IPAex、I.Ming、齊伋體、HanaMin、Iosevka、文泉驛等）需自架數 MB 完整字型檔且無法子集化，**不要加**。

> ⚠️ emfont 的 `CNSKai` / `CNSSung`（全字庫正楷／正宋）雖列在 `/list`，但 `/css/<id>` 實際回 `404 No weights available`，目前不可用。加之前先 `curl` 確認。

### 步驟

1. 新增 `src/data/fonts/<slug>.json`，欄位比照現有檔（`inter.json` 是 Google 範例，`taipei-sans-tc.json` 是 emfont 範例）。
2. `weights` 只列該字體實際提供的字重。
3. 若是 emfont（`type: "cdn"`），還要在 `scripts/check-download-urls.mjs` 的 `officialSources` map 加一筆官方來源連結。
4. **更新 `scripts/check-download-urls.mjs` 裡寫死的預期數量**（`rows.length !== 83`、`google.length !== 70`），否則檢查腳本會 FAIL。
5. **若引入了新的字體 CDN 網域，必須同步更新 `vercel.json` 的 CSP** —— 見下一節。
6. `npm run build && node scripts/check-download-urls.mjs`

---

## ⚠️ CSP 與字體來源是綁在一起的

`vercel.json` 的 Content-Security-Policy **必須列出每一個字體 CDN 網域**，漏掉就會整批字體載入失敗。

這個坑實際發生過：CSP 漏了 `font.emtech.cc`，導致 13 款 emfont 字體被 `style-src-elem` 全部擋下，`document.fonts` 載入 **0 個 face**，字體完全不顯示。

每個字體 CDN 都要同時列在**兩個**指令：

- `style-src` —— CSS 檔（emfont 在 `/css/*`）
- `font-src` —— 字型檔（emfont 在 `/file/*`）

目前的 CSP：

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src  'self' 'unsafe-inline' https://fonts.googleapis.com https://font.emtech.cc;
font-src   'self' data: https://fonts.gstatic.com https://font.emtech.cc;
img-src    'self' data:;
connect-src 'self';
frame-src 'none'; object-src 'none'; base-uri 'self';
form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests
```

`'unsafe-inline'` 不能拿掉 —— `BaseLayout.astro` 的主題／語系 inline script 必須在 first paint 前同步執行，否則會閃爍。

### 怎麼驗證 CSP

`vercel.json` 的標頭在本機 `astro preview` **不會生效**，只有真實部署或自架測試伺服器看得到。寫個小 node server 讀 `vercel.json` 的 `/(.*)` 標頭來服務 `dist/`，再用瀏覽器開。

判讀技巧：`securitypolicyviolation` 事件用動態加的 listener 不一定抓得到，**直接看功能結果更可靠**：

- 字體有沒有載入 → `[...document.fonts].filter(f => f.status === 'loaded')`
- `<base>` 竄改有沒有被擋 → `document.baseURI` 是否仍是原網域
- 外部圖片有沒有被擋 → `img.naturalWidth === 0`

---

## 安全性

- `vercel.json` 的 `/(.*)` 帶 5 個標頭：CSP、`X-Content-Type-Options`、`Referrer-Policy`、`X-Frame-Options`、`Permissions-Policy`
- 全靜態站，無 API route、無伺服器端邏輯、無資料庫、無使用者輸入送到後端
- 網址參數都有驗證：`?fonts=` 走 `bySlug.has()` 白名單、`?q=` 只賦值給 `.value`
- 拼 HTML 一律經 `src/lib/html.ts`：`esc()` 給 `innerHTML` 模板、`jsonScript()` 給 `set:html`（Astro 的 `set:html` **完全不跳脫**，資料含 `</script>` 會逃逸）
- `npm audit` 目前 3 筆皆不適用（2 筆 Astro XSS 需 spread 屬性或 `transition:*`，本專案兩者皆無；esbuild 僅 Windows dev server；sharp 僅建置期）。**不要跑 `npm audit fix --force`** —— 會把 astro 5 跳到 7

## 載入速度

目前狀態良好，改動時注意別破壞這些：

- 首頁 83 張卡片：255 KB raw → **19 KB gzip**
- 全站 JS 合計約 **12 KB**（最大的島是 MixPage 4 KB）
- CSS 單一 47 KB bundle，走 `/_astro/` 的 1 年 immutable 快取，另有 3 KB inline critical CSS
- 字體全部延遲注入（`LazyFonts.astro` 的 IntersectionObserver，`rootMargin: 200px`），捲到才載
- 三個 CDN 都有 `preconnect`，`font-display: swap` 齊全

---

## 部署

推到 `main` 後 Vercel 自動建置。Astro 會被自動偵測，build 指令與輸出目錄不需設定，`vercel.json` 會自動採用。

首次設定：

1. 在 Vercel import 此 repo
2. 加自訂域名 `freefontsforwork.com` 並設為 **Primary**，讓 `*.vercel.app` 301 轉址過去（否則兩個網址都能開，造成重複內容）
3. DNS 指向 Vercel（apex 的 A record 值以 Vercel 面板顯示為準）

部署後驗證：

```bash
curl -I https://freefontsforwork.com    # 確認 5 個安全標頭都有回傳
```

再開首頁抽驗一張 **emfont 字體卡**（台北黑體、得意黑），確認有套用字型而非掉回 fallback。

### Web Analytics

用官方套件 `@vercel/analytics`，在 `BaseLayout.astro` 以 `import Analytics from '@vercel/analytics/astro'` 引入並放在 body 尾端。需在 **Vercel 專案的 Analytics 分頁按啟用**才會開始收資料（未啟用時 `/_vercel/insights/script.js` 回 404，不影響頁面）。

**體積成本**：該元件的 loader 會被 Astro **inline 進每一頁的 HTML**（不是抽成共用檔），約 2.9 KB raw／1.4 KB gzip per page。首頁因此從 18,981 → 20,343 bytes gzip。因為是 inline，換頁不會共用快取。若日後想省掉這段，可改回原生 `<script defer src="/_vercel/insights/script.js">`（本站是 MPA，腳本內建的自動追蹤已足夠，套件的 SPA 路由追蹤用不到）。

正式環境的腳本與回報端點都在同源 `/_vercel/insights/*`（套件內把 mode 寫死為 `production`），所以 CSP 的 `script-src 'self'` 與 `connect-src 'self'` 已涵蓋，**不需要放寬**。Vercel Web Analytics 是 cookieless 的，不需要 cookie 同意橫幅。

### 待填設定（`src/lib/site.ts`）

| 欄位 | 留空時的行為 |
|---|---|
| `donate.kofi` | `DonateButton` 不渲染 |
| `ads.adsenseClient` | 廣告不載入 |

> 啟用 AdSense 時**必須同步放寬 CSP**，否則廣告會被完全擋下。要加回哪四個指令寫在 `src/lib/site.ts` 的 `ads` 欄位註解裡。

---

## 文章功能目前暫時下架

文章與 RSS 尚未完成，首版不出。作法是 Astro 的底線前綴規則（`src/pages/` 下 `_` 開頭不進路由）：

- `src/pages/{,ja/,zh-Hant/}_articles/`
- `src/pages/{,ja/,zh-Hant/}_rss.xml.ts`

同時移除了 4 處引用：`Header.astro` 的 nav 項與 `isArticleDetail` 判斷、`BaseLayout.astro` 的 RSS `<link rel="alternate">` 與 `feedPath` import、`robots.txt.ts` 的 Feed 行。

**復原方式**：把上述 6 個名字的底線拿掉，再還原那 4 處引用即可。元件（`ArticlesListPage` / `ArticlePage`）、`src/lib/feed.ts`、`src/data/articles/*.md` 與 i18n 字串全部保留未動。

## i18n

三語系，英文置根：`/`(en) + `/zh-Hant/` + `/ja/`。翻譯在 `src/i18n/ui.ts` 與 `content.ts`，路徑工具在 `src/lib/i18n.ts`。

首頁有瀏覽器語系自動導向（僅英文根路徑、每 session 一次、尊重 `localStorage.lang`）。字體名稱顯示規則：`locale === 'zh-Hant' ? name.zh : name.en`。
