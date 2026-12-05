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

/** About 頁 FAQ（三語系） */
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
};

/** About 頁介紹段落（三語系，聚焦本站提供的服務與價值） */
export const aboutIntro: Record<Locale, string[]> = {
  'zh-Hant': [
    '本站是一個精選「免費商用」中英文字體的字庫。我們只收錄確認可免費用於商業用途的字體，替你把授權這關先把好，讓你不必再一款一款查證是否踩雷。',
    '除了瀏覽字體，你還能點進任一款字體，在一個真實的示範網站裡看它套用在各種字級、字重、字距與行高下的實際樣子，也看得到它用在介面元件、數字與表格時的表現——所見即所得，挑字更有把握。',
  ],
  en: [
    'This is a curated library of CJK and Latin fonts that are free for commercial use. We only list fonts verified as OK for commercial work, so you don’t have to vet each one’s license yourself.',
    'Beyond browsing, you can open any font inside a real demo site to see it across sizes, weights, letter-spacing and line-height — plus how it holds up in interface elements, numerals and tables. What you see is what you get, so you can pick with confidence.',
  ],
  ja: [
    '本サイトは「商用無料」の日本語・中国語・欧文フォントを厳選したライブラリです。商用利用可と確認できたフォントだけを掲載し、ライセンス確認の手間を肩代わりします。一つずつ地雷を踏まないか調べる必要はありません。',
    '閲覧だけでなく、任意のフォントを実際のデモサイトで開き、各文字サイズ・ウェイト・字間・行間での見え方を確認できます。UI パーツや数字・表組みでの見え方まで確認可能。見たままが結果なので、安心して選べます。',
  ],
};

/** About 頁「本站服務」清單（三語系） */
export const aboutServices: Record<Locale, Service[]> = {
  'zh-Hant': [
    { icon: 'i-ph:cards', title: '字體庫即時預覽', desc: '以卡片瀏覽數十款可免費商用的中英字體，捲到哪就即時預覽到哪，還能依分類、字集與關鍵字篩選。' },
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
};

/**
 * 使用說明頁的內容（三語系）。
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
          desc: '若這套字同時支援多種語言，上方會出現語言切換鈕，可以看它排日文、繁中或英文的效果。只支援一種語言時就不會顯示。',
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
          desc: 'If a typeface covers more than one language, buttons appear to switch the sample between Japanese, Traditional Chinese and English. Single-language fonts show no switcher.',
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
          desc: '複数言語に対応したフォントでは、日本語・繁体字中国語・英語を切り替えるボタンが表示されます。1 言語のみの場合は表示されません。',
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
};

/** 授權頁「常見誤區」（三語系） */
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

/** 隱私權政策頁內容（三語系） */
export const privacyContent: Record<Locale, PrivacyCopy> = {
  'zh-Hant': {
    title: '隱私權政策',
    metaDesc:
      '了解 Free Fonts for Work 如何處理瀏覽資料、本機儲存空間（localStorage）、Vercel Web Analytics 與第三方字體 CDN 連線。',
    lead: 'Free Fonts for Work 是純靜態網站，沒有會員帳號、不設定追蹤型 Cookie，也不收集個人身份資訊。以下透明說明你瀏覽本站時發生的所有資料與網路連線。',
    updatedLabel: '最後更新',
    updatedDate: '2026-12-05',
    sections: [
      {
        title: '1. 我們不收集的資料',
        body: [
          '本站沒有註冊或登入機制、沒有後端資料庫，也不會在你的瀏覽器中植入跨站廣告追蹤 Cookie。',
        ],
      },
      {
        title: '2. 匿名流量統計（Vercel Web Analytics）',
        body: [
          '本站使用 Vercel Web Analytics 統計頁面瀏覽量與基本互動事件（例如複製嵌入語法、點擊取得字體與收藏次數），協助我們了解哪些字體與功能最有幫助。',
          'Vercel Web Analytics 為無 Cookie（cookieless）統計服務，不跨站追蹤個別訪客，僅提供彙總後的匿名數據。',
        ],
      },
      {
        title: '3. 本機儲存空間（localStorage 與 sessionStorage）',
        body: [
          '為了記住你的介面偏好，本站會在你的瀏覽器本機儲存以下項目：深色／淺色主題（theme）、手動選擇的語系（lang）、單次工作階段語系自動導向標記（langRedirected），以及你的「我有興趣」字體清單（fav-fonts）。',
          '這些資料僅存在你的裝置上，不會上傳至任何伺服器；清除瀏覽資料即可隨時刪除。',
        ],
      },
      {
        title: '4. 第三方字體 CDN 連線（Google Fonts 與 emfont）',
        body: [
          '本站不自行託管字型檔。當你瀏覽字體預覽卡片、示範網站或字體組合器時，你的瀏覽器會直接向 Google Fonts（fonts.googleapis.com / fonts.gstatic.com）與 emfont（font.emtech.cc）發送標準 HTTP 請求以載入字體子集。',
          '依照網路通訊協定運作方式，這些第三方 CDN 會收到你的 IP 位址與瀏覽器 User-Agent。關於 Google Fonts 的隱私權說明，請參閱 Google 官方隱私權政策（policies.google.com/privacy）。',
        ],
      },
      {
        title: '5. 外部連結',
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
      'How Free Fonts for Work handles analytics, browser localStorage, and third-party font CDN requests (Google Fonts and emfont).',
    lead: 'Free Fonts for Work is a fully static website with no user accounts, no tracking cookies, and no personal data collection. Here is a transparent summary of everything that happens when you browse this site.',
    updatedLabel: 'Last updated',
    updatedDate: '2026-12-05',
    sections: [
      {
        title: '1. Data we do not collect',
        body: [
          'This site has no registration, login, backend database, or cross-site advertising cookies. We do not build user profiles or sell personal data.',
        ],
      },
      {
        title: '2. Privacy-friendly analytics (Vercel Web Analytics)',
        body: [
          'We use Vercel Web Analytics to measure aggregate page views and basic feature interactions (such as copying embed code, clicking “Get font”, and starring fonts) so we know what helps visitors most.',
          'Vercel Web Analytics is cookieless and does not track individuals across websites; we only see aggregated metrics.',
        ],
      },
      {
        title: '3. Local browser storage (localStorage & sessionStorage)',
        body: [
          'To remember your preferences, this site stores small keys locally in your browser: light/dark theme (theme), selected interface language (lang), a per-session redirect flag (langRedirected), and your Shortlist of starred fonts (fav-fonts).',
          'These values never leave your device and are never uploaded to any server. Clearing your browser site data removes them immediately.',
        ],
      },
      {
        title: '4. Third-party font CDNs (Google Fonts & emfont)',
        body: [
          'We do not re-host font files on our own servers. When you preview fonts on cards, demo pages, or the Font Stack Playground, your browser requests subsetted stylesheets and font files directly from Google Fonts (fonts.googleapis.com / fonts.gstatic.com) and emfont (font.emtech.cc).',
          'As with any standard web request, those third-party CDNs receive your IP address and browser User-Agent. For details on how Google handles requests, please review Google’s Privacy Policy (policies.google.com/privacy).',
        ],
      },
      {
        title: '5. External links',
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
      'Free Fonts for Work におけるアクセス解析、localStorage の利用、および Google Fonts や emfont などの外部フォント CDN 通信について説明します。',
    lead: 'Free Fonts for Work は完全な静的サイトです。アカウント登録やトラッキング Cookie は使用せず、個人を特定する情報も収集しません。閲覧時に発生するデータ処理と外部通信を以下に明示します。',
    updatedLabel: '最終更新日',
    updatedDate: '2026-12-05',
    sections: [
      {
        title: '1. 収集しない情報',
        body: [
          '本サイトには会員登録・ログイン機能、バックエンドデータベース、クロスサイト追跡用の広告 Cookie は一切ありません。',
        ],
      },
      {
        title: '2. 匿名アクセス解析（Vercel Web Analytics）',
        body: [
          'どのフォントや機能が役立っているかを把握するため、Vercel Web Analytics を用いてページビューおよび基本的な操作イベント（コードコピー、「フォントを入手」クリック、お気に入り登録など）を集計しています。',
          'Vercel Web Analytics は Cookie を使用しない（cookieless）解析ツールであり、個人を跨いで追跡せず、集計データのみを扱います。',
        ],
      },
      {
        title: '3. ブラウザのローカル保存（localStorage / sessionStorage）',
        body: [
          '表示設定を保持するため、お使いのブラウザ内にテーマ設定（theme）、選択言語（lang）、セッション内の言語リダイレクト判定（langRedirected）、「気になる」フォント一覧（fav-fonts）を保存します。',
          'これらのデータはお使いの端末内にのみ保存され、サーバーへ送信されることはありません。ブラウザのサイトデータを消去するといつでも削除できます。',
        ],
      },
      {
        title: '4. 外部フォント CDN との通信（Google Fonts・emfont）',
        body: [
          '本サイトはフォントファイルを自前で再配布していません。カード一覧、デモサイト、フォント組み合わせツールを表示する際、ブラウザは Google Fonts（fonts.googleapis.com / fonts.gstatic.com）や emfont（font.emtech.cc）から直接フォントのサブセットを取得します。',
          '通常の HTTP 通信の仕組み上、これらの外部 CDN にはお客様の IP アドレスや User-Agent が送信されます。Google の取り扱いについては Google プライバシーポリシー（policies.google.com/privacy）をご参照ください。',
        ],
      },
      {
        title: '5. 外部リンクについて',
        body: [
          '各フォントページの「フォントを入手」およびライセンス原文リンクは、公式配布元（Google Fonts、GitHub リポジトリ、制作者公式サイトなど）へ移動します。移動先サイトのプライバシーポリシーに従ってください。',
        ],
      },
    ],
    contactPrompt: 'プライバシーに関するご質問がある場合は、お問い合わせページよりご連絡ください。',
    contactLinkLabel: 'お問い合わせ・報告ページへ',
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

/** 聯絡與回報頁內容（三語系） */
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
};
