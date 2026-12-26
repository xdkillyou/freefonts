import type { SampleLang } from '@/lib/sampleLang';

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

/** 示範網站文案，依樣本語言（與站台語系獨立，見 src/lib/sampleLang.ts）。各語系使用在地貨幣與用語 */
export const demoCopy: Record<SampleLang, DemoCopy> = {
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
  'zh-Hans': {
    badge: '字体演示网站',
    title: '用好的字体，讲好一个故事',
    lead: '这是一个用于演示的虚拟网站，整页都应用了你刚才选中的字体。向下滚动，看看它在不同字号、字重、字间距与行高下的实际表现。',
    ctaPrimary: '立即开始',
    ctaSecondary: '了解更多',
    featuresTitle: '为什么字体很重要',
    features: [
      { title: '易读性', desc: '好的正文字体让长篇阅读毫不费力，减轻视觉疲劳。' },
      { title: '一致性', desc: '完整的字重让标题、正文与注释层次分明又彼此协调。' },
      { title: '个性', desc: '字体是品牌的声音，还没开口就先传达了气质与态度。' },
    ],
    articleTitle: '关于排版的一些想法',
    paragraphs: [
      '排版的本质，是把文字安放在恰当的位置，让读者几乎察觉不到设计的存在，却能顺畅地一路读下去。字号决定了信息的轻重，行高影响着呼吸的节奏，而字间距则在细微之处左右着整体的疏密。',
      '同一款字体，放大成标题时展现骨架与个性，缩小为正文时则要退居幕后、成全内容。这正是我们把每款字体都放进真实场景演示的原因——只有实际用上，你才会知道它是否适合你的项目。',
    ],
    quote: '字体设计是凝固的音乐，节奏就藏在字与字的间距里。',
    quoteBy: '— 一位不愿具名的排版师',
    specimenTitle: '字号与字重一览',
    pangram: '视觉设计 Typography 的关键在于平衡 0123456789',
    weightsHeading: '所有可用字重',
    trackingHeading: '字间距 Letter-spacing',
    leadingHeading: '行高 Line-height',
    uiTitle: '界面组件',
    uiNav: ['概览', '项目', '团队成员', '设置'],
    uiBtnPrimary: '新建项目',
    uiBtnSecondary: '导入文件',
    uiBtnText: '查看帮助文档',
    uiFieldLabel: '项目名称',
    uiFieldValue: '2026 年度品牌形象升级',
    uiFieldHint: '名称会显示在侧边栏与分享链接中，之后可随时修改。',
    uiTags: ['已发布', '待审核', '草稿'],
    numbersTitle: '数字与表格',
    numbersPriceLabel: '月费',
    numbersPrice: '¥298',
    numbersPercentLabel: '较上月增长',
    numbersPercent: '+24.8%',
    numbersDateLabel: '结算日',
    numbersDate: '2026-03-31',
    tableHeaders: ['套餐', '用量', '价格'],
    tableRows: [
      ['入门版', '10,000', '¥0'],
      ['专业版', '250,000', '¥298'],
      ['企业版', '3,600,000', '¥3,280'],
    ],
  },
  ko: {
    badge: '폰트 데모 사이트',
    title: '좋은 폰트로 더 좋은 이야기를 전하세요',
    lead: '데모용으로 만든 가상 사이트로, 방금 고른 폰트가 페이지 전체에 적용되어 있어요. 아래로 스크롤하며 다양한 크기, 웨이트, 자간, 행간에서 어떻게 보이는지 확인해 보세요.',
    ctaPrimary: '시작하기',
    ctaSecondary: '자세히 보기',
    featuresTitle: '폰트가 중요한 이유',
    features: [
      { title: '가독성', desc: '좋은 본문 폰트는 긴 글도 편하게 읽히게 하고 눈의 피로를 덜어 줘요.' },
      { title: '일관성', desc: '다양한 웨이트가 제목, 본문, 캡션을 조화롭게 이어 줘요.' },
      { title: '개성', desc: '폰트는 브랜드의 목소리예요. 한 글자를 읽기도 전에 분위기를 전하죠.' },
    ],
    articleTitle: '타이포그래피에 관한 몇 가지 생각',
    paragraphs: [
      '좋은 타이포그래피는 글자를 있어야 할 자리에 놓아, 독자가 디자인을 거의 의식하지 못한 채 자연스럽게 읽어 내려가게 해요. 글자 크기는 정보의 위계를, 행간은 호흡의 리듬을 정하고, 자간은 전체의 짜임새를 조용히 다듬어요.',
      '같은 폰트라도 큰 제목에서는 뼈대와 개성을 드러내고, 본문 크기에서는 한발 물러나 내용을 받쳐 줘요. 그래서 저희는 모든 폰트를 실제 맥락 속에서 보여 드려요. 직접 써 봐야 비로소 프로젝트에 맞는지 알 수 있으니까요.',
    ],
    quote: '타이포그래피는 얼어붙은 음악이다. 리듬은 글자와 글자 사이에 숨어 있다.',
    quoteBy: '— 이름을 밝히지 않은 어느 조판가',
    specimenTitle: '크기와 웨이트 한눈에 보기',
    pangram: '다람쥐 헌 쳇바퀴에 타고파 Typography 0123456789',
    weightsHeading: '사용 가능한 모든 웨이트',
    trackingHeading: '자간 Letter-spacing',
    leadingHeading: '행간 Line-height',
    uiTitle: 'UI 요소',
    uiNav: ['개요', '프로젝트', '팀원', '설정'],
    uiBtnPrimary: '프로젝트 만들기',
    uiBtnSecondary: '파일 가져오기',
    uiBtnText: '도움말 문서 보기',
    uiFieldLabel: '프로젝트 이름',
    uiFieldValue: '2026 브랜드 아이덴티티 리뉴얼',
    uiFieldHint: '사이드바와 공유 링크에 표시돼요. 나중에 언제든 바꿀 수 있어요.',
    uiTags: ['게시됨', '검토 중', '임시 저장'],
    numbersTitle: '숫자와 표',
    numbersPriceLabel: '월 요금',
    numbersPrice: '₩49,000',
    numbersPercentLabel: '전월 대비',
    numbersPercent: '+24.8%',
    numbersDateLabel: '결제일',
    numbersDate: '2026.03.31',
    tableHeaders: ['요금제', '사용량', '가격'],
    tableRows: [
      ['스타터', '10,000', '₩0'],
      ['프로', '250,000', '₩49,000'],
      ['엔터프라이즈', '3,600,000', '₩590,000'],
    ],
  },
};
