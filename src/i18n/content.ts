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
