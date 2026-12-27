import type { Locale } from '@/lib/i18n';

interface QA {
  q: string;
  a: string;
  /** 選用的程式碼範例，會渲染成 code block */
  code?: string;
}

interface Service {
  icon: string;
  title: string;
  desc: string;
}

interface GuideItem {
  title: string;
  desc: string;
  /** 容易誤解、或不講就不會發現的地方 */
  note?: string;
}

interface GuideSection {
  /** UnoCSS 圖示 class，需在 uno.config.ts 的 safelist 登記 */
  icon: string;
  title: string;
  items: GuideItem[];
}

/** About 頁 FAQ（五語系） */
export const faqs: Record<Locale, QA[]> = {
  'zh-Hant': [
    {
      q: '這裡的字體都可以免費商用嗎？',
      a: '是的。本站只收錄確認為免費商用授權的字體（多為 SIL OFL 或 Apache-2.0）。任何「商用需付費」或「僅個人免費」的字體都不會出現在這裡。',
    },
    {
      q: '字體檔案存放在哪裡？我要怎麼在自己的網站用？',
      a: '本站不轉存字體檔，而是透過 Google Fonts 與官方 CDN 載入。你可透過每款字體的「取得字體」連結前往官方來源下載或取得嵌入語法。以 Google Fonts 為例，在網頁加入下列兩段即可：',
      code: '<!-- 放在 <head> -->\n<link rel="stylesheet"\n  href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC&display=swap">\n\n/* CSS */\nbody { font-family: "Noto Sans TC", sans-serif; }',
    },
    {
      q: '要怎麼確認某款字體真的能商用？',
      a: '點進字體卡片上的授權標籤會前往授權說明頁；再點「取得字體」到官方頁面即可查看最新授權條款。',
    },
  ],
  en: [
    {
      q: 'Are all fonts here free for commercial use?',
      a: 'Yes. This site only lists fonts verified as free for commercial use (mostly SIL OFL or Apache-2.0). Anything that charges for commercial use, or is “personal-use only,” is excluded.',
    },
    {
      q: 'Where are the font files hosted? How do I use one on my site?',
      a: 'We don’t re-host font files — they load from Google Fonts and official CDNs. Use each font’s “Get font” link to download or grab the embed code from the official source. For a Google Font, add these two snippets to your page:',
      code: '<!-- in <head> -->\n<link rel="stylesheet"\n  href="https://fonts.googleapis.com/css2?family=Inter&display=swap">\n\n/* CSS */\nbody { font-family: "Inter", sans-serif; }',
    },
    {
      q: 'How do I confirm a font is really OK for commercial use?',
      a: 'Click the license badge on a font card to open the license page; then use “Get font” to reach the official page and review the latest terms.',
    },
  ],
  ja: [
    {
      q: 'ここのフォントはすべて商用利用できますか？',
      a: 'はい。本サイトは商用利用可と確認できたフォント（多くは SIL OFL または Apache-2.0）のみを掲載しています。「商用は有料」「個人利用のみ無料」のフォントは掲載しません。',
    },
    {
      q: 'フォントファイルはどこにありますか？自分のサイトで使うには？',
      a: '本サイトはフォントファイルを再ホストせず、Google Fonts や公式 CDN から読み込みます。各フォントの「フォントを入手」リンクから公式で入手できます。Google Fonts の場合、ページに次の 2 つを追加すれば使えます：',
      code: '<!-- <head> 内 -->\n<link rel="stylesheet"\n  href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP&display=swap">\n\n/* CSS */\nbody { font-family: "Noto Sans JP", sans-serif; }',
    },
    {
      q: 'そのフォントが本当に商用可か確認するには？',
      a: 'カードのライセンスバッジをクリックすると解説ページへ、「フォントを入手」で公式ページへ進み、最新の条件を確認できます。',
    },
  ],
  'zh-Hans': [
    {
      q: '这里的字体都可以免费商用吗？',
      a: '是的。本站只收录确认为免费商用授权的字体（大多为 SIL OFL 或 Apache-2.0）。任何“商用需付费”或“仅限个人免费”的字体都不会出现在这里。',
    },
    {
      q: '字体文件存放在哪里？我要怎么在自己的网站上使用？',
      a: '本站不转存字体文件，而是通过 Google Fonts 与官方 CDN 加载。你可以通过每款字体的“获取字体”链接前往官方来源下载，或获取嵌入代码。以 Google Fonts 为例，在网页中加入下面两段即可：',
      code: '<!-- 放在 <head> 里 -->\n<link rel="stylesheet"\n  href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC&display=swap">\n\n/* CSS */\nbody { font-family: "Noto Sans SC", sans-serif; }',
    },
    {
      q: '怎么确认某款字体真的可以商用？',
      a: '点击字体卡片上的授权标签会前往授权说明页；再点“获取字体”前往官方页面，即可查看最新授权条款。',
    },
  ],
  ko: [
    {
      q: '여기 있는 폰트는 모두 상업적으로 무료로 쓸 수 있나요?',
      a: '네. 이 사이트는 상업적 이용이 무료라고 확인된 폰트(대부분 SIL OFL 또는 Apache-2.0)만 소개해요. 상업적으로 쓰려면 비용이 드는 폰트나 ‘개인 사용만 무료’인 폰트는 싣지 않아요.',
    },
    {
      q: '폰트 파일은 어디에 있나요? 내 사이트에서 쓰려면 어떻게 하나요?',
      a: '이 사이트는 폰트 파일을 따로 호스팅하지 않고 Google Fonts와 공식 CDN에서 불러와요. 각 폰트의 ‘폰트 받기’ 링크로 공식 출처에 가서 내려받거나 임베드 코드를 가져오세요. Google Fonts라면 페이지에 아래 두 가지만 추가하면 돼요.',
      code: '<!-- <head> 안에 넣기 -->\n<link rel="stylesheet"\n  href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR&display=swap">\n\n/* CSS */\nbody { font-family: "Noto Sans KR", sans-serif; }',
    },
    {
      q: '폰트를 정말 상업적으로 써도 되는지 어떻게 확인하나요?',
      a: '폰트 카드의 라이선스 배지를 누르면 라이선스 안내 페이지로 이동해요. ‘폰트 받기’를 누르면 공식 페이지에서 최신 조건을 확인할 수 있어요.',
    },
  ],
};

/** About 頁介紹段落（五語系，聚焦本站提供的服務與價值） */
export const aboutIntro: Record<Locale, string[]> = {
  'zh-Hant': [
    '本站是一個精選「免費商用」中日韓英字體的字庫。我們只收錄確認可免費用於商業用途的字體，替你把授權這關先把好，讓你不必再一款一款查證是否踩雷。',
    '除了瀏覽字體，你還能點進任一款字體，在一個真實的示範網站裡看它套用在各種字級、字重、字距與行高下的實際樣子，也看得到它用在介面元件、數字與表格時的表現——所見即所得，挑字更有把握。',
  ],
  en: [
    'This is a curated library of CJK and Latin fonts that are free for commercial use. We only list fonts verified as OK for commercial work, so you don’t have to vet each one’s license yourself.',
    'Beyond browsing, you can open any font inside a real demo site to see it across sizes, weights, letter-spacing and line-height — plus how it holds up in interface elements, numerals and tables. What you see is what you get, so you can pick with confidence.',
  ],
  ja: [
    '本サイトは「商用無料」の日本語・中国語・韓国語・欧文フォントを厳選したライブラリです。商用利用可と確認できたフォントだけを掲載し、ライセンス確認の手間を肩代わりします。一つずつ地雷を踏まないか調べる必要はありません。',
    '閲覧だけでなく、任意のフォントを実際のデモサイトで開き、各文字サイズ・ウェイト・字間・行間での見え方を確認できます。UI パーツや数字・表組みでの見え方まで確認可能。見たままが結果なので、安心して選べます。',
  ],
  'zh-Hans': [
    '本站是一个精选“免费商用”中日韩英字体的字体库。我们只收录确认可以免费用于商业用途的字体，先替你把好授权这一关，你不必再一款一款地查证会不会踩雷。',
    '除了浏览字体，你还可以点进任意一款字体，在一个真实的演示网站里查看它在各种字号、字重、字间距与行高下的实际效果，也能看到它用在界面组件、数字与表格中的表现——所见即所得，挑选字体更有把握。',
  ],
  ko: [
    '이 사이트는 ‘상업용 무료’ 한글·중국어·일본어·영문 폰트를 엄선한 라이브러리예요. 상업적 이용이 무료라고 확인된 폰트만 소개하니, 라이선스를 하나하나 확인하며 문제가 생기지 않을까 걱정하지 않아도 돼요.',
    '폰트를 둘러보는 것은 물론, 원하는 폰트를 실제 데모 사이트에서 열어 다양한 크기, 웨이트, 자간, 행간에서 어떻게 보이는지 확인할 수 있어요. UI 요소와 숫자, 표에서의 모습까지 보이는 그대로 확인할 수 있으니 자신 있게 고를 수 있어요.',
  ],
};

/** About 頁「本站服務」清單（五語系） */
export const aboutServices: Record<Locale, Service[]> = {
  'zh-Hant': [
    { icon: 'i-ph:cards', title: '字體庫即時預覽', desc: '以卡片瀏覽數十款可免費商用的中日韓英字體，捲到哪就即時預覽到哪，還能依分類、字集與關鍵字篩選。' },
    { icon: 'i-ph:browser', title: '示範網站 Demo', desc: '點進任一字體，在一個假的示範網站看它套用在各種字級、字重、字距與行高下的效果，也看得到介面元件、數字與表格的表現。' },
    { icon: 'i-ph:stack', title: '字體組合器', desc: '把多款字體拼成一組 font-family，看看中英夾雜時排列順序如何影響呈現，並可一鍵複製 CSS。' },
    { icon: 'i-ph:seal-check', title: '授權說明', desc: '一次搞懂 OFL、Apache、CC 等常見授權，附懶人包與常見誤區，讓你安心把字體用在商業專案上。' },
  ],
  en: [
    { icon: 'i-ph:cards', title: 'Live font library', desc: 'Browse dozens of free-for-commercial CJK & Latin fonts as cards with instant previews, filtered by category, script and keyword.' },
    { icon: 'i-ph:browser', title: 'Demo site preview', desc: 'Open any font inside a mock website to see it across sizes, weights, letter-spacing and line-height — plus interface elements, numerals and tables.' },
    { icon: 'i-ph:stack', title: 'Font stack playground', desc: 'Compose fonts into one font-family, see how ordering affects mixed CJK/Latin text, and copy the CSS in one click.' },
    { icon: 'i-ph:seal-check', title: 'License guide', desc: 'Understand OFL, Apache, CC and more — with quick summaries and common pitfalls — so you can use fonts commercially with confidence.' },
  ],
  ja: [
    { icon: 'i-ph:cards', title: 'ライブフォント一覧', desc: '数十種の商用無料フォントをカードで閲覧、スクロールに応じて即プレビュー。カテゴリ・文字種・キーワードで絞り込めます。' },
    { icon: 'i-ph:browser', title: 'デモサイトプレビュー', desc: '任意のフォントを疑似サイトで開き、各文字サイズ・ウェイト・字間・行間での見え方を確認。UI パーツや数字・表組みも試せます。' },
    { icon: 'i-ph:stack', title: 'フォント組み合わせ', desc: '複数フォントを一つの font-family に組み立て、和欧混植で並び順が与える影響を確認、CSS をワンクリックでコピー。' },
    { icon: 'i-ph:seal-check', title: 'ライセンス解説', desc: 'OFL・Apache・CC などを要点と誤解ポイント付きで一気に理解。商用プロジェクトでも安心して使えます。' },
  ],
  'zh-Hans': [
    { icon: 'i-ph:cards', title: '字体库实时预览', desc: '以卡片形式浏览数十款可免费商用的中日韩英字体，滚动到哪里就实时预览到哪里，还能按分类、字符集与关键词筛选。' },
    { icon: 'i-ph:browser', title: '演示网站 Demo', desc: '点进任意一款字体，在一个模拟网站中查看它在各种字号、字重、字间距与行高下的效果，也能看到界面组件、数字与表格的表现。' },
    { icon: 'i-ph:stack', title: '字体组合器', desc: '把多款字体拼成一组 font-family，看看中英混排时排列顺序如何影响显示效果，还能一键复制 CSS。' },
    { icon: 'i-ph:seal-check', title: '授权说明', desc: '一次弄懂 OFL、Apache、CC 等常见授权，附有要点总结与常见误区，让你放心地把字体用在商业项目中。' },
  ],
  ko: [
    { icon: 'i-ph:cards', title: '실시간 폰트 미리보기', desc: '상업용 무료 한글·중국어·일본어·영문 폰트 수십 종을 카드로 둘러보세요. 스크롤하는 대로 바로 미리 보이고, 카테고리·지원 문자·키워드로 걸러 볼 수 있어요.' },
    { icon: 'i-ph:browser', title: '데모 사이트 미리보기', desc: '원하는 폰트를 가상 웹사이트에서 열어 다양한 크기, 웨이트, 자간, 행간에서의 모습과 UI 요소, 숫자, 표에서의 표현까지 확인하세요.' },
    { icon: 'i-ph:stack', title: '폰트 조합기', desc: '여러 폰트를 하나의 font-family로 조합해, 한글과 영문을 섞었을 때 순서가 어떤 차이를 만드는지 확인하고 CSS를 클릭 한 번으로 복사하세요.' },
    { icon: 'i-ph:seal-check', title: '라이선스 안내', desc: 'OFL, Apache, CC 등 자주 쓰이는 라이선스를 핵심 요약, 흔한 오해와 함께 한 번에 이해하고 상업 프로젝트에 안심하고 쓰세요.' },
  ],
};

/**
 * 使用說明頁的內容（五語系）。
 *
 * 收錄的原則：**只寫「不講就不會知道」的事**。畫面上已經有文字標示的功能
 * （例如「排序」下拉、「取得字型」按鈕）不必重複，這裡專注在隱藏的網址參數、
 * 看不出可互動的元件、以及容易誤解的行為。
 */
export const guideSections: Record<Locale, GuideSection[]> = {
  'zh-Hant': [
    {
      icon: 'i-ph:cards',
      title: '字體庫（首頁）',
      items: [
        {
          title: '分類與字集是「單選」',
          desc: '兩排標籤看起來像可以複選，其實每一排同時只有一個生效。點另一個標籤就會換過去，點「全部」則取消該排的篩選。',
          note: '兩排之間是「且」的關係：可以同時限定「等寬」＋「繁體中文」。',
        },
        {
          title: '預覽文字可以換成你自己的字',
          desc: '搜尋框下方那個輸入框不是搜尋，是「預覽文字」。輸入什麼，所有卡片就用什麼字來顯示，方便直接看你的品牌名或標語長什麼樣。',
          note: '停止輸入約 0.5 秒後才會套用（避免每打一個字就發一次請求）；畫面外的卡片會等你捲到時才更新，不是壞掉。',
        },
        {
          title: '篩選結果可以直接分享或加書籤',
          desc: '每次篩選、搜尋、排序，網址都會跟著更新。把當下的網址複製給別人，對方打開就是同一份清單。',
        },
        {
          title: '整張卡片都是連結',
          desc: '不用特別對準字體名稱，卡片上任何空白處都能點進字體詳細頁。',
          note: '右上角的星星是例外 —— 點它是加入收藏，不會跳頁。',
        },
        {
          title: '字體是捲到才載入的',
          desc: '為了讓首頁開得快，每張卡片的字體都等到快進入畫面時才下載。所以快速捲動時，偶爾會看到字體從預設樣式「換」成正確樣式。',
        },
      ],
    },
    {
      icon: 'i-ph:browser',
      title: '字體詳細頁',
      items: [
        {
          title: '示範網站是給你看排版效果的',
          desc: '頁面中間那個假的瀏覽器視窗裡有導覽列、按鈕、表單、表格與數字，用來看這套字在真實介面裡的樣子。',
          note: '裡面的按鈕和表單都是靜態樣本，點了不會有反應，這是刻意的。',
        },
        {
          title: '樣本語言可以切換',
          desc: '若這套字同時支援多種語言，上方會出現語言切換鈕，可以看它排繁中、簡中、日文、韓文或英文的效果。只支援一種語言時就不會顯示。',
        },
        {
          title: '一鍵複製嵌入語法',
          desc: '頁面下方有現成的 HTML `<link>` 與 CSS `font-family` 兩段程式碼，各有一顆複製鈕，貼進專案就能用。',
        },
        {
          title: '上一個／下一個會繞回去',
          desc: '底部的上下篇按鈕依固定順序在所有字體之間循環，走到最後一款會回到第一款。',
          note: '這個順序和你在首頁做的篩選無關，是全站的固定順序。',
        },
      ],
    },
    {
      icon: 'i-ph:stack',
      title: '字體組合器',
      items: [
        {
          title: '它在做什麼',
          desc: '把多款字體疊成一組 font-family。瀏覽器排每一個字時，會從清單由左到右找「第一個有這個字的字體」來用 —— 所以順序會直接改變中英夾雜時的長相。',
          note: '常見作法是「拉丁字體在前、中文字體在後」：英數用漂亮的拉丁字形，中文自動落到中文字體。',
        },
        {
          title: '預覽區可以直接打字',
          desc: '中間那塊大字的區域是可編輯的，點進去就能改成你自己的文案，下方兩欄對照會即時跟著變。',
        },
        {
          title: '調整順序用箭頭',
          desc: '右側清單每一列有上移、下移、移除三顆小按鈕。這裡不支援拖曳。',
        },
        {
          title: '組合可以用網址分享',
          desc: '你的堆疊會即時寫進網址，按「分享這組組合」就能複製連結，對方打開會看到一模一樣的字體順序。',
          note: '字級與字重不會寫進網址，只有字體順序會。',
        },
        {
          title: '快速範例會覆蓋現有組合',
          desc: '兩顆範例按鈕會直接替換掉你目前排好的堆疊，不是附加上去。',
        },
        {
          title: '字級滑桿只影響上方預覽',
          desc: '下方「排序對照」的兩欄固定字級，方便你專心比較字形差異。',
        },
      ],
    },
    {
      icon: 'i-ph:star',
      title: '我有興趣（收藏）',
      items: [
        {
          title: '收藏只存在你的瀏覽器裡',
          desc: '不需要註冊、不會上傳，收藏清單存在這台裝置的瀏覽器中。換裝置、換瀏覽器或清除瀏覽資料就會不見。',
          note: '同一個瀏覽器開多個分頁時，收藏會即時同步。',
        },
        {
          title: '收藏兩款以上才能左右對比',
          desc: '收藏頁下半部可以挑兩款字體並排，套同一份示範內容、整頁一起捲動，左右段落永遠對齊，很適合做最後取捨。',
        },
        {
          title: '對比的語言選項會自動收斂',
          desc: '樣本語言只會列出「兩款字體都支援」的語言。所以換了字體之後，某些語言按鈕可能會消失。',
        },
        {
          title: '清空要按兩次',
          desc: '「清空收藏」第一次點會變成「確定清空？」，再點一次才真的清除；5 秒內沒有動作就會自動取消。',
        },
      ],
    },
    {
      icon: 'i-ph:gear',
      title: '全站設定',
      items: [
        {
          title: '深色／淺色主題',
          desc: '預設跟隨你系統的設定。只要手動按過一次右上角的主題鈕，之後就以你的選擇為準。',
        },
        {
          title: '語言',
          desc: '第一次從首頁進來時會依瀏覽器語言自動帶到對應版本。只要用右上角選單手動選過一次語言，之後就不會再自動切換。',
        },
      ],
    },
  ],
  en: [
    {
      icon: 'i-ph:cards',
      title: 'Font library (home)',
      items: [
        {
          title: 'Category and script are single-select',
          desc: 'The two rows of chips look multi-select, but only one chip per row is active at a time. Clicking another chip switches to it; "All" clears that row.',
          note: 'The two rows combine with AND — you can ask for "Mono" AND "Traditional Chinese".',
        },
        {
          title: 'You can preview your own text',
          desc: 'The field below the search box is not a second search — it is the preview text. Whatever you type is rendered on every card, so you can see your own brand name or tagline in each typeface.',
          note: 'It applies about 0.5s after you stop typing (so every keystroke does not fire a request), and cards below the fold update as you scroll to them. Nothing is broken.',
        },
        {
          title: 'Filtered views are shareable',
          desc: 'Filtering, searching and sorting all update the URL. Copy it and whoever opens it sees the same list.',
        },
        {
          title: 'The whole card is a link',
          desc: 'You do not need to aim for the font name — clicking anywhere on the card opens its detail page.',
          note: 'The star in the corner is the exception: it saves the font instead of navigating.',
        },
        {
          title: 'Fonts load as you scroll',
          desc: 'To keep the page fast, each card downloads its typeface only as it approaches the viewport. When scrolling quickly you may briefly see a card swap from a fallback to the real font.',
        },
      ],
    },
    {
      icon: 'i-ph:browser',
      title: 'Font detail page',
      items: [
        {
          title: 'The demo site shows real layout',
          desc: 'The mock browser window contains navigation, buttons, forms, tables and numerals so you can judge the typeface inside an actual interface.',
          note: 'Those buttons and form fields are static samples on purpose — clicking them does nothing.',
        },
        {
          title: 'Switch the sample language',
          desc: 'If a typeface covers more than one language, buttons appear to switch the sample between Traditional Chinese, Simplified Chinese, Japanese, Korean and English. Single-language fonts show no switcher.',
        },
        {
          title: 'Copy the embed code',
          desc: 'Near the bottom you get a ready-made HTML `<link>` and a CSS `font-family` declaration, each with its own copy button.',
        },
        {
          title: 'Previous / next wraps around',
          desc: 'The buttons at the bottom cycle through every font in a fixed order and loop from the last back to the first.',
          note: 'That order is site-wide and ignores whatever filter you had applied on the home page.',
        },
      ],
    },
    {
      icon: 'i-ph:stack',
      title: 'Font stack playground',
      items: [
        {
          title: 'What it does',
          desc: 'It builds one font-family out of several typefaces. For each character the browser walks the list left to right and uses the first font that contains that glyph — which is why the order changes how mixed CJK/Latin text looks.',
          note: 'The usual approach is Latin first, CJK second: Latin characters get the nicer Latin design and CJK falls through to the CJK font.',
        },
        {
          title: 'The preview is editable',
          desc: 'The large text block in the middle can be typed into directly. Replace it with your own copy and the two comparison columns below follow along.',
        },
        {
          title: 'Reorder with the arrows',
          desc: 'Each row in the stack has up, down and remove buttons. There is no drag and drop.',
        },
        {
          title: 'Stacks are shareable',
          desc: 'Your stack is written into the URL as you build it. "Share this stack" copies the link, and opening it restores the exact same order.',
          note: 'Only the font order travels in the URL — size and weight do not.',
        },
        {
          title: 'Quick presets overwrite your stack',
          desc: 'The two preset buttons replace whatever you have assembled rather than adding to it.',
        },
        {
          title: 'The size slider only affects the preview',
          desc: 'The two comparison columns stay at a fixed size so you can focus on the letterforms.',
        },
      ],
    },
    {
      icon: 'i-ph:star',
      title: 'Saved fonts',
      items: [
        {
          title: 'Saved fonts live in your browser only',
          desc: 'No account, no upload — the list is stored in this browser on this device. Switching devices or browsers, or clearing your browsing data, loses it.',
          note: 'Multiple tabs in the same browser stay in sync instantly.',
        },
        {
          title: 'Save two to unlock side-by-side',
          desc: 'With at least two saved fonts you get a 1:1 comparison: the same demo content on both sides, scrolling together so paragraphs always line up.',
        },
        {
          title: 'Language options narrow automatically',
          desc: 'The sample language list only offers languages that BOTH selected fonts support, so options can disappear when you change a side.',
        },
        {
          title: 'Clearing takes two clicks',
          desc: '"Clear" first turns into "Clear them all?" — click again to confirm. It reverts on its own after five seconds.',
        },
      ],
    },
    {
      icon: 'i-ph:gear',
      title: 'Site preferences',
      items: [
        {
          title: 'Dark / light theme',
          desc: 'Follows your system setting by default. Once you press the theme button, your choice wins from then on.',
        },
        {
          title: 'Language',
          desc: 'Your first visit to the home page is redirected to match your browser language. Pick a language from the menu once and it stops redirecting.',
        },
      ],
    },
  ],
  ja: [
    {
      icon: 'i-ph:cards',
      title: 'フォント一覧（トップ）',
      items: [
        {
          title: 'カテゴリと文字種は「1つだけ」',
          desc: '2 列のタグは複数選択できそうに見えますが、各列で有効なのは常に 1 つです。別のタグを押すと切り替わり、「すべて」でその列の絞り込みを解除します。',
          note: '2 列は AND 条件です。「等幅」かつ「繁体字中国語」といった指定ができます。',
        },
        {
          title: 'プレビュー文字は自由に変えられます',
          desc: '検索欄の下の入力欄は検索ではなく「プレビュー文字」です。入力した文字がすべてのカードに反映されるので、自分のブランド名やコピーで見比べられます。',
          note: '入力が止まってから約 0.5 秒後に反映されます。画面外のカードはスクロールして見えたときに更新されるので、不具合ではありません。',
        },
        {
          title: '絞り込み結果はそのまま共有できます',
          desc: '絞り込み・検索・並べ替えのたびに URL が更新されます。その URL を渡せば相手も同じ一覧を見られます。',
        },
        {
          title: 'カード全体がリンクです',
          desc: 'フォント名を狙う必要はなく、カードのどこを押しても詳細ページへ移動します。',
          note: '右上の星だけは例外で、押すとお気に入りに追加されページ遷移しません。',
        },
        {
          title: 'フォントはスクロールに応じて読み込まれます',
          desc: 'トップページを軽く保つため、各カードは表示直前になってからフォントを読み込みます。速くスクロールすると一瞬だけ代替フォントで表示されることがあります。',
        },
      ],
    },
    {
      icon: 'i-ph:browser',
      title: 'フォント詳細ページ',
      items: [
        {
          title: 'デモサイトで実際の組版を確認',
          desc: '疑似ブラウザ内にナビゲーション・ボタン・フォーム・表・数字があり、実際の画面での見え方を判断できます。',
          note: 'ボタンやフォームは意図的に静的なサンプルで、押しても反応しません。',
        },
        {
          title: 'サンプル言語の切り替え',
          desc: '複数言語に対応したフォントでは、繁体字中国語・簡体字中国語・日本語・韓国語・英語を切り替えるボタンが表示されます。1 言語のみの場合は表示されません。',
        },
        {
          title: '埋め込みコードをコピー',
          desc: 'ページ下部に HTML の `<link>` と CSS の `font-family` が用意されており、それぞれコピーボタンが付いています。',
        },
        {
          title: '前へ／次へは一周します',
          desc: '下部のボタンは全フォントを固定順で巡回し、最後まで行くと最初に戻ります。',
          note: 'この順序はサイト共通で、トップページでの絞り込みとは関係ありません。',
        },
      ],
    },
    {
      icon: 'i-ph:stack',
      title: 'フォント組み合わせ',
      items: [
        {
          title: '何をするツールか',
          desc: '複数のフォントを 1 つの font-family に組み立てます。ブラウザは 1 文字ごとにリストを左から見て「その文字を持つ最初のフォント」を使うため、並び順が和欧混植の見た目を左右します。',
          note: '定番は「欧文フォントを先、日本語フォントを後」。英数は美しい欧文字形、日本語は自動的に日本語フォントへ落ちます。',
        },
        {
          title: 'プレビューは直接編集できます',
          desc: '中央の大きな文字の枠はクリックしてそのまま入力できます。書き換えると下の 2 列の比較も即座に追従します。',
        },
        {
          title: '並べ替えは矢印ボタンで',
          desc: 'リストの各行に上へ・下へ・削除のボタンがあります。ドラッグ＆ドロップには対応していません。',
        },
        {
          title: '組み合わせは URL で共有できます',
          desc: '組み立てた内容はそのまま URL に反映されます。「この組み合わせを共有」でリンクをコピーすれば、相手も同じ並び順で開けます。',
          note: 'URL に入るのはフォントの並び順だけで、サイズとウェイトは含まれません。',
        },
        {
          title: 'クイック例は現在の組み合わせを上書きします',
          desc: '2 つの例ボタンは、組み立て済みの内容に追加するのではなく置き換えます。',
        },
        {
          title: 'サイズのスライダーはプレビューのみ',
          desc: '下の比較 2 列は字形の違いに集中できるよう固定サイズのままです。',
        },
      ],
    },
    {
      icon: 'i-ph:star',
      title: 'お気に入り',
      items: [
        {
          title: 'お気に入りはブラウザ内にのみ保存されます',
          desc: '登録もアップロードも不要で、この端末のブラウザに保存されます。端末やブラウザを変えたり、閲覧データを削除すると失われます。',
          note: '同じブラウザの複数タブ間では即座に同期します。',
        },
        {
          title: '2 つ以上で左右比較が使えます',
          desc: '2 つ以上お気に入りに入れると 1:1 比較が可能です。同じデモ内容を左右に並べ、一緒にスクロールするので段落が常に揃います。',
        },
        {
          title: '言語の選択肢は自動的に絞られます',
          desc: 'サンプル言語は「両方のフォントが対応する言語」のみ表示されます。片側を変えると選択肢が減ることがあります。',
        },
        {
          title: '全消去は 2 回押します',
          desc: '「お気に入りを消去」は 1 回目で「本当に消しますか？」に変わり、もう一度押すと実行されます。5 秒操作しないと元に戻ります。',
        },
      ],
    },
    {
      icon: 'i-ph:gear',
      title: 'サイトの設定',
      items: [
        {
          title: 'ダーク／ライトテーマ',
          desc: '初期状態では OS の設定に従います。右上のテーマボタンを一度押すと、以降はその選択が優先されます。',
        },
        {
          title: '言語',
          desc: '初回にトップページへ来たときはブラウザの言語に合わせて自動で切り替わります。メニューから一度言語を選ぶと、以後は自動切り替えされません。',
        },
      ],
    },
  ],
  'zh-Hans': [
    {
      icon: 'i-ph:cards',
      title: '字体库（首页）',
      items: [
        {
          title: '分类与字符集是“单选”',
          desc: '两排标签看起来像是可以多选，其实每一排同时只有一个生效。点另一个标签就会切换过去，点“全部”则取消这一排的筛选。',
          note: '两排之间是“且”的关系：可以同时限定“等宽”和“简中”。',
        },
        {
          title: '预览文字可以换成你自己的文字',
          desc: '搜索框下方那个输入框不是搜索，而是“预览文字”。输入什么，所有卡片就用什么文字显示，方便直接看看你的品牌名或标语长什么样。',
          note: '停止输入约 0.5 秒后才会应用（避免每输入一个字就发一次请求）；屏幕外的卡片会等你滚动到时才更新，并不是坏了。',
        },
        {
          title: '筛选结果可以直接分享或加入书签',
          desc: '每次筛选、搜索、排序，网址都会随之更新。把当前网址复制给别人，对方打开看到的就是同一份列表。',
        },
        {
          title: '整张卡片都是链接',
          desc: '不用特意对准字体名称，点击卡片上任何空白处都能进入字体详情页。',
          note: '右上角的星星是例外——点它是加入收藏，不会跳转页面。',
        },
        {
          title: '字体是滚动到才加载的',
          desc: '为了让首页打开得更快，每张卡片的字体都要等到快进入屏幕时才下载。所以快速滚动时，偶尔会看到字体从默认样式“换”成正确的样式。',
        },
      ],
    },
    {
      icon: 'i-ph:browser',
      title: '字体详情页',
      items: [
        {
          title: '演示网站是用来看排版效果的',
          desc: '页面中间那个模拟的浏览器窗口里有导航栏、按钮、表单、表格与数字，用来查看这款字体在真实界面中的样子。',
          note: '里面的按钮和表单都是静态样本，点击不会有反应，这是有意为之。',
        },
        {
          title: '样本语言可以切换',
          desc: '如果这款字体支持多种语言，上方会出现语言切换按钮，可以查看它排繁体中文、简体中文、日文、韩文或英文的效果。只支持一种语言时则不会显示。',
        },
        {
          title: '一键复制嵌入代码',
          desc: '页面下方有现成的 HTML `<link>` 与 CSS `font-family` 两段代码，各带一个复制按钮，粘贴到项目里就能用。',
        },
        {
          title: '上一个／下一个会循环',
          desc: '底部的上一个／下一个按钮按固定顺序在所有字体之间循环，到最后一款会回到第一款。',
          note: '这个顺序与你在首页做的筛选无关，是全站固定的顺序。',
        },
      ],
    },
    {
      icon: 'i-ph:stack',
      title: '字体组合器',
      items: [
        {
          title: '它是做什么的',
          desc: '把多款字体叠成一组 font-family。浏览器排每一个字时，会在列表中从左到右找“第一个包含这个字的字体”来用——所以顺序会直接改变中英混排时的样子。',
          note: '常见做法是“拉丁字体在前、中文字体在后”：英文数字用漂亮的拉丁字形，中文自动回退到中文字体。',
        },
        {
          title: '预览区可以直接输入',
          desc: '中间那块大字区域是可编辑的，点进去就能改成你自己的文案，下方两栏对照会实时跟着变。',
        },
        {
          title: '用箭头调整顺序',
          desc: '右侧列表每一行都有上移、下移、移除三个小按钮。这里不支持拖拽。',
        },
        {
          title: '组合可以通过网址分享',
          desc: '你的字体栈会实时写进网址，点击“分享这个组合”就能复制链接，对方打开会看到一模一样的字体顺序。',
          note: '字号与字重不会写进网址，只有字体顺序会。',
        },
        {
          title: '快速示例会覆盖现有组合',
          desc: '两个示例按钮会直接替换你当前排好的字体栈，而不是追加上去。',
        },
        {
          title: '字号滑块只影响上方预览',
          desc: '下方“顺序对照”的两栏使用固定字号，方便你专心比较字形差异。',
        },
      ],
    },
    {
      icon: 'i-ph:star',
      title: '我感兴趣（收藏）',
      items: [
        {
          title: '收藏只保存在你的浏览器里',
          desc: '不需要注册，也不会上传，收藏清单保存在这台设备的浏览器中。换设备、换浏览器或清除浏览数据就会消失。',
          note: '在同一个浏览器里打开多个标签页时，收藏会实时同步。',
        },
        {
          title: '收藏两款以上才能左右对比',
          desc: '收藏页下半部分可以挑两款字体并排，套用同一份演示内容、整页一起滚动，左右段落始终对齐，很适合做最后的取舍。',
        },
        {
          title: '对比的语言选项会自动收窄',
          desc: '样本语言只会列出“两款字体都支持”的语言。所以换了字体之后，某些语言按钮可能会消失。',
        },
        {
          title: '清空要点两次',
          desc: '“清空收藏”第一次点击会变成“确定清空？”，再点一次才会真正清除；5 秒内没有操作就会自动取消。',
        },
      ],
    },
    {
      icon: 'i-ph:gear',
      title: '全站设置',
      items: [
        {
          title: '深色／浅色主题',
          desc: '默认跟随你的系统设置。只要手动点过一次右上角的主题按钮，之后就以你的选择为准。',
        },
        {
          title: '语言',
          desc: '第一次从首页进入时，会根据浏览器语言自动跳转到对应的版本。只要通过右上角菜单手动选过一次语言，之后就不会再自动切换。',
        },
      ],
    },
  ],
  ko: [
    {
      icon: 'i-ph:cards',
      title: '폰트 목록(홈)',
      items: [
        {
          title: '카테고리와 지원 문자는 하나만 선택돼요',
          desc: '두 줄의 태그는 여러 개를 고를 수 있을 것처럼 보이지만, 각 줄에서는 항상 하나만 적용돼요. 다른 태그를 누르면 그쪽으로 바뀌고, ‘전체’를 누르면 그 줄의 필터가 해제돼요.',
          note: '두 줄은 AND 조건이에요. ‘고정폭’이면서 ‘한글’을 지원하는 폰트처럼 함께 지정할 수 있어요.',
        },
        {
          title: '미리보기 문구를 원하는 글자로 바꿀 수 있어요',
          desc: '검색창 아래 입력란은 검색이 아니라 ‘미리보기 문구’예요. 입력한 글자가 모든 카드에 그대로 표시되니, 브랜드 이름이나 슬로건이 폰트마다 어떻게 보이는지 바로 확인할 수 있어요.',
          note: '입력을 멈추고 약 0.5초 뒤에 적용돼요(글자를 칠 때마다 요청이 가지 않도록). 화면 밖 카드는 스크롤해서 보일 때 업데이트되니 고장이 아니에요.',
        },
        {
          title: '필터 결과를 그대로 공유할 수 있어요',
          desc: '필터, 검색, 정렬을 바꿀 때마다 URL이 업데이트돼요. 그 URL을 보내면 상대방도 같은 목록을 볼 수 있어요.',
        },
        {
          title: '카드 전체가 링크예요',
          desc: '폰트 이름을 정확히 누를 필요 없이, 카드의 아무 곳이나 누르면 상세 페이지로 이동해요.',
          note: '오른쪽 위의 별표만 예외예요. 누르면 관심 목록에 추가되고 페이지는 이동하지 않아요.',
        },
        {
          title: '폰트는 스크롤할 때 불러와요',
          desc: '홈을 가볍게 유지하려고 각 카드는 화면에 가까워질 때 폰트를 내려받아요. 빠르게 스크롤하면 잠깐 기본 폰트로 보이다가 원래 폰트로 바뀌는 모습이 보일 수 있어요.',
        },
      ],
    },
    {
      icon: 'i-ph:browser',
      title: '폰트 상세 페이지',
      items: [
        {
          title: '데모 사이트로 실제 레이아웃을 확인하세요',
          desc: '가상 브라우저 창 안에 내비게이션, 버튼, 입력 폼, 표, 숫자가 들어 있어 실제 화면에서 폰트가 어떻게 보이는지 판단할 수 있어요.',
          note: '버튼과 입력란은 일부러 만든 정적인 샘플이라 눌러도 반응하지 않아요.',
        },
        {
          title: '샘플 언어를 바꿀 수 있어요',
          desc: '여러 언어를 지원하는 폰트라면 번체 중국어, 간체 중국어, 일본어, 한국어, 영어 샘플을 오가는 버튼이 나타나요. 한 가지 언어만 지원하는 폰트에는 표시되지 않아요.',
        },
        {
          title: '임베드 코드를 복사하세요',
          desc: '페이지 아래쪽에 HTML `<link>`와 CSS `font-family` 코드가 준비되어 있고, 각각 복사 버튼이 있어요.',
        },
        {
          title: '이전 / 다음은 한 바퀴 돌아요',
          desc: '아래쪽 버튼은 모든 폰트를 정해진 순서로 돌며, 마지막 폰트 다음에는 첫 번째 폰트로 돌아가요.',
          note: '이 순서는 사이트 공통이며, 홈에서 적용한 필터와는 상관없어요.',
        },
      ],
    },
    {
      icon: 'i-ph:stack',
      title: '폰트 조합기',
      items: [
        {
          title: '무엇을 하는 도구인가요',
          desc: '여러 폰트를 하나의 font-family로 쌓아요. 브라우저는 글자마다 목록을 왼쪽부터 훑어 ‘그 글자를 가진 첫 번째 폰트’를 쓰기 때문에, 순서에 따라 한글과 라틴 문자가 섞인 글의 모양이 달라져요.',
          note: '보통은 라틴 폰트를 먼저, CJK 폰트를 나중에 둬요. 라틴 문자는 더 다듬어진 라틴 디자인으로 표시되고, 한글·한자는 CJK 폰트로 자동 폴백돼요.',
        },
        {
          title: '미리보기를 직접 편집할 수 있어요',
          desc: '가운데 큰 글자 영역은 클릭해서 바로 입력할 수 있어요. 원하는 문구로 바꾸면 아래 두 칸의 비교도 즉시 따라 바뀌어요.',
        },
        {
          title: '순서는 화살표로 바꿔요',
          desc: '목록의 각 줄에 위로, 아래로, 삭제 버튼이 있어요. 드래그 앤 드롭은 지원하지 않아요.',
        },
        {
          title: '조합을 URL로 공유할 수 있어요',
          desc: '조합한 내용은 바로 URL에 반영돼요. ‘이 조합 공유하기’로 링크를 복사하면 상대방도 똑같은 순서로 열 수 있어요.',
          note: 'URL에는 폰트 순서만 들어가고, 크기와 웨이트는 포함되지 않아요.',
        },
        {
          title: '빠른 예시는 현재 조합을 덮어써요',
          desc: '두 예시 버튼은 지금까지 조합한 내용에 추가되는 게 아니라 통째로 바꿔요.',
        },
        {
          title: '크기 슬라이더는 미리보기에만 적용돼요',
          desc: '아래 두 칸의 비교는 글자 모양의 차이에 집중할 수 있도록 크기가 고정되어 있어요.',
        },
      ],
    },
    {
      icon: 'i-ph:star',
      title: '관심 목록',
      items: [
        {
          title: '관심 목록은 브라우저에만 저장돼요',
          desc: '가입도 업로드도 필요 없어요. 목록은 이 기기의 브라우저에 저장되므로, 기기나 브라우저를 바꾸거나 인터넷 사용 기록을 삭제하면 사라져요.',
          note: '같은 브라우저의 여러 탭 사이에서는 바로 동기화돼요.',
        },
        {
          title: '두 개 이상 별표하면 나란히 비교할 수 있어요',
          desc: '폰트를 두 개 이상 별표하면 1:1 비교를 할 수 있어요. 같은 데모 내용을 좌우에 놓고 함께 스크롤하니 단락이 항상 맞춰져요.',
        },
        {
          title: '언어 선택지는 자동으로 좁혀져요',
          desc: '샘플 언어에는 ‘두 폰트가 모두 지원하는 언어’만 표시돼요. 한쪽 폰트를 바꾸면 일부 언어 버튼이 사라질 수 있어요.',
        },
        {
          title: '목록 비우기는 두 번 눌러야 해요',
          desc: '‘목록 비우기’를 처음 누르면 ‘정말 비울까요?’로 바뀌고, 한 번 더 눌러야 실제로 비워져요. 5초 동안 아무 동작이 없으면 원래대로 돌아가요.',
        },
      ],
    },
    {
      icon: 'i-ph:gear',
      title: '사이트 설정',
      items: [
        {
          title: '다크 / 라이트 테마',
          desc: '기본적으로 시스템 설정을 따라요. 오른쪽 위 테마 버튼을 한 번 누르면 그다음부터는 직접 고른 테마가 우선이에요.',
        },
        {
          title: '언어',
          desc: '처음 홈에 들어오면 브라우저 언어에 맞는 버전으로 자동 이동해요. 메뉴에서 언어를 한 번 직접 고르면 이후로는 자동으로 바뀌지 않아요.',
        },
      ],
    },
  ],
};

/** 授權頁「常見誤區」（五語系） */
export const misconceptions: Record<Locale, QA[]> = {
  'zh-Hant': [
    {
      q: '「個人免費」就等於「可以商用」嗎？',
      a: '不是。很多字體標榜個人免費，但商用需另外付費授權。務必看清楚授權條款中是否明確允許商業使用。',
    },
    {
      q: '用免費字體排版的成品，可以拿去賣嗎？',
      a: '可以。OFL、Apache、CC0 等授權限制的是「字體檔本身」的散布，你用字體排出來的海報、商品、網站內容都可自由商用。',
    },
    {
      q: 'OFL 字體可以單獨打包賣嗎？',
      a: '不行。OFL 明確禁止單獨販售字體檔，但可隨你的產品或文件一起散布，並保留授權聲明。',
    },
    {
      q: 'Google Fonts 上的字體都能商用嗎？',
      a: '可以。Google Fonts 收錄的字體皆為開源授權（多為 OFL 或 Apache-2.0），全部可免費商用。',
    },
  ],
  en: [
    {
      q: 'Does “free for personal use” mean “OK for commercial use”?',
      a: 'No. Many fonts are free for personal use but require a paid license for commercial use. Always check whether the terms explicitly allow commercial use.',
    },
    {
      q: 'Can I sell work made with a free font?',
      a: 'Yes. Licenses like OFL, Apache and CC0 restrict distributing the font file itself. Posters, products and web content you typeset with the font are yours to use commercially.',
    },
    {
      q: 'Can I sell an OFL font on its own?',
      a: 'No. OFL explicitly forbids selling the font files by themselves, but you may bundle them with your product or documents while keeping the license notice.',
    },
    {
      q: 'Are all fonts on Google Fonts OK for commercial use?',
      a: 'Yes. Every font on Google Fonts is open-source licensed (mostly OFL or Apache-2.0) and free for commercial use.',
    },
  ],
  ja: [
    {
      q: '「個人利用は無料」＝「商用可」ですか？',
      a: 'いいえ。個人利用は無料でも商用は別途有料ライセンスが必要なフォントは多くあります。利用条件に商用利用が明記されているか必ず確認してください。',
    },
    {
      q: 'フリーフォントで作った成果物を販売できますか？',
      a: 'できます。OFL・Apache・CC0 などが制限するのは「フォントファイルそのもの」の配布です。フォントで組んだポスターや商品、ウェブの内容は自由に商用利用できます。',
    },
    {
      q: 'OFL フォントを単体で販売できますか？',
      a: 'できません。OFL はフォントファイル単体の販売を明確に禁じています。ただし製品や書類に同梱して配布することは可能で、その際はライセンス表示を保持します。',
    },
    {
      q: 'Google Fonts のフォントはすべて商用可ですか？',
      a: 'はい。Google Fonts のフォントはすべてオープンソースライセンス（多くは OFL または Apache-2.0）で、商用利用が無料です。',
    },
  ],
  'zh-Hans': [
    {
      q: '“个人免费”就等于“可以商用”吗？',
      a: '不是。很多字体标榜个人免费，但商用需要另外付费购买授权。务必看清楚授权条款中是否明确允许商业使用。',
    },
    {
      q: '用免费字体排版做出的成品，可以拿去卖吗？',
      a: '可以。OFL、Apache、CC0 等授权限制的是“字体文件本身”的分发，你用字体排出来的海报、商品、网站内容都可以自由商用。',
    },
    {
      q: 'OFL 字体可以单独打包出售吗？',
      a: '不行。OFL 明确禁止单独售卖字体文件，但可以随你的产品或文档一起分发，并保留授权声明。',
    },
    {
      q: 'Google Fonts 上的字体都能商用吗？',
      a: '可以。Google Fonts 收录的字体均采用开源授权（大多为 OFL 或 Apache-2.0），全部可以免费商用。',
    },
  ],
  ko: [
    {
      q: '‘개인 사용 무료’면 상업적으로 써도 되나요?',
      a: '아니요. 개인 사용은 무료지만 상업적으로 쓰려면 별도의 유료 라이선스가 필요한 폰트가 많아요. 라이선스 조건에 상업적 이용이 명시적으로 허용되어 있는지 꼭 확인하세요.',
    },
    {
      q: '무료 폰트로 만든 결과물을 팔아도 되나요?',
      a: '네. OFL, Apache, CC0 같은 라이선스가 제한하는 것은 ‘폰트 파일 자체’의 배포예요. 폰트로 조판한 포스터, 상품, 웹 콘텐츠는 자유롭게 상업적으로 이용할 수 있어요.',
    },
    {
      q: 'OFL 폰트만 따로 팔 수 있나요?',
      a: '아니요. OFL은 폰트 파일만 단독으로 판매하는 것을 명시적으로 금지해요. 다만 제품이나 문서에 포함해 배포하는 것은 가능하며, 이때 라이선스 고지를 유지해야 해요.',
    },
    {
      q: 'Google Fonts의 폰트는 모두 상업적으로 쓸 수 있나요?',
      a: '네. Google Fonts의 폰트는 모두 오픈소스 라이선스(대부분 OFL 또는 Apache-2.0)라서 상업적으로 무료로 쓸 수 있어요.',
    },
  ],
};

export interface PolicySection {
  title: string;
  body: string[];
}

export interface PrivacyCopy {
  title: string;
  metaDesc: string;
  lead: string;
  updatedLabel: string;
  updatedDate: string;
  sections: PolicySection[];
  contactPrompt: string;
  contactLinkLabel: string;
}

/** 隱私權政策頁內容（五語系） */
export const privacyContent: Record<Locale, PrivacyCopy> = {
  'zh-Hant': {
    title: '隱私權政策',
    metaDesc:
      '了解 Free Fonts for Work 如何處理瀏覽資料、Cookie、本機儲存空間（localStorage）、Vercel Web Analytics、Google Analytics（可隨時關閉），以及第三方字體 CDN 連線。',
    lead: 'Free Fonts for Work 是純靜態網站，沒有會員帳號，也不使用廣告 Cookie；分析用的 Cookie 可以隨時關閉；在歐洲經濟區、英國與瑞士，只有在你同意後才會設定。以下透明說明你瀏覽本站時發生的所有資料處理與網路連線。',
    updatedLabel: '最後更新',
    updatedDate: '2026-12-28',
    sections: [
      {
        title: '1. 我們不收集的資料',
        body: [
          '本站沒有註冊或登入機制、沒有後端資料庫，也不會在你的瀏覽器中植入跨站廣告追蹤 Cookie。我們不建立使用者輪廓、不販售個人資料；分析用的 Cookie 可以隨時關閉（見第 3 節）。',
        ],
      },
      {
        title: '2. 匿名流量統計（Vercel Web Analytics）',
        body: [
          '本站使用 Vercel Web Analytics 統計頁面瀏覽量與基本互動事件（複製嵌入語法、點擊「取得字體」、收藏字體，以及在字體組合器複製或分享組合），協助我們了解哪些字體與功能最有幫助。',
          'Vercel Web Analytics 為無 Cookie（cookieless）統計服務，不跨站追蹤個別訪客，僅提供彙總後的匿名數據。它不設定 Cookie，因此不受 Cookie 橫幅中的選擇影響。',
        ],
      },
      {
        title: '3. Google Analytics（可隨時關閉）',
        body: [
          '本站也使用 Google Analytics 4。在大多數地區，它預設為開啟，你可以在 Cookie 橫幅按「拒絕」，或隨時從頁尾的「Cookie 設定」關閉。如果你先前已經拒絕，我們會繼續遵守你的選擇。',
          '如果你位於歐洲經濟區、英國或瑞士，或瀏覽器啟用了全球隱私控制（Global Privacy Control），只有在你按下「同意」後才會啟用。在那之前，本站不會載入 Google Analytics 的程式、不會傳送任何資料給 Google Analytics，也不會設定它的 Cookie。無法判斷地區時也比照辦理。',
          '為了套用正確的預設值，我們的主機服務商 Vercel 會依你的 IP 位址推算所在國家。這項判斷在我們自己的網域上完成，我們不會儲存結果，也不會傳送給 Google。',
          '啟用時，Google Analytics 會設定第一方 Cookie（_ga 與 _ga_<id>）以區分不同訪客，並記錄頁面瀏覽與上述相同的互動事件（複製嵌入語法、點擊「取得字體」、收藏字體，以及在字體組合器複製或分享組合）。此外，你在首頁搜尋框輸入的字體名稱關鍵字也會記錄下來（只傳送給 Google Analytics，不會傳送給 Vercel Web Analytics），協助我們了解訪客想找哪些字體。Google 會收到頁面網址與標題、來源網址（referrer）、瀏覽器與裝置資訊，以及由 IP 位址推算的大致地理位置；Google Analytics 4 不會儲存 IP 位址。',
          '廣告相關功能一律關閉：廣告儲存（ad storage）、廣告使用者資料（ad user data）與廣告個人化（ad personalization）一律設為拒絕，未啟用 Google 信號（Google Signals），資料也不會用於廣告投放。',
          '你可以隨時透過頁尾的「Cookie 設定」連結更改選擇；改為拒絕後，會停止 Google Analytics 並刪除它的 Cookie。你也可以使用 Google 提供的停用瀏覽器外掛程式（tools.google.com/dlpage/gaoptout）。關於 Google 如何處理這些資料，請參閱 Google 官方隱私權政策（policies.google.com/privacy）。',
        ],
      },
      {
        title: '4. 本機儲存空間（localStorage 與 sessionStorage）',
        body: [
          '為了記住你的介面偏好，本站會在你的瀏覽器本機儲存以下項目：深色／淺色主題（theme）、手動選擇的語系（lang）、單次工作階段語系自動導向標記（langRedirected）、你的「我有興趣」字體清單（favorites），以及你在 Cookie 橫幅中的選擇（analytics-consent）。',
          '這些資料僅存在你的裝置上，不會上傳至任何伺服器；清除瀏覽資料即可隨時刪除。',
        ],
      },
      {
        title: '5. 第三方字體 CDN 連線（Google Fonts 與 emfont）',
        body: [
          '本站不自行託管字型檔。當你瀏覽字體預覽卡片、示範網站或字體組合器時，你的瀏覽器會直接向 Google Fonts（fonts.googleapis.com / fonts.gstatic.com）與 emfont（font.emtech.cc）發送標準 HTTP 請求以載入字體子集。',
          '依照網路通訊協定運作方式，這些第三方 CDN 會收到你的 IP 位址與瀏覽器 User-Agent。關於 Google Fonts 的隱私權說明，請參閱 Google 官方隱私權政策（policies.google.com/privacy）。',
        ],
      },
      {
        title: '6. 外部連結',
        body: [
          '每款字體頁的「取得字體」與授權原文連結皆指向官方來源（如 Google Fonts、GitHub 專案頁或字型開發者網站），該等網站適用各自的隱私權條款。',
        ],
      },
    ],
    contactPrompt: '若你對本站的隱私權說明有任何疑問，歡迎透過聯絡頁與我們聯繫。',
    contactLinkLabel: '前往聯絡與回報頁',
  },
  en: {
    title: 'Privacy Policy',
    metaDesc:
      'How Free Fonts for Work handles analytics (Vercel Web Analytics, plus Google Analytics, which you can turn off), cookies, browser localStorage, and third-party font CDN requests (Google Fonts and emfont).',
    lead: 'Free Fonts for Work is a fully static website with no user accounts and no advertising cookies. You can turn analytics cookies off at any time, and in the European Economic Area, the UK and Switzerland they are set only if you accept them. Here is a transparent summary of everything that happens when you browse this site.',
    updatedLabel: 'Last updated',
    updatedDate: '2026-12-28',
    sections: [
      {
        title: '1. Data we do not collect',
        body: [
          'This site has no registration, login, backend database, or cross-site advertising cookies. We do not build user profiles or sell personal data. You can turn analytics cookies off at any time (see section 3).',
        ],
      },
      {
        title: '2. Privacy-friendly analytics (Vercel Web Analytics)',
        body: [
          'We use Vercel Web Analytics to measure aggregate page views and basic feature interactions (copying embed code, clicking “Get font”, starring fonts, and copying or sharing a stack in the Font Stack Playground) so we know what helps visitors most.',
          'Vercel Web Analytics is cookieless and does not track individuals across websites; we only see aggregated metrics. Because it sets no cookies, it is not affected by your choice in the cookie banner.',
        ],
      },
      {
        title: '3. Google Analytics (you can turn it off)',
        body: [
          'We also use Google Analytics 4. In most places it is on by default. You can turn it off by choosing “Decline” in the cookie banner, or at any time with the “Cookie settings” link in the footer. If you declined before, we keep respecting that choice.',
          'If you are in the European Economic Area, the United Kingdom or Switzerland, or your browser sends a Global Privacy Control signal, Google Analytics runs only if you click “Accept”. Until then, its script is not loaded, nothing is sent to Google Analytics, and none of its cookies are set. We do the same when we cannot tell where you are.',
          'To apply the right default, our hosting provider Vercel estimates your country from your IP address. This happens on our own domain. We do not store the result or send it to Google.',
          'When it is on, Google Analytics sets first-party cookies (_ga and _ga_<id>) to tell visitors apart, and records page views plus the same interactions listed above (copying embed code, “Get font” clicks, starring fonts, and copying or sharing a stack in the Font Stack Playground). It also records the search terms you type into the homepage search box (sent to Google Analytics only, never to Vercel Web Analytics), so we can see which fonts visitors are looking for. Google receives the page URL and title, the referrer, browser and device information, and an approximate location derived from your IP address. Google Analytics 4 does not store IP addresses.',
          'Advertising features are turned off: ad storage, ad user data and ad personalization are always denied, Google Signals is not enabled, and the data is not used for ad targeting.',
          'You can change your choice at any time with the “Cookie settings” link in the footer. Declining stops Google Analytics and deletes its cookies. You can also use Google’s opt-out browser add-on (tools.google.com/dlpage/gaoptout). For how Google processes this data, see Google’s Privacy Policy (policies.google.com/privacy).',
        ],
      },
      {
        title: '4. Local browser storage (localStorage & sessionStorage)',
        body: [
          'To remember your preferences, this site stores small keys locally in your browser: light/dark theme (theme), selected interface language (lang), a per-session redirect flag (langRedirected), your Shortlist of starred fonts (favorites), and your choice in the cookie banner (analytics-consent).',
          'These values never leave your device and are never uploaded to any server. Clearing your browser site data removes them immediately.',
        ],
      },
      {
        title: '5. Third-party font CDNs (Google Fonts & emfont)',
        body: [
          'We do not re-host font files on our own servers. When you preview fonts on cards, demo pages, or the Font Stack Playground, your browser requests subsetted stylesheets and font files directly from Google Fonts (fonts.googleapis.com / fonts.gstatic.com) and emfont (font.emtech.cc).',
          'As with any standard web request, those third-party CDNs receive your IP address and browser User-Agent. For details on how Google handles requests, please review Google’s Privacy Policy (policies.google.com/privacy).',
        ],
      },
      {
        title: '6. External links',
        body: [
          '“Get font” and license links take you directly to official upstream sources (such as Google Fonts, GitHub repositories, or foundry pages), which are governed by their own privacy policies.',
        ],
      },
    ],
    contactPrompt: 'If you have questions about this privacy notice, feel free to reach out via our Contact page.',
    contactLinkLabel: 'Go to Contact & Report',
  },
  ja: {
    title: 'プライバシーポリシー',
    metaDesc:
      'Free Fonts for Work におけるアクセス解析（Vercel Web Analytics と、いつでもオフにできる Google Analytics）、Cookie、localStorage の利用、Google Fonts や emfont などの外部フォント CDN 通信について説明します。',
    lead: 'Free Fonts for Work は完全な静的サイトです。アカウント登録はなく、広告用 Cookie も使用しません。アクセス解析用の Cookie はいつでもオフにできます。欧州経済領域・英国・スイスでは、同意いただいた場合にのみ設定されます。閲覧時に発生するデータ処理と外部通信を以下に明示します。',
    updatedLabel: '最終更新日',
    updatedDate: '2026-12-28',
    sections: [
      {
        title: '1. 収集しない情報',
        body: [
          '本サイトには会員登録・ログイン機能、バックエンドデータベース、クロスサイト追跡用の広告 Cookie は一切ありません。ユーザープロファイルの作成や個人情報の販売も行いません。アクセス解析用の Cookie はいつでもオフにできます（第 3 項参照）。',
        ],
      },
      {
        title: '2. 匿名アクセス解析（Vercel Web Analytics）',
        body: [
          'どのフォントや機能が役立っているかを把握するため、Vercel Web Analytics を用いてページビューおよび基本的な操作イベント（埋め込みコードのコピー、「フォントを入手」のクリック、お気に入り登録、フォント組み合わせツールでのコピー・共有）を集計しています。',
          'Vercel Web Analytics は Cookie を使用しない（cookieless）解析ツールであり、サイトを跨いで個人を追跡せず、集計データのみを扱います。Cookie を使用しないため、Cookie バナーでの選択には影響されません。',
        ],
      },
      {
        title: '3. Google Analytics（いつでもオフにできます）',
        body: [
          '本サイトでは Google Analytics 4 も使用しています。ほとんどの地域では初期設定でオンになっており、Cookie バナーで「拒否する」を選ぶか、ページ下部の「Cookie 設定」からいつでもオフにできます。以前に拒否された場合は、その選択を引き続き尊重します。',
          '欧州経済領域・英国・スイスからアクセスしている場合、またはブラウザが Global Privacy Control の信号を送信している場合は、「同意する」を選んだときにのみ有効になります。それまでは Google Analytics のスクリプトを読み込まず、Google Analytics へは何も送信せず、その Cookie も設定しません。地域を判定できない場合も同様です。',
          '適切な初期設定を適用するため、ホスティング事業者の Vercel が IP アドレスからアクセス元の国を推定します。この判定は本サイトのドメイン上で行われ、当サイトが結果を保存したり Google に送信したりすることはありません。',
          '有効な場合、Google Analytics は訪問者を区別するためにファーストパーティ Cookie（_ga および _ga_<id>）を設定し、ページビューと上記と同じ操作イベント（埋め込みコードのコピー、「フォントを入手」のクリック、お気に入り登録、フォント組み合わせツールでのコピー・共有）を記録します。あわせて、トップページの検索ボックスに入力された検索キーワードも記録します（Google Analytics にのみ送信し、Vercel Web Analytics には送信しません）。どのようなフォントが探されているかを把握するためです。Google には、ページの URL とタイトル、参照元（リファラー）、ブラウザと端末の情報、IP アドレスから推定されるおおよその地域が送信されます。なお、Google Analytics 4 は IP アドレスを保存しません。',
          '広告関連の機能は無効にしています。広告ストレージ（ad storage）、広告ユーザーデータ（ad user data）、広告のパーソナライズ（ad personalization）は常に拒否に設定し、Google シグナル（Google Signals）も有効にしていません。データが広告配信に使われることはありません。',
          '選択はページ下部の「Cookie 設定」リンクからいつでも変更できます。拒否に切り替えると、Google Analytics は停止し、その Cookie も削除されます。Google のオプトアウト アドオン（tools.google.com/dlpage/gaoptout）も利用できます。Google によるデータの取り扱いについては Google プライバシーポリシー（policies.google.com/privacy）をご参照ください。',
        ],
      },
      {
        title: '4. ブラウザのローカル保存（localStorage / sessionStorage）',
        body: [
          '表示設定を保持するため、お使いのブラウザ内にテーマ設定（theme）、選択言語（lang）、セッション内の言語リダイレクト判定（langRedirected）、「気になる」フォント一覧（favorites）、Cookie バナーでの選択（analytics-consent）を保存します。',
          'これらのデータはお使いの端末内にのみ保存され、サーバーへ送信されることはありません。ブラウザのサイトデータを消去するといつでも削除できます。',
        ],
      },
      {
        title: '5. 外部フォント CDN との通信（Google Fonts・emfont）',
        body: [
          '本サイトはフォントファイルを自前で再配布していません。カード一覧、デモサイト、フォント組み合わせツールを表示する際、ブラウザは Google Fonts（fonts.googleapis.com / fonts.gstatic.com）や emfont（font.emtech.cc）から直接フォントのサブセットを取得します。',
          '通常の HTTP 通信の仕組み上、これらの外部 CDN にはお客様の IP アドレスや User-Agent が送信されます。Google の取り扱いについては Google プライバシーポリシー（policies.google.com/privacy）をご参照ください。',
        ],
      },
      {
        title: '6. 外部リンクについて',
        body: [
          '各フォントページの「フォントを入手」およびライセンス原文リンクは、公式配布元（Google Fonts、GitHub リポジトリ、制作者公式サイトなど）へ移動します。移動先サイトのプライバシーポリシーに従ってください。',
        ],
      },
    ],
    contactPrompt: 'プライバシーに関するご質問がある場合は、お問い合わせページよりご連絡ください。',
    contactLinkLabel: 'お問い合わせ・報告ページへ',
  },
  'zh-Hans': {
    title: '隐私政策',
    metaDesc:
      '了解 Free Fonts for Work 如何处理浏览数据、Cookie、本地存储（localStorage）、Vercel Web Analytics、Google Analytics（可随时关闭），以及与第三方字体 CDN 的连接。',
    lead: 'Free Fonts for Work 是纯静态网站，没有用户账号，也不使用广告 Cookie；统计分析用的 Cookie 可以随时关闭；在欧洲经济区、英国和瑞士，只有在你同意后才会设置。下面透明地说明你浏览本站时发生的所有数据处理与网络连接。',
    updatedLabel: '最后更新',
    updatedDate: '2026-12-28',
    sections: [
      {
        title: '1. 我们不收集的数据',
        body: [
          '本站没有注册或登录机制，没有后端数据库，也不会在你的浏览器中植入跨站广告追踪 Cookie。我们不建立用户画像，也不出售个人信息；统计分析用的 Cookie 可以随时关闭（见第 3 节）。',
        ],
      },
      {
        title: '2. 匿名流量统计（Vercel Web Analytics）',
        body: [
          '本站使用 Vercel Web Analytics 统计页面浏览量与基本交互事件（复制嵌入代码、点击“获取字体”、收藏字体，以及在字体组合器中复制或分享组合），帮助我们了解哪些字体与功能最有用。',
          'Vercel Web Analytics 是无 Cookie（cookieless）的统计服务，不会跨站追踪个人访客，只提供汇总后的匿名数据。它不设置 Cookie，因此不受 Cookie 提示栏中选择的影响。',
        ],
      },
      {
        title: '3. Google Analytics（可随时关闭）',
        body: [
          '本站还使用 Google Analytics 4。在大多数地区，它默认开启，你可以在 Cookie 提示栏中点击“拒绝”，或随时通过页脚的“Cookie 设置”关闭。如果你之前已经拒绝，我们会继续遵守你的选择。',
          '如果你位于欧洲经济区、英国或瑞士，或者浏览器启用了全球隐私控制（Global Privacy Control），只有在你点击“同意”后才会启用。在此之前，本站不会加载 Google Analytics 脚本，不会向 Google Analytics 发送任何数据，也不会设置它的 Cookie。无法判断地区时也按此处理。',
          '为了应用正确的默认设置，我们的托管服务商 Vercel 会根据你的 IP 地址推算所在国家或地区。这项判断在我们自己的域名上完成，我们不会存储结果，也不会发送给 Google。',
          '启用时，Google Analytics 会设置第一方 Cookie（_ga 和 _ga_<id>）来区分不同访客，并记录页面浏览以及上述相同的交互事件（复制嵌入代码、点击“获取字体”、收藏字体，以及在字体组合器中复制或分享组合）。此外，你在首页搜索框中输入的字体名称关键词也会被记录（只发送给 Google Analytics，不会发送给 Vercel Web Analytics），帮助我们了解访客想找哪些字体。Google 会收到页面网址与标题、来源页面（referrer）、浏览器与设备信息，以及根据 IP 地址推算的大致地理位置；Google Analytics 4 不会存储 IP 地址。',
          '广告相关功能全部关闭：广告存储（ad storage）、广告用户数据（ad user data）与广告个性化（ad personalization）始终设为拒绝，未启用 Google 信号（Google Signals），数据也不会用于广告投放。',
          '你可以随时通过页脚的“Cookie 设置”链接更改选择；改为拒绝后，会停止 Google Analytics 并删除它的 Cookie。你也可以使用 Google 提供的“Google Analytics 停用”浏览器插件（tools.google.com/dlpage/gaoptout）。关于 Google 如何处理这些数据，请参阅 Google 官方隐私政策（policies.google.com/privacy）。',
        ],
      },
      {
        title: '4. 本地存储（localStorage 与 sessionStorage）',
        body: [
          '为了记住你的界面偏好，本站会在你的浏览器本地保存以下项目：深色／浅色主题（theme）、手动选择的语言（lang）、单次会话内的语言自动跳转标记（langRedirected）、你的“我感兴趣”字体清单（favorites），以及你在 Cookie 提示栏中的选择（analytics-consent）。',
          '这些数据只保存在你的设备上，不会上传到任何服务器；清除浏览数据即可随时删除。',
        ],
      },
      {
        title: '5. 第三方字体 CDN 连接（Google Fonts 与 emfont）',
        body: [
          '本站不自行托管字体文件。当你浏览字体预览卡片、演示网站或字体组合器时，你的浏览器会直接向 Google Fonts（fonts.googleapis.com / fonts.gstatic.com）与 emfont（font.emtech.cc）发送标准 HTTP 请求，以加载字体子集。',
          '根据网络通信协议的运作方式，这些第三方 CDN 会收到你的 IP 地址与浏览器 User-Agent。关于 Google Fonts 的隐私说明，请参阅 Google 官方隐私政策（policies.google.com/privacy）。',
        ],
      },
      {
        title: '6. 外部链接',
        body: [
          '每款字体页面上的“获取字体”与授权原文链接都指向官方来源（如 Google Fonts、GitHub 项目页或字体开发者网站），这些网站适用各自的隐私条款。',
        ],
      },
    ],
    contactPrompt: '如果你对本站的隐私说明有任何疑问，欢迎通过联系页面与我们联系。',
    contactLinkLabel: '前往联系与反馈页面',
  },
  ko: {
    title: '개인정보 처리방침',
    metaDesc:
      'Free Fonts for Work가 방문 분석(Vercel Web Analytics, 언제든지 끌 수 있는 Google Analytics), 쿠키, 브라우저 localStorage, 외부 폰트 CDN(Google Fonts, emfont) 요청을 어떻게 다루는지 안내해요.',
    lead: 'Free Fonts for Work는 완전한 정적 웹사이트예요. 회원 계정도 광고 쿠키도 없으며, 분석용 쿠키는 언제든지 끌 수 있어요. 유럽경제지역, 영국, 스위스에서는 동의했을 때만 설정돼요. 이 사이트를 둘러볼 때 일어나는 데이터 처리와 네트워크 연결을 아래에 투명하게 정리했어요.',
    updatedLabel: '최종 업데이트',
    updatedDate: '2026-12-28',
    sections: [
      {
        title: '1. 수집하지 않는 정보',
        body: [
          '이 사이트에는 회원가입이나 로그인 기능, 백엔드 데이터베이스가 없고, 여러 사이트를 넘나들며 추적하는 광고 쿠키도 사용하지 않아요. 사용자 프로필을 만들거나 개인정보를 판매하지도 않아요. 분석용 쿠키는 언제든지 끌 수 있어요(3항 참고).',
        ],
      },
      {
        title: '2. 개인정보 친화적인 방문 분석(Vercel Web Analytics)',
        body: [
          '어떤 폰트와 기능이 가장 도움이 되는지 파악하기 위해 Vercel Web Analytics로 페이지 조회수와 기본적인 기능 사용 이벤트(임베드 코드 복사, ‘폰트 받기’ 클릭, 별표, 폰트 조합기에서의 복사·공유)를 집계해요.',
          'Vercel Web Analytics는 쿠키를 쓰지 않는(cookieless) 분석 도구로, 여러 웹사이트에 걸쳐 개인을 추적하지 않으며 저희는 집계된 수치만 볼 수 있어요. 쿠키를 쓰지 않기 때문에 쿠키 배너에서의 선택과 관계없이 작동해요.',
        ],
      },
      {
        title: '3. Google Analytics(언제든지 끌 수 있어요)',
        body: [
          '이 사이트는 Google Analytics 4도 사용해요. 대부분의 지역에서는 기본으로 켜져 있고, 쿠키 배너에서 ‘거부’를 누르거나 페이지 아래쪽의 ‘쿠키 설정’에서 언제든지 끌 수 있어요. 이전에 거부했다면 그 선택을 계속 존중해요.',
          '유럽경제지역, 영국, 스위스에서 접속했거나 브라우저가 Global Privacy Control 신호를 보내는 경우에는 ‘동의’를 눌러야만 켜져요. 그전에는 Google Analytics 스크립트를 불러오지 않고, Google Analytics로 아무것도 보내지 않으며, 관련 쿠키도 설정하지 않아요. 지역을 알 수 없을 때도 마찬가지예요.',
          '알맞은 기본값을 적용하기 위해 호스팅 업체인 Vercel이 IP 주소로 접속 국가를 추정해요. 이 과정은 이 사이트의 도메인에서 이루어지고, 저희는 결과를 저장하거나 Google로 보내지 않아요.',
          '켜져 있으면 Google Analytics가 방문자를 구별하기 위해 퍼스트 파티 쿠키(_ga, _ga_<id>)를 설정하고, 페이지 조회와 위와 같은 기능 사용 이벤트(임베드 코드 복사, ‘폰트 받기’ 클릭, 별표, 폰트 조합기에서의 복사·공유)를 기록해요. 또한 홈 화면 검색창에 입력한 검색어도 기록해요(Google Analytics에만 보내고, Vercel Web Analytics에는 보내지 않아요). 방문자가 어떤 폰트를 찾는지 파악하기 위해서예요. Google에는 페이지 URL과 제목, 리퍼러, 브라우저와 기기 정보, IP 주소로 추정한 대략적인 위치가 전달돼요. Google Analytics 4는 IP 주소를 저장하지 않아요.',
          '광고 관련 기능은 모두 꺼져 있어요. 광고 저장소(ad storage), 광고 사용자 데이터(ad user data), 광고 맞춤설정(ad personalization)은 항상 거부 상태이고, Google 신호 데이터(Google Signals)는 사용하지 않으며, 데이터를 광고 타기팅에 쓰지 않아요.',
          '선택은 페이지 아래쪽의 ‘쿠키 설정’ 링크에서 언제든지 바꿀 수 있어요. 거부로 바꾸면 Google Analytics가 중지되고 관련 쿠키도 삭제돼요. Google의 차단용 브라우저 부가기능(tools.google.com/dlpage/gaoptout)을 사용할 수도 있어요. Google이 데이터를 처리하는 방식은 Google 개인정보 처리방침(policies.google.com/privacy)을 참고하세요.',
        ],
      },
      {
        title: '4. 브라우저 로컬 저장소(localStorage 및 sessionStorage)',
        body: [
          '설정을 기억하기 위해 브라우저에 다음 항목을 저장해요. 다크/라이트 테마(theme), 직접 선택한 인터페이스 언어(lang), 세션 동안의 언어 자동 이동 여부(langRedirected), 별표한 폰트의 관심 목록(favorites), 쿠키 배너에서의 선택(analytics-consent).',
          '이 값들은 사용자의 기기를 벗어나지 않으며 어떤 서버에도 업로드되지 않아요. 브라우저의 사이트 데이터를 삭제하면 바로 지워져요.',
        ],
      },
      {
        title: '5. 외부 폰트 CDN 연결(Google Fonts 및 emfont)',
        body: [
          '이 사이트는 폰트 파일을 자체 서버에 호스팅하지 않아요. 카드 미리보기, 데모 페이지, 폰트 조합기에서 폰트를 볼 때 브라우저가 Google Fonts(fonts.googleapis.com / fonts.gstatic.com)와 emfont(font.emtech.cc)에 직접 요청해 폰트 서브셋을 불러와요.',
          '일반적인 웹 요청과 마찬가지로 이 외부 CDN에는 사용자의 IP 주소와 브라우저 User-Agent가 전달돼요. Google이 요청을 처리하는 방식은 Google 개인정보 처리방침(policies.google.com/privacy)을 참고하세요.',
        ],
      },
      {
        title: '6. 외부 링크',
        body: [
          '‘폰트 받기’와 라이선스 링크는 공식 출처(Google Fonts, GitHub 저장소, 폰트 제작사 페이지 등)로 바로 연결되며, 해당 사이트에는 각자의 개인정보 처리방침이 적용돼요.',
        ],
      },
    ],
    contactPrompt: '이 개인정보 처리방침에 관해 궁금한 점이 있다면 문의 페이지로 연락해 주세요.',
    contactLinkLabel: '문의 및 제보 페이지로 이동',
  },
};

export interface ContactCopy {
  title: string;
  metaDesc: string;
  lead: string;
  cards: {
    key: 'license' | 'suggest' | 'author';
    title: string;
    desc: string;
    checklist: string[];
  }[];
  channelsTitle: string;
  channelGithub: string;
  channelGithubDesc: string;
  channelEmail: string;
  channelForm: string;
  channelFallbackTitle: string;
  channelFallbackDesc: string;
  licenseLinkLabel: string;
}

/** 聯絡與回報頁內容（五語系） */
export const contactContent: Record<Locale, ContactCopy> = {
  'zh-Hant': {
    title: '聯絡與回報',
    metaDesc:
      '回報字體授權錯誤或失效連結、推薦符合 A 級開源授權的免費商用字體，或以字體作者身分聯繫 Free Fonts for Work。',
    lead: '發現授權標示有誤、下載連結失效，或想推薦一款優質的開源免費商用字體？歡迎透過下方管道告訴我們。',
    cards: [
      {
        key: 'license',
        title: '回報授權錯誤或死連結',
        desc: '我們重視每一筆授權資訊的準確性。如果發現條款更新、連結失效或字體無法載入，請提供：',
        checklist: [
          '字體名稱或本站頁面網址',
          '問題說明（例如授權異動、連結 404、字重缺漏）',
          '官方來源或授權原文連結',
        ],
      },
      {
        key: 'suggest',
        title: '推薦收錄開源字體',
        desc: '本站目前僅收錄 A 級開源授權字體，推薦前請先確認符合以下條件：',
        checklist: [
          '授權為 SIL OFL 1.1、Apache 2.0、MIT、CC0 或 Ubuntu Font License',
          '具有公開可查的官方下載與授權原文頁面',
          '支援子集化或分塊載入（如 Google Fonts、jsDelivr dynamic-subset、emfont）',
        ],
      },
      {
        key: 'author',
        title: '字體作者與字型廠聯繫',
        desc: '如果你是已收錄字體的作者或維護者，想更新設計師署名、官方連結、預覽句或授權備註，隨時歡迎聯繫我們協助調整。',
        checklist: [
          '字體名稱與你希望更新的欄位',
          '官方網站或 GitHub 專案連結',
        ],
      },
    ],
    channelsTitle: '聯繫管道',
    channelGithub: '在 GitHub 開啟 Issue',
    channelGithubDesc: '適合回報授權異動、死連結或公開推薦開源字體。',
    channelEmail: '寄送 Email',
    channelForm: '填寫線上回報／推薦表單',
    channelFallbackTitle: '公開回報與推薦管道準備中',
    channelFallbackDesc:
      '我們正在整理公開 GitHub Repository 與專屬聯絡信箱。在這之前，你也可以先查看授權說明頁了解收錄準則。',
    licenseLinkLabel: '查看授權說明與收錄原則',
  },
  en: {
    title: 'Contact & Report',
    metaDesc:
      'Report a license error or broken download link, suggest a Tier A open-source font, or reach out as a typeface author to Free Fonts for Work.',
    lead: 'Spotted a license discrepancy, broken download link, or an open-source typeface we should add? Here is how to reach us.',
    cards: [
      {
        key: 'license',
        title: 'Report a license error or broken link',
        desc: 'Accuracy is our top priority. If a license changed, a download URL broke, or a preview fails to load, please include:',
        checklist: [
          'Font name or page URL on Free Fonts for Work',
          'What went wrong (license update, 404 link, missing weights)',
          'Link to the official upstream page or LICENSE file',
        ],
      },
      {
        key: 'suggest',
        title: 'Suggest an open-source font',
        desc: 'We currently only list Tier A open-source typefaces. Before suggesting a font, please check:',
        checklist: [
          'Licensed under SIL OFL 1.1, Apache 2.0, MIT, CC0, or Ubuntu Font License',
          'Has a verifiable official download and license URL',
          'Supports subsetting or split unicode-range web delivery (Google Fonts, jsDelivr dynamic-subset, emfont)',
        ],
      },
      {
        key: 'author',
        title: 'Type designers & maintainers',
        desc: 'If you created or maintain a listed typeface and want to update credits, official download URLs, sample text, or license notes, we are happy to update it promptly.',
        checklist: [
          'Typeface name and requested updates',
          'Official website or GitHub repository link',
        ],
      },
    ],
    channelsTitle: 'How to reach us',
    channelGithub: 'Open a GitHub Issue',
    channelGithubDesc: 'Best for license reports, broken links, and open-source font suggestions.',
    channelEmail: 'Send an email',
    channelForm: 'Submit via feedback form',
    channelFallbackTitle: 'Public submission channels coming soon',
    channelFallbackDesc:
      'We are finalizing our public GitHub issue tracker and contact inbox. In the meantime, you can review our open-source license criteria.',
    licenseLinkLabel: 'Read our license guide',
  },
  ja: {
    title: 'お問い合わせ・報告',
    metaDesc:
      'ライセンス表記の誤りやリンク切れの報告、オープンソース商用無料フォントの推薦、制作者様からのご連絡はこちら。',
    lead: 'ライセンス情報の誤りやリンク切れを見つけた場合、または掲載してほしいオープンソースフォントがある場合は、以下の窓口からご連絡ください。',
    cards: [
      {
        key: 'license',
        title: 'ライセンス誤記・リンク切れの報告',
        desc: '情報の正確さを最優先にしています。条件変更やリンク切れ、表示不具合を見つけた際は以下をお知らせください：',
        checklist: [
          'フォント名または本サイトのページ URL',
          '問題の内容（ライセンス変更、404 リンク、ウェイト不足など）',
          '公式ページまたはライセンス原文の URL',
        ],
      },
      {
        key: 'suggest',
        title: 'オープンソースフォントの推薦',
        desc: '本サイトでは現在、オープンソースライセンスのフォントのみを掲載しています。以下の条件をご確認ください：',
        checklist: [
          'SIL OFL 1.1・Apache 2.0・MIT・CC0・Ubuntu Font License のいずれか',
          '公式の配布ページおよびライセンス原文が確認できること',
          'サブセット化や分割配信（Google Fonts・jsDelivr 等）に対応していること',
        ],
      },
      {
        key: 'author',
        title: 'フォント制作者・メンテナーの方へ',
        desc: '掲載フォントの制作者様で、クレジット表記・公式配布リンク・サンプル文・ライセンス注記の修正をご希望の場合は、速やかに対応いたします。',
        checklist: [
          'フォント名と修正希望内容',
          '公式サイトまたは GitHub リポジトリの URL',
        ],
      },
    ],
    channelsTitle: '連絡窓口',
    channelGithub: 'GitHub で Issue を作成',
    channelGithubDesc: 'ライセンス報告・リンク切れ・フォント推薦に最適です。',
    channelEmail: 'メールを送る',
    channelForm: '報告・推薦フォームを開く',
    channelFallbackTitle: '公開窓口を準備中です',
    channelFallbackDesc:
      '現在、公開 GitHub リポジトリおよび専用連絡先を整備しています。それまでの間、ライセンス解説ページで掲載基準をご確認いただけます。',
    licenseLinkLabel: 'ライセンス解説を見る',
  },
  'zh-Hans': {
    title: '联系与反馈',
    metaDesc:
      '反馈字体授权错误或失效链接、推荐符合 A 级开源授权的免费商用字体，或以字体作者身份联系 Free Fonts for Work。',
    lead: '发现授权标注有误、下载链接失效，或想推荐一款优质的开源免费商用字体？欢迎通过下方渠道告诉我们。',
    cards: [
      {
        key: 'license',
        title: '反馈授权错误或失效链接',
        desc: '我们重视每一条授权信息的准确性。如果发现条款更新、链接失效或字体无法加载，请提供：',
        checklist: [
          '字体名称或本站页面网址',
          '问题说明（例如授权变更、链接 404、缺少字重）',
          '官方来源或授权原文链接',
        ],
      },
      {
        key: 'suggest',
        title: '推荐收录开源字体',
        desc: '本站目前只收录 A 级开源授权字体，推荐前请先确认符合以下条件：',
        checklist: [
          '授权为 SIL OFL 1.1、Apache 2.0、MIT、CC0 或 Ubuntu Font License',
          '有可公开查询的官方下载页与授权原文页',
          '支持子集化或分块加载（如 Google Fonts、jsDelivr dynamic-subset、emfont）',
        ],
      },
      {
        key: 'author',
        title: '致字体作者与厂商',
        desc: '如果你是已收录字体的作者或维护者，想更新设计师署名、官方链接、预览文字或授权备注，随时欢迎联系我们协助调整。',
        checklist: [
          '字体名称与你希望更新的字段',
          '官方网站或 GitHub 项目链接',
        ],
      },
    ],
    channelsTitle: '联系渠道',
    channelGithub: '在 GitHub 提交 Issue',
    channelGithubDesc: '适合反馈授权变更、失效链接或公开推荐开源字体。',
    channelEmail: '发送邮件',
    channelForm: '填写在线反馈／推荐表单',
    channelFallbackTitle: '公开反馈与推荐渠道筹备中',
    channelFallbackDesc:
      '我们正在整理公开的 GitHub 仓库与专用联系邮箱。在此之前，你也可以先查看授权说明页，了解收录标准。',
    licenseLinkLabel: '查看授权说明与收录原则',
  },
  ko: {
    title: '문의 및 제보',
    metaDesc:
      '폰트 라이선스 오류나 깨진 다운로드 링크를 제보하고, A등급 오픈소스 폰트를 추천하거나, 폰트 제작자로서 Free Fonts for Work에 연락해 주세요.',
    lead: '라이선스 표기가 잘못되었거나 다운로드 링크가 깨졌나요? 추가했으면 하는 오픈소스 폰트가 있나요? 아래 방법으로 알려 주세요.',
    cards: [
      {
        key: 'license',
        title: '라이선스 오류·깨진 링크 제보',
        desc: '정확한 정보를 가장 중요하게 생각해요. 라이선스가 바뀌었거나, 다운로드 URL이 깨졌거나, 미리보기가 불러와지지 않는다면 다음 내용을 함께 알려 주세요.',
        checklist: [
          '폰트 이름 또는 이 사이트의 페이지 URL',
          '문제 내용(라이선스 변경, 404 링크, 누락된 웨이트 등)',
          '공식 페이지 또는 라이선스 원문 링크',
        ],
      },
      {
        key: 'suggest',
        title: '오픈소스 폰트 추천',
        desc: '현재 이 사이트는 A등급 오픈소스 라이선스 폰트만 소개해요. 추천하기 전에 다음 조건을 확인해 주세요.',
        checklist: [
          'SIL OFL 1.1, Apache 2.0, MIT, CC0, Ubuntu Font License 중 하나로 배포될 것',
          '공식 다운로드 페이지와 라이선스 원문 URL을 확인할 수 있을 것',
          '서브셋 또는 unicode-range 분할 웹 제공을 지원할 것(Google Fonts, jsDelivr dynamic-subset, emfont 등)',
        ],
      },
      {
        key: 'author',
        title: '폰트 디자이너·관리자분께',
        desc: '소개된 폰트를 만들었거나 관리하고 계시다면 크레디트, 공식 다운로드 URL, 샘플 문구, 라이선스 메모 수정을 요청해 주세요. 빠르게 반영할게요.',
        checklist: [
          '폰트 이름과 수정하고 싶은 내용',
          '공식 웹사이트 또는 GitHub 저장소 링크',
        ],
      },
    ],
    channelsTitle: '연락 방법',
    channelGithub: 'GitHub에 이슈 등록',
    channelGithubDesc: '라이선스 제보, 깨진 링크, 오픈소스 폰트 추천에 가장 적합해요.',
    channelEmail: '이메일 보내기',
    channelForm: '제보·추천 양식 작성',
    channelFallbackTitle: '공개 제보 채널을 준비하고 있어요',
    channelFallbackDesc:
      '공개 GitHub 이슈 트래커와 문의 메일함을 정리하고 있어요. 그동안 라이선스 안내 페이지에서 수록 기준을 확인할 수 있어요.',
    licenseLinkLabel: '라이선스 안내 보기',
  },
};
