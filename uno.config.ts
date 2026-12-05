import {
  defineConfig,
  presetIcons,
  presetTypography,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss';

export default defineConfig({
  presets: [
    presetWind3(),
    presetTypography(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  // 資料驅動（來自 content.ts）的圖示 class 需 safelist，UnoCSS 才會產生
  safelist: [
    'i-ph:cards',
    'i-ph:browser',
    'i-ph:stack',
    'i-ph:seal-check',
    // 使用說明頁（guideSections）另外用到的圖示
    'i-ph:star',
    'i-ph:gear',
  ],
  theme: {
    colors: {
      // 品牌色以 CSS 變數表示，供淺/深色主題切換（值定義於 src/styles/global.css）
      ink: {
        DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
        soft: 'rgb(var(--ink-soft) / <alpha-value>)',
        muted: 'rgb(var(--ink-muted) / <alpha-value>)',
      },
      amber: {
        DEFAULT: 'rgb(var(--amber) / <alpha-value>)',
        soft: 'rgb(var(--amber-soft) / <alpha-value>)',
        // 紙面上的 amber 文字（小字亦達 AA）
        text: 'rgb(var(--amber-text) / <alpha-value>)',
      },
      // amber 底色上的前景色（淺色為白、深色為近黑）
      'on-amber': 'rgb(var(--on-amber) / <alpha-value>)',
      paper: {
        DEFAULT: 'rgb(var(--paper) / <alpha-value>)',
        soft: 'rgb(var(--paper-soft) / <alpha-value>)',
      },
      // 卡面與線條（線條以黑/白 + 透明度表現，深色時自動翻白）
      surface: 'rgb(var(--surface) / <alpha-value>)',
      line: 'rgb(var(--line) / <alpha-value>)',
    },
    fontFamily: {
      // UI 使用系統字，避免 UI 也拖慢載入
      sans: [
        'system-ui',
        '-apple-system',
        '"Segoe UI"',
        'Roboto',
        '"Noto Sans TC"',
        '"PingFang TC"',
        '"Microsoft JhengHei"',
        'sans-serif',
      ].join(','),
    },
  },
  shortcuts: {
    'container-page': 'max-w-6xl mx-auto px-4 sm:px-6',
    // 全站統一的頁面與區塊標題樣式（單一來源，避免各頁字級／顏色／行高漂移）
    'page-title': 'text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl',
    'page-subtitle': 'mt-3 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg',
    'section-title': 'text-xl font-bold tracking-tight text-ink sm:text-2xl',
    'section-subtitle': 'mt-1 text-sm leading-relaxed text-ink-muted',
    'chip': 'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
    'btn': 'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors',
    'btn-primary': 'btn bg-amber text-on-amber hover:bg-amber-soft',
    'btn-ghost': 'btn border border-line/15 text-ink-soft hover:bg-line/5',
    // 「我有興趣」星星鈕：兩個 icon 都輸出，由 aria-pressed 決定顯示哪一個（見 global.css）
    'fav-btn':
      'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg text-ink-muted transition-colors hover:bg-line/10 hover:text-amber-text',
    // 主題感知的程式碼區塊：深底＋淺色描邊，深/淺色皆清楚（值見 global.css）
    'code-block': 'overflow-x-auto rounded-lg border border-line/15 bg-[rgb(var(--code-bg))] p-4 text-sm text-[rgb(var(--code-fg))]',
  },
});
