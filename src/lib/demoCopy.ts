export interface DemoCopy {
  badge: string;
  title: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  featuresTitle: string;
  features: { title: string; desc: string }[];
  articleTitle: string;
  paragraphs: string[];
  quote: string;
  quoteBy: string;
  specimenTitle: string;
  pangram: string;
  weightsHeading: string;
  trackingHeading: string;
  leadingHeading: string;
  // UI 元件展示（小尺寸介面下的可讀性）
  uiTitle: string;
  uiNav: string[];
  uiBtnPrimary: string;
  uiBtnSecondary: string;
  uiBtnText: string;
  uiFieldLabel: string;
  uiFieldValue: string;
  uiFieldHint: string;
  uiTags: string[];
  // 數字與表格
  numbersTitle: string;
  numbersPriceLabel: string;
  numbersPrice: string;
  numbersPercentLabel: string;
  numbersPercent: string;
  numbersDateLabel: string;
  numbersDate: string;
  tableHeaders: string[];
  tableRows: string[][];
}

export const demoCopy: Record<'zh-Hant' | 'en' | 'ja', DemoCopy> = {
  'zh-Hant': {
    badge: '字體示範網站',
    title: '用好的字體，說好一個故事',
    lead: '這是一個示範用的假網站，整頁都套用了你剛剛點選的字體。往下捲動，看看它在不同字級、字重、字距與行高下的實際表現。',
    ctaPrimary: '立即開始',
    ctaSecondary: '了解更多',
    featuresTitle: '為什麼字體很重要',
    features: [
      { title: '易讀性', desc: '好的內文字體讓長篇閱讀不費力，降低視覺疲勞。' },
      { title: '一致性', desc: '完整的字重讓標題、內文與註解層次分明卻協調。' },
      { title: '個性', desc: '字體是品牌的聲音，未開口就先傳達了氣質與態度。' },
    ],
    articleTitle: '關於排版的一些想法',
    paragraphs: [
      '排版的本質，是把文字安放在恰當的位置，讓讀者幾乎察覺不到設計的存在，卻能順暢地一路讀下去。字級決定了資訊的輕重，行高影響了呼吸的節奏，而字距則在細微處左右著整體的鬆緊。',
      '同一款字體，放大成標題時展現骨架與個性，縮小為內文時則要退居幕後、成全內容。這正是我們把每款字體都放進真實情境示範的原因——只有實際套用，你才會知道它是否適合你的專案。',
    ],
    quote: '字體設計是凍結的音樂，節奏就藏在字與字的間距裡。',
    quoteBy: '— 一位不願具名的排版師',
    specimenTitle: '字級與字重一覽',
    pangram: '視覺設計 Typography 的重點在於平衡 0123456789',
    weightsHeading: '所有可用字重',
    trackingHeading: '字距 Letter-spacing',
    leadingHeading: '行高 Line-height',
    uiTitle: '介面元件',
    uiNav: ['總覽', '專案', '團隊成員', '設定'],
    uiBtnPrimary: '建立專案',
    uiBtnSecondary: '匯入檔案',
    uiBtnText: '查看說明文件',
    uiFieldLabel: '專案名稱',
    uiFieldValue: '2026 年度品牌識別改版',
    uiFieldHint: '名稱會顯示在側欄與分享連結中，之後可隨時修改。',
    uiTags: ['已發佈', '待審核', '草稿'],
    numbersTitle: '數字與表格',
    numbersPriceLabel: '月費',
    numbersPrice: 'NT$1,280',
    numbersPercentLabel: '較上月成長',
    numbersPercent: '+24.8%',
    numbersDateLabel: '結算日',
    numbersDate: '2026/03/31',
    tableHeaders: ['方案', '用量', '價格'],
    tableRows: [
      ['入門', '10,000', 'NT$0'],
      ['專業', '250,000', 'NT$1,280'],
      ['企業', '3,600,000', 'NT$14,800'],
    ],
  },
  en: {
    badge: 'Font Demo Site',
    title: 'Tell a better story with better type',
    lead: 'This is a demo site — every element on this page uses the font you just picked. Scroll down to see how it performs across sizes, weights, letter-spacing and line-height.',
    ctaPrimary: 'Get Started',
    ctaSecondary: 'Learn More',
    featuresTitle: 'Why type matters',
    features: [
      { title: 'Readability', desc: 'A good body font makes long reads effortless and reduces eye strain.' },
      { title: 'Consistency', desc: 'A full range of weights keeps headings, body and captions in harmony.' },
      { title: 'Personality', desc: 'Type is a brand’s voice — it speaks before a single word is read.' },
    ],
    articleTitle: 'A few thoughts on typography',
    paragraphs: [
      'Good typography places words exactly where they belong, so the reader barely notices the design yet glides through the text. Size sets the hierarchy, line-height sets the rhythm, and letter-spacing quietly tunes the overall texture.',
      'The same typeface reveals its skeleton and character at display sizes, then steps back to serve the content at body sizes. That is exactly why we show every font in a real context — only in use will you know if it fits your project.',
    ],
    quote: 'Typography is frozen music; the rhythm hides in the space between letters.',
    quoteBy: '— an anonymous typesetter',
    specimenTitle: 'Sizes & weights at a glance',
    pangram: 'The quick brown fox jumps over the lazy dog 0123456789',
    weightsHeading: 'All available weights',
    trackingHeading: 'Letter-spacing',
    leadingHeading: 'Line-height',
    uiTitle: 'Interface elements',
    uiNav: ['Overview', 'Projects', 'Members', 'Settings'],
    uiBtnPrimary: 'Create project',
    uiBtnSecondary: 'Import files',
    uiBtnText: 'Read the docs',
    uiFieldLabel: 'Project name',
    uiFieldValue: 'Brand identity refresh 2026',
    uiFieldHint: 'Shown in the sidebar and on shared links. You can change it later.',
    uiTags: ['Published', 'In review', 'Draft'],
    numbersTitle: 'Numerals & tables',
    numbersPriceLabel: 'Monthly',
    numbersPrice: '$39.00',
    numbersPercentLabel: 'vs. last month',
    numbersPercent: '+24.8%',
    numbersDateLabel: 'Billing date',
    numbersDate: '2026/03/31',
    tableHeaders: ['Plan', 'Usage', 'Price'],
    tableRows: [
      ['Starter', '10,000', '$0'],
      ['Pro', '250,000', '$39'],
      ['Enterprise', '3,600,000', '$449'],
    ],
  },
  ja: {
    badge: 'フォントデモサイト',
    title: '良いフォントで、物語をより良く語る',
    lead: 'これはデモ用の架空サイトで、ページ全体に今選んだフォントが適用されています。下にスクロールして、各文字サイズ・ウェイト・字間・行間での見え方を確かめてください。',
    ctaPrimary: 'はじめる',
    ctaSecondary: '詳しく見る',
    featuresTitle: 'なぜフォントが大切か',
    features: [
      { title: '可読性', desc: '良い本文用フォントは長文の読書を楽にし、目の疲れを軽減します。' },
      { title: '一貫性', desc: '豊富なウェイトが見出し・本文・キャプションの調和を保ちます。' },
      { title: '個性', desc: 'フォントはブランドの声——一文字も読まれる前から語りかけます。' },
    ],
    articleTitle: 'タイポグラフィについての覚え書き',
    paragraphs: [
      '良いタイポグラフィは文字をあるべき場所に置き、読者が設計をほとんど意識せずに読み進められるようにします。文字サイズが情報の軽重を決め、行間がリズムをつくり、字間が全体の質感を静かに整えます。',
      '同じフォントでも、大きな見出しでは骨格と個性を見せ、本文サイズでは一歩下がって内容を支えます。だからこそ私たちはすべてのフォントを実際の文脈で見せます——使ってみて初めて、それがあなたのプロジェクトに合うか分かるのです。',
    ],
    quote: 'タイポグラフィは凍った音楽。リズムは文字と文字の間に潜んでいる。',
    quoteBy: '— 匿名の組版者',
    specimenTitle: 'サイズとウェイト一覧',
    pangram: 'いろはにほへと 視覚デザイン Typography 0123456789',
    weightsHeading: '利用可能なすべてのウェイト',
    trackingHeading: '字間 Letter-spacing',
    leadingHeading: '行間 Line-height',
    uiTitle: 'UI パーツ',
    uiNav: ['概要', 'プロジェクト', 'メンバー', '設定'],
    uiBtnPrimary: 'プロジェクトを作成',
    uiBtnSecondary: 'ファイルを読み込む',
    uiBtnText: 'ドキュメントを見る',
    uiFieldLabel: 'プロジェクト名',
    uiFieldValue: '2026年 ブランドリニューアル',
    uiFieldHint: 'サイドバーと共有リンクに表示されます。あとから変更できます。',
    uiTags: ['公開中', 'レビュー待ち', '下書き'],
    numbersTitle: '数字と表組み',
    numbersPriceLabel: '月額',
    numbersPrice: '¥5,800',
    numbersPercentLabel: '前月比',
    numbersPercent: '+24.8%',
    numbersDateLabel: '請求日',
    numbersDate: '2026/03/31',
    tableHeaders: ['プラン', '利用量', '料金'],
    tableRows: [
      ['スターター', '10,000', '¥0'],
      ['プロ', '250,000', '¥5,800'],
      ['エンタープライズ', '3,600,000', '¥66,000'],
    ],
  },
};
