import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { locales, type Locale } from './lib/i18n';

/** 由站台語系清單產生「每個語系一個欄位」的 object schema（授權 JSON 的 tldr/summary/notes 用） */
function perLocale<T extends z.ZodTypeAny>(schema: T) {
  return z.object(
    Object.fromEntries(locales.map((l) => [l, schema])) as Record<Locale, T>,
  );
}

/**
 * 字體資料集合。
 * 每個字體一個 YAML 檔於 src/data/fonts/*.yaml。
 * 硬性條件：現階段僅收錄 A 級開源字體（license.tier === 'A' 且 commercialOk === true），
 * 且 license.id 必須對應 licenses 集合。
 */
// 保留原始檔名（含小數點）為 id，避免預設 slug 化把 apache-2.0 變成 apache-20
const keepJsonId = ({ entry }: { entry: string }) => entry.replace(/\.json$/, '');
const keepYamlId = ({ entry }: { entry: string }) => entry.replace(/\.ya?ml$/, '');

/** YAML 中未加引號的 YYYY-MM-DD 會被 js-yaml 解析為 Date，此處統一正規化為 YYYY-MM-DD 字串 */
const isoDateString = z
  .union([
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD date'),
    z.date().transform((d) => d.toISOString().slice(0, 10)),
  ]);

const faqItemSchema = z.object({
  q: z.string().min(1),
  a: z.string().min(1),
});

const localeContentSchema = z.object({
  summary: z.string().min(1).optional(),
  faq: z.array(faqItemSchema).optional(),
});

const usageSchema = z.object({
  print: z.enum(['yes', 'no', 'conditional']),
  webEmbed: z.enum(['yes', 'no', 'conditional']),
  appEmbed: z.enum(['yes', 'no', 'conditional']),
  logo: z.enum(['yes', 'no', 'conditional']),
  video: z.enum(['yes', 'no', 'conditional']),
  redistribute: z.enum(['yes', 'with-license', 'no']),
  modify: z.enum(['yes', 'rename-required', 'no']),
  attribution: z.enum(['no', 'with-font-file', 'always']),
  sourceUrl: z.string().url().optional(),
});

const fonts = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/fonts', generateId: keepYamlId }),
  schema: z
    .object({
      // 顯示名稱（中／英必填，其餘語系選填）
      // zh：繁體中文名；zh-Hans：簡體中文名（中文名與英文名不同時應提供，見 validate-data）；
      // ko：韓文原名（scripts 含 ko 時應提供）。顯示規則見 src/lib/fonts.ts 的 fontDisplayName()
      name: z.object({
        zh: z.string().min(1),
        en: z.string().min(1),
        'zh-Hans': z.string().min(1).optional(),
        ja: z.string().min(1).optional(),
        ko: z.string().min(1).optional(),
        es: z.string().min(1).optional(),
        'pt-BR': z.string().min(1).optional(),
      }),
      designer: z.string().optional(),
      // 分類
      category: z.enum(['sans', 'serif', 'handwriting', 'display', 'mono', 'rounded']),
      // 支援字集
      scripts: z
        .array(z.enum(['zh-Hant', 'zh-Hans', 'ja', 'ko', 'latin', 'number', 'symbol', 'emoji']))
        .min(1),
      // 設計字集以外、實測也有完整字符的 CJK 語言（只用來開放預覽樣本，規則見 README 的 i18n 段）
      sampleScripts: z.array(z.enum(['zh-Hant', 'zh-Hans', 'ja', 'ko'])).default([]),
      // 可用字重（CSS 數值 100–900）
      weights: z.array(z.number().int().min(100).max(900)).min(1),
      // 是否提供真正的義式斜體
      italic: z.boolean().default(false),
      // 是否為可變字體（Variable Font）
      variable: z.boolean().default(false),
      // 授權（現階段固定只收 A 級開源授權）
      license: z.object({
        id: z.string().min(1),
        tier: z.literal('A').default('A'),
        commercialOk: z.literal(true),
        url: z.string().url().optional(),
        verifiedAt: isoDateString.optional(),
        archiveUrl: z.string().url().optional(),
        upstreamHash: z.string().optional(),
      }),
      // 商用範圍快查表（階段 2 補齊）
      usage: usageSchema.optional(),
      // 字體來源
      source: z.object({
        // google：可用 CSS2 &text= 子集化；cdn：外部 CSS（必須為分塊/子集 CSS）
        type: z.enum(['google', 'cdn']),
        // 具體託管提供者，用於備援與維運追蹤
        provider: z
          .enum(['google', 'emfont', 'github', 'jsdelivr', 'naver', 'foundry', 'self'])
          .optional(),
        // 字體在 CSS 中的 font-family 名稱
        family: z.string().min(1),
        // type=cdn 時的完整 CSS 網址
        cssUrl: z.string().url().optional(),
        // 子集化策略（避免誤載入整包數 MB 字型檔）
        subsetStrategy: z.enum(['google-text', 'unicode-range-split', 'full']).optional(),
        // 對應的 npm / Fontsource 套件名稱
        npm: z.string().min(1).optional(),
      }),
      // 卡片預覽字（未填則用預設中英樣句）
      previewText: z.string().optional(),
      // 官方 / 下載連結
      downloadUrl: z.string().url().optional(),
      // 是否精選（排序用）
      featured: z.boolean().default(false),
      // 字集覆蓋資訊（由 fonttools 解析填入）
      coverage: z
        .object({
          glyphCount: z.number().int().positive().optional(),
          latinExt: z.boolean().optional(),
          zhCommon4808: z.number().min(0).max(100).optional(),
          jisLevel1: z.number().min(0).max(100).optional(),
          ksX1001: z.number().min(0).max(100).optional(),
        })
        .optional(),
      // 檔案大小估計（KB）
      fileSizeKb: z
        .object({
          woff2Subset: z.number().positive().optional(),
          full: z.number().positive().optional(),
        })
        .optional(),
      // 推薦搭配字體（對應其他字體 slug，串連 /mix）
      pairings: z.array(z.string().min(1)).default([]),
      // 適用場景（用於用途落地頁）
      useCases: z
        .array(
          z.enum([
            'ui',
            'body',
            'heading',
            'logo',
            'presentation',
            'subtitle',
            'packaging',
            'code',
            'print',
            'editorial',
            'poster',
          ]),
        )
        .default([]),
      // 多語系簡介與專屬商用 FAQ
      i18n: z
        .object({
          en: localeContentSchema.optional(),
          'zh-Hant': localeContentSchema.optional(),
          'zh-Hans': localeContentSchema.optional(),
          ja: localeContentSchema.optional(),
          ko: localeContentSchema.optional(),
          es: localeContentSchema.optional(),
          'pt-BR': localeContentSchema.optional(),
        })
        .optional(),
    })
    .superRefine((data, ctx) => {
      if (data.source.type === 'cdn' && !data.source.cssUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['source', 'cssUrl'],
          message: 'source.cssUrl is required when source.type is "cdn"',
        });
      }
    }),
});

/**
 * 授權資料集合，供 /license 頁與卡片標籤使用。
 */
const licenses = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/data/licenses', generateId: keepJsonId }),
  schema: z.object({
    name: z.string(),
    spdxId: z.string().optional(),
    // 使用權限速覽
    commercialOk: z.boolean(),
    modifyOk: z.boolean(),
    embedOk: z.boolean(),
    attributionRequired: z.boolean(),
    shareAlike: z.boolean(),
    // 一句話懶人包（站台所有語系必填，鍵值由 src/lib/i18n.ts 的 locales 產生）
    tldr: perLocale(z.string().min(1)),
    // 白話介紹與注意事項（站台所有語系必填）
    summary: perLocale(z.string().min(1)),
    notes: perLocale(z.array(z.string())).default(
      Object.fromEntries(locales.map((l) => [l, []])) as unknown as Record<Locale, string[]>,
    ),
    url: z.string().url(),
    order: z.number().default(99),
  }),
});

/**
 * 字型文章（站內部落格）。每篇 Markdown 於 src/data/articles/*.md。
 * 單一語系撰寫（lang 決定顯示於哪個語系的文章列表與網址前綴）。
 */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // 文章語系（en 置根、其餘帶網址前綴）
    lang: z.enum(locales),
    // 原始討論／資料來源（選用）
    source: z.object({ label: z.string(), url: z.string().url() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { fonts, licenses, articles };
