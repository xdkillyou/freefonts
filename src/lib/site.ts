/** 全站設定：正式上線前填入實際帳號 / 網域即可 */
export const site = {
  name: '免費商用字體庫',
  nameEn: 'Free Commercial Fonts',
  url: 'https://font-web.vercel.app',
  description:
    '精選可免費商用的中英文字體，卡片即時預覽字體樣貌，點進去還能在示範網站中看到各種字級、字重、字距與行高的實際效果。所有字體皆確認為免費商用授權。',
  locale: 'zh-Hant',
  author: 'Font Web',

  /** 捐款（Ko-fi）。填入 handle 後 DonateButton 才會啟用 */
  donate: {
    kofi: '', // 例如 'yourname'（https://ko-fi.com/yourname）
  },

  /** Google AdSense。填入 client id 後 AdSlot 才會載入廣告 */
  ads: {
    adsenseClient: '', // 例如 'ca-pub-xxxxxxxxxxxxxxxx'
  },
} as const;
