/** 全站設定：品牌名稱、正式網址與外部服務帳號的唯一來源 */
export const site = {
  name: 'Free Fonts for Work',
  nameEn: 'Free Fonts for Work',
  url: 'https://freefontsforwork.com',
  description:
    '100% open-source, free-for-commercial CJK & Latin fonts with live previews, demo sites, font stack playground, and commercial-use license guides.',
  locale: 'en',
  author: 'Free Fonts for Work',

  /** 贊助平台帳號：填入對應 handle 後贊助按鈕會自動啟用 */
  donate: {
    kofi: '', // 例如 'freefontsforwork'（https://ko-fi.com/freefontsforwork）
    buyMeACoffee: '', // 例如 'freefontsforwork'（https://buymeacoffee.com/freefontsforwork）
    githubSponsors: '', // 例如 'yourname'（https://github.com/sponsors/yourname）
  },

  /** 聯絡與回報管道（留空則不在頁面上露出無效連結） */
  contact: {
    email: '', // 例如 'hello@freefontsforwork.com'
    githubRepo: '', // 例如 'https://github.com/yourname/font-web'
    formUrl: '', // 例如 Tally / Google Forms 連結
  },

  /**
   * Google AdSense。填入 client id 後 AdSlot 才會載入廣告。
   *
   * ⚠️ 首發不開廣告，`vercel.json` 的 CSP 已把廣告網域全部收掉。要啟用廣告時，
   * 除了填這裡，還必須同步把 CSP 的四個指令加回去，否則廣告會被整個擋下：
   *   script-src  ＋ https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net
   *   connect-src ＋ https://pagead2.googlesyndication.com https://*.doubleclick.net
   *   frame-src   'none' → https://googleads.g.doubleclick.net https://tpc.googlesyndication.com
   *   img-src     'self' data: → 'self' data: https:
   */
  /** Search Console / Bing Webmaster 驗證碼（若已用 DNS 驗證則可留空） */
  verification: {
    google: '',
    bing: '',
  },

  ads: {
    adsenseClient: '', // 例如 'ca-pub-xxxxxxxxxxxxxxxx'
  },

  /**
   * Google Analytics 4。留空則 `GoogleAnalytics.astro` 不渲染、不載入任何 Google 腳本。
   * 對應 GA 帳戶「Free Fonts for Work」(411665861) → 資源 558560712 → 網站串流 16629038847。
   * 與 Vercel Web Analytics 並存（後者無 cookie，見 BaseLayout 的 <Analytics />）。
   * ⚠️ 換載入方式或加 Google Signals／廣告功能時，要同步檢查 `vercel.json` 的 CSP 與隱私權政策。
   */
  analytics: {
    gaMeasurementId: 'G-9GKVGREMZZ',
  },
} as const;
