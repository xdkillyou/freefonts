import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 字體資料集合。
 * 每個字體一個 JSON 檔於 src/data/fonts/*.json。
 * 硬性條件：license.commercialOk 必須為 true，且 license.id 對應 licenses 集合。
 */
// 保留原始檔名（含小數點）為 id，避免預設 slug 化把 apache-2.0 變成 apache-20
const keepId = ({ entry }: { entry: string }) => entry.replace(/\.json$/, '');

const fonts = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/data/fonts', generateId: keepId }),
  schema: z.object({
    // 顯示名稱（中／英）
    name: z.object({
      zh: z.string(),
      en: z.string(),
    }),
    designer: z.string().optional(),
    // 分類
    category: z.enum(['sans', 'serif', 'handwriting', 'display', 'mono', 'rounded']),
    // 支援字集
    scripts: z.array(
      z.enum(['zh-Hant', 'zh-Hans', 'ja', 'ko', 'latin', 'number', 'symbol', 'emoji']),
    ),
    // 可用字重
    weights: z.array(z.number()).min(1),
    // 是否提供真正的義式斜體
    italic: z.boolean().default(false),
    // 授權（id 對應 licenses 集合的檔名，commercialOk 必須為 true）
    license: z.object({
      id: z.string(),
      commercialOk: z.literal(true),
    }),
    // 字體來源
    source: z.object({
      // google：可用 CSS2 &text= 子集化；cdn：外部完整 CSS
      type: z.enum(['google', 'cdn']),
      // 字體在 CSS 中的 font-family 名稱
      family: z.string(),
      // type=cdn 時的完整 CSS 網址
      cssUrl: z.string().url().optional(),
    }),
    // 卡片預覽字（未填則用預設中英樣句）
    previewText: z.string().optional(),
    // 官方 / 下載連結
    downloadUrl: z.string().url().optional(),
    // 是否精選（排序用）
    featured: z.boolean().default(false),
  }),
});

/**
 * 授權資料集合，供 /license 頁與卡片標籤使用。
 */
const licenses = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/data/licenses', generateId: keepId }),
  schema: z.object({
    name: z.string(),
    spdxId: z.string().optional(),
    // 使用權限速覽
    commercialOk: z.boolean(),
    modifyOk: z.boolean(),
    embedOk: z.boolean(),
    attributionRequired: z.boolean(),
    shareAlike: z.boolean(),
    // 一句話懶人包（三語系）
    tldr: z.object({ 'zh-Hant': z.string(), en: z.string(), ja: z.string() }),
    // 白話介紹與注意事項（三語系）
    summary: z.object({ 'zh-Hant': z.string(), en: z.string(), ja: z.string() }),
    notes: z
      .object({
        'zh-Hant': z.array(z.string()),
        en: z.array(z.string()),
        ja: z.array(z.string()),
      })
      .default({ 'zh-Hant': [], en: [], ja: [] }),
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
    lang: z.enum(['en', 'zh-Hant', 'ja']),
    // 原始討論／資料來源（選用）
    source: z.object({ label: z.string(), url: z.string().url() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { fonts, licenses, articles };
