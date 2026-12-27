# Free Fonts for Work

精選**可完全免費商用**的中／日／韓／英字體展示站。卡片即時預覽、示範網站實際套用、字體組合器、授權說明。

- 正式站：https://freefontsforwork.com
- 技術：Astro 5（SSG，`output: 'static'`）＋ UnoCSS ＋ TypeScript
- 部署：Vercel（靜態輸出，無 adapter、無伺服器端邏輯）

---

## 開發

Astro 5 需要 Node 18.17+／20.3+／22+（本專案在 Node 22 開發，`package.json` 未鎖 `engines`）。

```bash
npm install
npm run dev        # 開發伺服器
npm run build      # 建置到 dist/（目前 586 頁）
npm run preview    # 預覽建置結果
npm run gen:og     # 重新產生 og.png 與 PWA 圖示
npm run validate   # 驗證字體 YAML、授權 JSON、CSP 網域與 7 語系術語表
npm run check:urls # 檢查字體的「取得字型」連結
npm run check      # 執行全部資料驗證
```

## 專案結構

```
src/
  data/fonts/*.yaml      # 字體資料，一款一檔（檔名即 slug）
  data/licenses/*.json   # 授權資料（檔名即 id）
  data/articles/*.md     # 字型文章（目前下架，見下方）
docs/
  style-guide.md         # 內容風格指南
  glossary.yaml          # 7 語系術語表（es / pt-BR 為預留）
  components/pages/*     # 各頁主體
  pages/                 # 薄殼路由：en 置根，zh-Hant/、zh-Hans/、ja/、ko/ 帶前綴
  lib/fonts.ts           # 字體 CSS 網址組裝（子集化的核心）、字體顯示名稱 fontDisplayName()
  lib/loadFont.ts        # injectFontCss：延遲注入、以網址去重
  lib/pageLifecycle.ts   # onPageLoad()：換頁過場下的腳本生命週期（必讀）
  lib/clipboard.ts       # copyWithFeedback()：複製＋成功/失敗回饋
  lib/html.ts            # esc() / jsonScript()：拼 HTML 與 set:html 的跳脫
  lib/site.ts            # 全站設定（網域、Ko-fi、AdSense）
  i18n/ui.ts, content.ts # 五語系翻譯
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

1. 新增 `src/data/fonts/<slug>.yaml`，欄位比照現有檔（`inter.yaml` 是 Google 範例，`taipei-sans-tc.yaml` 是 emfont 範例）。
2. `weights` 只列該字體實際提供的字重，`license.tier` 固定為 `A`（只收開源授權）。
3. 若是 emfont（`type: "cdn"`），還要在 `scripts/check-download-urls.mjs` 的 `officialSources` map 加一筆官方來源連結。
4. **若引入了新的字體 CDN 網域，必須同步更新 `vercel.json` 的 CSP**（`npm run validate` 會自動檢查） —— 見下一節。
5. `npm run check && npm run build`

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
script-src 'self' 'unsafe-inline' https://*.googletagmanager.com;
style-src  'self' 'unsafe-inline' https://fonts.googleapis.com https://font.emtech.cc;
font-src   'self' data: https://fonts.gstatic.com https://font.emtech.cc;
img-src    'self' data: https://*.google-analytics.com https://*.googletagmanager.com;
connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com;
frame-src 'none'; object-src 'none'; base-uri 'self';
form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests
```

Google 的網域只為 Google Analytics 4 而加（見「部署 → Google Analytics 4」），字體相關的只有 `style-src` 與 `font-src` 那兩行。

`'unsafe-inline'` 不能拿掉 —— `BaseLayout.astro` 的主題／語系 inline script 必須在 first paint 前同步執行，否則會閃爍；GA 的 bootstrap 也是 head 裡的 inline script。

### 怎麼驗證 CSP

`vercel.json` 的標頭在本機 `astro preview` **不會生效**，只有真實部署或自架測試伺服器看得到。寫個小 node server 讀 `vercel.json` 的 `/(.*)` 標頭來服務 `dist/`，再用瀏覽器開。

判讀技巧：`securitypolicyviolation` 事件用動態加的 listener 不一定抓得到，**直接看功能結果更可靠**：

- 字體有沒有載入 → `[...document.fonts].filter(f => f.status === 'loaded')`
- `<base>` 竄改有沒有被擋 → `document.baseURI` 是否仍是原網域
- 外部圖片有沒有被擋 → `img.naturalWidth === 0`

---

## ⚠️ 換頁過場：新增的 `<script>` 一定要用 `onPageLoad()`

全站啟用了 Astro View Transitions（`BaseLayout.astro` 的 `<ClientRouter />`）。這件事會改變用戶端腳本的執行模型：

**module script 一個 URL 只會執行一次。** 換頁時 DOM 被換掉，但腳本不會再跑一次。所以在元件 `<script>` 裡直接呼叫 setup 是錯的 —— 第一次換頁之後，該頁所有互動就死了。

正確寫法一律走 `src/lib/pageLifecycle.ts`：

```ts
import { onPageLoad } from '@/lib/pageLifecycle';

onPageLoad(() => {
  // 這裡的程式碼每次頁面顯示都會跑（含首次載入）
  const el = document.querySelector('...');
  const onScroll = () => {};
  window.addEventListener('scroll', onScroll);

  // 掛在 window / document 上的監聽器必須回傳 cleanup，
  // 否則每換一頁就多累積一組，而且閉包還抓著已離開文件的舊節點。
  return () => window.removeEventListener('scroll', onScroll);
});
```

只綁在頁面自身元素上的事件不必回傳 cleanup（那些節點本來就會被丟掉）。

其他三個相關的坑：

- **`loadFont.ts` 的去重快取**：`loaded` Set 在模組層不會被換頁重置，但它注入的 `<link>` 會被清掉。注入時已加 `data-astro-transition-persist` 保留，`LazyFonts` 也會在每次 `astro:page-load` 呼叫 `syncFromDom()` 以 DOM 為準校正。**改動字體載入邏輯時，務必實際點連結換頁後再確認字體有載入**，只看單頁測不出來。
- **Header 不要加 `transition:persist`**：持久化會讓 `aria-current` 停在舊頁面的導覽項，而且重跑 setup 會重複綁事件。
- **`is:inline` 的 head script 不用改**：主題腳本寫的是 `<html>` 的 dataset（`<html>` 換頁時保留），語系導向腳本只作用於 `/` 且本來就不該重跑。

CSP **不需要放寬** —— ClientRouter 是同源 bundle，`script-src 'self'` 已涵蓋。

## 動畫

全部集中在 `src/styles/global.css`，純 CSS、無 JS 動畫套件。原則：只動 `opacity` 與 `transform`（不觸發 layout），時長 150–300ms。

- 卡片進場 `fade-up`：首頁 83 張卡**只有前 12 張有梯次延遲**（`:nth-child`），其餘一起淡入。逐張延遲會讓整面牆「慢慢長出來」，反而拖慢感知速度。篩選時 `hidden` 的移除會重新觸發這段動畫，順便當作結果切換的過場。
- `.is-visible`（回到頂端）、`.is-pop`（收藏星星）、`.is-copied`（複製回饋）由 JS 加 class 觸發。
- **`prefers-reduced-motion` 區塊要一起維護**：除了 duration，還必須歸零 `animation-delay` / `transition-delay`，並另外覆寫 `::view-transition-old/new`（`*` 選擇器管不到 view transition 偽元素）。

## 安全性

- `vercel.json` 的 `/(.*)` 帶 5 個標頭：CSP、`X-Content-Type-Options`、`Referrer-Policy`、`X-Frame-Options`、`Permissions-Policy`
- 全靜態站，無 API route、無伺服器端邏輯、無資料庫、無使用者輸入送到後端
- 網址參數都有驗證：`?fonts=` 走 `bySlug.has()` 白名單、`?q=` 只賦值給 `.value`
- 拼 HTML 一律經 `src/lib/html.ts`：`esc()` 給 `innerHTML` 模板、`jsonScript()` 給 `set:html`（Astro 的 `set:html` **完全不跳脫**，資料含 `</script>` 會逃逸）
- `npm audit` 目前 3 筆皆不適用（2 筆 Astro XSS 需 spread 屬性或 `transition:*`，本專案兩者皆無；esbuild 僅 Windows dev server；sharp 僅建置期）。**不要跑 `npm audit fix --force`** —— 會把 astro 5 跳到 7

## 載入速度

目前狀態良好，改動時注意別破壞這些：

- 首頁 83 張卡片：**20.9 KB gzip**
- 全站 JS 合計 **13.6 KB gzip**，其中 ClientRouter 就佔 5.4 KB；其餘所有腳本加起來 8.2 KB
- CSS 單一 52 KB raw／**10.6 KB gzip** bundle，走 `/_astro/` 的 1 年 immutable 快取，另有 inline critical CSS（`global.css` 的內容會被 inline 進每一頁）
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

正式環境的腳本與回報端點都在同源 `/_vercel/insights/*`（套件內把 mode 寫死為 `production`），所以 CSP 的 `script-src 'self'` 與 `connect-src 'self'` 已涵蓋，**不需要放寬**。Vercel Web Analytics 是 cookieless 的，不受 cookie 同意橫幅管轄（橫幅只管 GA）。

### Google Analytics 4（多數地區預設載入，歐洲經濟區／英國／瑞士同意後才載入）

與 Vercel Web Analytics 並存，評估 ID 在 `src/lib/site.ts` 的 `analytics.gaMeasurementId`（留空就整套不渲染）。

- `src/components/GoogleAnalytics.astro`：放在 `BaseLayout.astro` 的 `<head>`（主題／語系 inline script 之後、`<ClientRouter />` 之前），**每一頁都要有、位置一致**（含 `chrome={false}` 的 404），ClientRouter 換頁時才會保留同一段 inline script、只執行一次。gtag.js 是在執行期插入，所以 HTML 裡不會有靜態的 `googletagmanager.com` `<script src>`。廣告相關 consent 一律 denied，不開 Google Signals。
- **地區預設值**：訪客沒選過時，inline script 抓同源的 `/consent-mode.json`。`vercel.json` 的 rewrites 依 `x-vercel-ip-country` 改寫到 `public/consent-mode/notice.json`（預設收集、橫幅告知可關閉）或 `ask.json`（同意前**完全不載入 gtag.js、不對 Google 發任何請求**）。要調整哪些國家先詢問，改 rewrites 的國家清單，並同步 `privacyContent`。
  - 判斷失敗、逾時、沒有地區資訊、瀏覽器送出 Global Privacy Control，一律當 `ask`。
  - 訪客選過就以選擇為準；拒絕過的人不會被重新開啟。
  - 預設收集只在 `site.url` 的網域生效，本機與預覽網址要按「同意」才會載入。
  - ⚠️ 不要在 `public/` 放實體的 `consent-mode.json`：檔案優先於 rewrite，會讓所有地區拿到同一個值。`astro dev`／`preview` 沒有 rewrite，本機一律是 `ask`。
- `src/components/ConsentBanner.astro`：同意橫幅，放在 `<body>`，不受 `chrome` 影響、每頁都有。選擇存在 localStorage 的 `analytics-consent`，讀寫集中在 `src/lib/consent.ts`（inline script 無法 import，key 與事件名稱以 `define:vars` 帶進 `GoogleAnalytics.astro`）。
- 撤回同意的入口：任何帶 `data-consent-open` 的元素都會重新叫出橫幅，目前是頁尾「Cookie 設定」按鈕（`Footer.astro`，只在有設 GA 時渲染）。隱私權政策有寫到這個入口，別拿掉。
- 自訂事件由 `src/lib/analytics.ts` 同時送往 Vercel（`window.va`）與 GA（`window.gtag`，載入 GA 後才存在）。例外是首頁搜尋的 `search` 事件：搜尋字詞是訪客自己打的文字，**只送 GA、不送 Vercel**（該檔的 `GA_ONLY`），隱私權政策第 3 節是照這個行為寫的。
- ⚠️ **GA 後台的「頁面根據瀏覽器記錄事件而變更」必須保持關閉**（資料串流 → 加強型評估 → 網頁瀏覽 → 進階設定）。第一頁的 `page_view` 由 gtag 自動送出，之後每次 ClientRouter 換頁由本站在 `astro:page-load` 補送一次；首頁篩選器與組合器會用 `history.replaceState` 改網址，那個選項打開會把每次 replaceState 都算成瀏覽、換頁也會重複計算。細節見元件開頭註解。
- 改載入方式（例如換 GTM 容器）、開 Google Signals 或廣告功能時，要同步檢查 CSP 與 `src/i18n/content.ts` 的 `privacyContent`（五語系）。

#### GA 後台設定（程式碼看不到，改事件時要同步）

GA 資源 558560712（帳戶「Free Fonts for Work」）。以下是 2026-12-28 的設定：

**自訂維度**（管理 → 資料顯示 → 自訂定義，範圍皆為「事件」）。事件參數要註冊成自訂維度才會出現在報表與探索裡，**而且不會回溯**，只對註冊之後收到的資料有效。

| 維度名稱 | 事件參數 | 來自哪些事件 |
|---|---|---|
| Font | `font` | `get_font`、`copy_embed`、`toggle_favorite` |
| Embed kind | `kind` | `copy_embed` |
| Font provider | `provider` | `get_font` |
| Favorite action | `action` | `toggle_favorite` |
| Mix font count | `count` | `copy_mix_css`、`share_mix` |
| Search results | `results` | `search`（名稱比對到幾款字體，0 代表站上沒有） |

- `search` 事件的 `search_term` 是 GA 內建維度「搜尋字詞」，不用註冊。
- ⚠️ 在 `src/lib/analytics.ts` 的 `AnalyticsEvents` 新增參數時，要到後台註冊同名的自訂維度。

**重要事件**（管理 → 資料顯示 → 事件）：`get_font`、`copy_embed`，每次事件計一次、不設預設價值（設了會讓報表出現假的營收數字）。

**資料保留**（管理 → 資料收集和修改 → 資料保留）：事件資料 14 個月（預設是 2 個月，會限制「探索」能回看的範圍）。

#### 去哪裡看數據

- **GA → 報表**：流量來源（獲客）、各頁瀏覽（參與 → 網頁和畫面）、事件次數（參與 → 事件）。不含拒絕的訪客，以及歐洲經濟區／英國／瑞士尚未同意的訪客。
- **GA → 探索 →「字體站分析」**：用上面的自訂維度拆解的表都在這份探索報表裡（標準報表預設不顯示自訂維度），日期範圍預設過去 28 天。要新的切法就在裡面加分頁。探索報表屬於建立它的 Google 帳號，其他人要看得先在報表右上角分享。
  - **字體排行**：列 Font × 欄 事件名稱，只算 `get_font`、`copy_embed`、`toggle_favorite`。
  - **嵌入格式**：列 Embed kind，只算 `copy_embed`。
  - **搜尋字詞**：列 搜尋字詞＋Search results，只算 `search`。
  - **來源×到達網頁**：列 工作階段來源/媒介＋到達網頁，值是工作階段、互動工作階段、活躍使用者、瀏覽。
  - **瀏覽路徑**：路徑探索，起點 `session_start`，步驟節點是網頁路徑；點節點展開下一步。
- **Vercel → 專案 `freefonts` → Analytics**：含拒絕或未同意 GA 的訪客，數字比 GA 完整，但免費方案只保留 31 天，也看不到自訂事件。

### 待填設定（`src/lib/site.ts`）

| 欄位 | 留空時的行為 |
|---|---|
| `donate.kofi`（目前已填：`freefontsforwork`） | `DonateButton` 不渲染，關於頁改顯示「贊助管道即將開放」的替代文字 |
| `ads.adsenseClient` | 廣告不載入 |
| `analytics.gaMeasurementId`（目前已填） | GA、同意橫幅與頁尾「Cookie 設定」都不渲染 |

> 啟用 AdSense 時**必須同步放寬 CSP**，否則廣告會被完全擋下。要加回哪四個指令寫在 `src/lib/site.ts` 的 `ads` 欄位註解裡。

---

## 文章功能目前暫時下架

文章與 RSS 尚未完成，首版不出。作法是 Astro 的底線前綴規則（`src/pages/` 下 `_` 開頭不進路由）：

- `src/pages/{,zh-Hant/,zh-Hans/,ja/,ko/}_articles/`
- `src/pages/{,zh-Hant/,zh-Hans/,ja/,ko/}_rss.xml.ts`

同時移除了 4 處引用：`Header.astro` 的 nav 項與 `isArticleDetail` 判斷、`BaseLayout.astro` 的 RSS `<link rel="alternate">` 與 `feedPath` import、`robots.txt.ts` 的 Feed 行。

**復原方式**：把上述 10 個名字的底線拿掉，再還原那 4 處引用即可。元件（`ArticlesListPage` / `ArticlePage`）、`src/lib/feed.ts`、`src/data/articles/*.md` 與 i18n 字串全部保留未動。

## 使用說明頁 `/guide`

站上有不少功能不講就不會被發現（組合器的 `?fonts=` 分享連結、可直接編輯的預覽區、分類 chips 是單選、收藏只存在本機⋯）。說明頁把這些集中整理，另外在最容易誤解的 6 處加了就地提示。

- 內容資料：`src/i18n/content.ts` 的 `guideSections`（五語系，結構 `{ icon, title, items: [{ title, desc, note? }] }`）
- 頁面主體：`src/components/pages/GuidePage.astro`；薄殼 `src/pages/{,zh-Hant/,zh-Hans/,ja/,ko/}guide.astro`
- **新增 section 用到新圖示時，記得加進 `uno.config.ts` 的 `safelist`** —— 資料驅動的 class 不會被 UnoCSS 掃到

收錄原則：**只寫「不講就不會知道」的事**。畫面上已有文字標示的功能不必重複。

## i18n

五語系，英文置根：`/`(en) + `/zh-Hant/` + `/zh-Hans/` + `/ja/` + `/ko/`。語系清單、`htmlLang`、`ogLocale`、`intlLocale` 的單一來源是 `src/lib/i18n.ts`（`astro.config.mjs`、內容 schema、`validate-data.mjs` 都從這裡讀）。翻譯在 `src/i18n/ui.ts` 與 `content.ts`，兩者每個語系的鍵與陣列長度必須一致；授權說明的多語文字在 `src/data/licenses/*.json`。

**新增語系**：在 `locales` 加一筆並補齊 `ui.ts`、`content.ts`、`demoCopy.ts`（若是新的 CJK 字集）、授權 JSON、`docs/glossary.yaml`，再複製一份 `src/pages/ja/` 的薄殼（含 `_articles/`、`_rss.xml.ts`）把 `locale` 換掉。

首頁有瀏覽器語系自動導向（僅英文根路徑、每 session 一次、尊重 `localStorage.lang`）：`ko*`→`/ko/`、`ja*`→`/ja/`；`zh-TW`／`zh-HK`／`zh-MO` 或含 `Hant` → `/zh-Hant/`，其他 `zh*` → `/zh-Hans/`。規則寫在 `BaseLayout.astro` 與 `404.astro` 兩處，改一處要同步另一處。

字體名稱顯示一律走 `src/lib/fonts.ts` 的 `fontDisplayName(font, locale)`（主名＋副名），不要在元件裡自己判斷：

| 介面語系 | 主名 | 副名 |
| --- | --- | --- |
| `zh-Hant` | `name.zh` | `name.en` |
| `zh-Hans` | `name['zh-Hans'] ?? name.zh` | `name.en` |
| `ko` | `name.ko ?? name.en` | 字體的母語名 |
| `en`、`ja` | `name.en` | 字體的母語名 |

「母語名」：支援 `ko` 的字體用 `name.ko`；只支援簡中（不含繁中）的用 `name['zh-Hans']`；其餘用 `name.zh`。副名與主名相同時改顯示 `name.en`，仍相同就不顯示。搜尋比對（`fontSearchText()`）涵蓋所有名稱變體。

預覽樣本語言（`src/lib/sampleLang.ts`、`src/lib/demoCopy.ts`）：繁中、簡中、日文、韓文只在字體 `scripts` 或 `sampleScripts` 含該字集時提供，英文永遠提供；預設是介面語系本身的樣本（字體支援時），否則取字體第一個 CJK 字集，再否則英文。字體沒有介面語系的字時，字體頁會顯示一行提示（`t.demo.sampleMissing`）說明原因。

卡片預覽文字（`cardPreview()`）與首頁推薦排序（`localeRank()`）也看介面語系：字體支援訪客語言時顯示該語言，並排在前面（先是為該語言設計的字體，再來是 `sampleScripts` 有標的）；不支援時維持 `previewText`。英文介面不改排序，只在 `previewText` 沒有英文字時補上英文。

`sampleScripts` 是「設計字集以外、字型檔實際也有字」的 CJK 語言，例如源石黑體有日文、韓文與簡中。它只開放樣本，**不影響**首頁字集篩選與字集標籤，因為這些字體的漢字仍是原設計地區的寫法。標註條件（以網站實際載入的 woff2 檢查）：`demoCopy` 該語言的文字全部有字，而且常用字表覆蓋率達 98%（繁中 Big5 漢字、簡中 GB2312 一級、日文假名＋JIS 第一水準、韓文 KS X 1001 諺文）。寒蟬圓黑體與巧克力黑體的日文只缺中點「・」，視為通過。
