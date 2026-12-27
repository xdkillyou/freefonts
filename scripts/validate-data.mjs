/**
 * Offline validation for Free Fonts for Work data files:
 *  - src/data/fonts/*.yaml (schema, Tier A open-source policy, license refs, pairings, CSP hosts)
 *  - src/data/licenses/*.json (tldr / summary / notes present for every site locale)
 *  - docs/glossary.yaml (all 7 glossary locales populated for every term)
 *
 * Usage:
 *   node scripts/validate-data.mjs           # hard errors fail; Phase 2 enrichment stats reported
 *   node scripts/validate-data.mjs --strict  # also fail if Phase 2 enrichment fields are missing
 */
import { access, readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const strict = process.argv.includes('--strict');

const VALID_CATEGORIES = new Set(['sans', 'serif', 'handwriting', 'display', 'mono', 'rounded']);
const VALID_SCRIPTS = new Set(['zh-Hant', 'zh-Hans', 'ja', 'ko', 'latin', 'number', 'symbol', 'emoji']);
const VALID_PROVIDERS = new Set(['google', 'emfont', 'github', 'jsdelivr', 'naver', 'foundry', 'self']);
const VALID_SUBSETS = new Set(['google-text', 'unicode-range-split', 'full']);
const VALID_USE_CASES = new Set([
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
]);
// 站台介面語系：與 src/lib/i18n.ts 的 locales 保持一致（此腳本為純 Node，不直接 import TS）
const SITE_LOCALES = ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko'];
// 術語表涵蓋站台語系＋預留的 es / pt-BR
const REQUIRED_GLOSSARY_LOCALES = ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko', 'es', 'pt-BR'];

// 確認上面的 SITE_LOCALES 沒有和 src/lib/i18n.ts 脫節
{
  const i18nSrc = await readFile(join(dirname(fileURLToPath(import.meta.url)), '../src/lib/i18n.ts'), 'utf8');
  const m = i18nSrc.match(/export const locales = \[([^\]]*)\]/);
  const fromTs = m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
  if (fromTs.join(',') !== SITE_LOCALES.join(',')) {
    console.error(
      `[ERROR] scripts/validate-data.mjs SITE_LOCALES (${SITE_LOCALES.join(', ')}) differs from src/lib/i18n.ts locales (${fromTs.join(', ')})`,
    );
    process.exit(1);
  }
}

const errors = [];
const warnings = [];

// 1. Load valid license IDs
const licensesDir = join(root, 'src/data/licenses');
const licenseFiles = (await readdir(licensesDir)).filter((f) => f.endsWith('.json'));
const licenseIds = new Set(licenseFiles.map((f) => f.replace(/\.json$/, '')));

// 2. Parse CSP style-src from vercel.json to prevent shipping blocked font CDNs
const vercelConfig = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
const globalHeaders = vercelConfig.headers?.find((h) => h.source === '/(.*)')?.headers ?? [];
const cspValue = globalHeaders.find((h) => h.key === 'Content-Security-Policy')?.value ?? '';
const styleSrcMatch = cspValue.match(/style-src\s+([^;]+)/);
const allowedStyleOrigins = new Set(
  (styleSrcMatch?.[1] ?? '')
    .split(/\s+/)
    .filter((token) => token.startsWith('https://')),
);

// 3. Validate fonts directory
const fontsDir = join(root, 'src/data/fonts');
const allFontEntries = (await readdir(fontsDir)).sort();
const strayJson = allFontEntries.filter((f) => f.endsWith('.json'));
if (strayJson.length > 0) {
  errors.push(`Found legacy .json files in src/data/fonts/: ${strayJson.join(', ')}`);
}

const yamlFiles = allFontEntries.filter((f) => f.endsWith('.yaml'));
const slugs = new Set(yamlFiles.map((f) => f.replace(/\.yaml$/, '')));
const parsedFonts = [];

const stats = {
  total: yamlFiles.length,
  byProvider: {},
  byScript: {},
  byLicense: {},
  withUsage: 0,
  withVerifiedAt: 0,
  withLicenseUrl: 0,
  withPairings: 0,
  withUseCases: 0,
  withI18nAll: 0,
  withOgImage: 0,
};

for (const file of yamlFiles) {
  const slug = file.replace(/\.yaml$/, '');
  let d;
  try {
    d = yaml.load(await readFile(join(fontsDir, file), 'utf8'));
  } catch (err) {
    errors.push(`${file}: invalid YAML (${err.message})`);
    continue;
  }

  if (!d || typeof d !== 'object') {
    errors.push(`${file}: YAML root must be an object`);
    continue;
  }

  parsedFonts.push({ slug, file, d });

  // Required fields
  if (!d.name?.en || typeof d.name.en !== 'string') errors.push(`${file}: missing name.en`);
  if (!d.name?.zh || typeof d.name.zh !== 'string') errors.push(`${file}: missing name.zh`);
  // 簡中介面顯示 name['zh-Hans']：中文名與英文名不同時必須提供簡體寫法
  if (
    typeof d.name?.zh === 'string' &&
    typeof d.name?.en === 'string' &&
    d.name.zh !== d.name.en &&
    !(typeof d.name['zh-Hans'] === 'string' && d.name['zh-Hans'].length > 0)
  ) {
    errors.push(`${file}: missing name['zh-Hans'] (required when name.zh differs from name.en)`);
  }
  // 韓文字體在韓文介面與副標顯示韓文原名
  if (
    Array.isArray(d.scripts) &&
    d.scripts.includes('ko') &&
    !(typeof d.name?.ko === 'string' && d.name.ko.length > 0)
  ) {
    errors.push(`${file}: missing name.ko (required for fonts whose scripts include "ko")`);
  }
  if (!VALID_CATEGORIES.has(d.category)) errors.push(`${file}: invalid category "${d.category}"`);

  if (!Array.isArray(d.scripts) || d.scripts.length === 0) {
    errors.push(`${file}: scripts must be a non-empty array`);
  } else {
    for (const s of d.scripts) {
      if (!VALID_SCRIPTS.has(s)) errors.push(`${file}: invalid script "${s}"`);
      stats.byScript[s] = (stats.byScript[s] || 0) + 1;
    }
  }

  // sampleScripts：設計字集以外可示範的 CJK 語言，不可與 scripts 重複
  for (const s of d.sampleScripts ?? []) {
    if (!['zh-Hant', 'zh-Hans', 'ja', 'ko'].includes(s)) {
      errors.push(`${file}: invalid sampleScripts "${s}"`);
    } else if (d.scripts?.includes(s)) {
      errors.push(`${file}: sampleScripts "${s}" is already in scripts`);
    }
  }

  if (!Array.isArray(d.weights) || d.weights.length === 0) {
    errors.push(`${file}: weights must be a non-empty array`);
  } else {
    for (const w of d.weights) {
      if (!Number.isInteger(w) || w < 100 || w > 900) {
        errors.push(`${file}: invalid weight "${w}"`);
      }
    }
  }

  // Tier A open-source policy enforcement
  if (d.license?.tier !== 'A') errors.push(`${file}: license.tier must be "A"`);
  if (d.license?.commercialOk !== true) errors.push(`${file}: license.commercialOk must be true`);
  if (!licenseIds.has(d.license?.id)) {
    errors.push(`${file}: license.id "${d.license?.id}" not found in src/data/licenses/`);
  } else {
    stats.byLicense[d.license.id] = (stats.byLicense[d.license.id] || 0) + 1;
  }

  // Source & CSP check
  if (!d.source || (d.source.type !== 'google' && d.source.type !== 'cdn')) {
    errors.push(`${file}: source.type must be "google" or "cdn"`);
  } else {
    if (!d.source.family) errors.push(`${file}: missing source.family`);
    if (d.source.provider && !VALID_PROVIDERS.has(d.source.provider)) {
      errors.push(`${file}: invalid source.provider "${d.source.provider}"`);
    }
    if (d.source.subsetStrategy && !VALID_SUBSETS.has(d.source.subsetStrategy)) {
      errors.push(`${file}: invalid source.subsetStrategy "${d.source.subsetStrategy}"`);
    }
    const providerKey = d.source.provider || d.source.type;
    stats.byProvider[providerKey] = (stats.byProvider[providerKey] || 0) + 1;

    if (d.source.type === 'cdn') {
      if (!d.source.cssUrl) {
        errors.push(`${file}: source.cssUrl is required for cdn fonts`);
      } else {
        try {
          const origin = new URL(d.source.cssUrl).origin;
          if (!allowedStyleOrigins.has(origin)) {
            errors.push(`${file}: CDN origin ${origin} is missing from vercel.json CSP style-src`);
          }
        } catch {
          errors.push(`${file}: invalid source.cssUrl "${d.source.cssUrl}"`);
        }
      }
    }
  }

  if (d.downloadUrl) {
    try {
      new URL(d.downloadUrl);
    } catch {
      errors.push(`${file}: invalid downloadUrl "${d.downloadUrl}"`);
    }
  }

  if (Array.isArray(d.useCases)) {
    for (const uc of d.useCases) {
      if (!VALID_USE_CASES.has(uc)) errors.push(`${file}: invalid useCase "${uc}"`);
    }
  }

  // Phase 2 enrichment tracking
  if (d.usage) stats.withUsage++;
  if (d.license?.verifiedAt) stats.withVerifiedAt++;
  if (d.license?.url) stats.withLicenseUrl++;
  if (Array.isArray(d.pairings) && d.pairings.length > 0) stats.withPairings++;
  if (Array.isArray(d.useCases) && d.useCases.length > 0) stats.withUseCases++;
  const hasAllLocaleCopy = SITE_LOCALES.every(
    (loc) =>
      typeof d.i18n?.[loc]?.summary === 'string' &&
      d.i18n[loc].summary.length > 20 &&
      Array.isArray(d.i18n?.[loc]?.faq) &&
      d.i18n[loc].faq.length >= 3,
  );
  if (hasAllLocaleCopy) stats.withI18nAll++;

  // Per-font OG image presence check
  try {
    await access(join(root, 'public/og/fonts', `${slug}.png`));
    stats.withOgImage++;
  } catch {
    warnings.push(`${slug}: missing public/og/fonts/${slug}.png (run npm run gen:font-og)`);
  }
}

// 4. Cross-font pairing referential integrity
for (const { slug, file, d } of parsedFonts) {
  if (!Array.isArray(d.pairings)) continue;
  for (const target of d.pairings) {
    if (target === slug) errors.push(`${file}: pairings must not reference self ("${slug}")`);
    else if (!slugs.has(target)) errors.push(`${file}: pairing slug "${target}" does not exist`);
  }
}

// 5. License JSON: tldr / summary / notes for every site locale
for (const file of licenseFiles) {
  let lic;
  try {
    lic = JSON.parse(await readFile(join(licensesDir, file), 'utf8'));
  } catch (err) {
    errors.push(`src/data/licenses/${file}: invalid JSON (${err.message})`);
    continue;
  }
  for (const loc of SITE_LOCALES) {
    if (typeof lic.tldr?.[loc] !== 'string' || lic.tldr[loc].length === 0) {
      errors.push(`src/data/licenses/${file}: tldr missing locale "${loc}"`);
    }
    if (typeof lic.summary?.[loc] !== 'string' || lic.summary[loc].length === 0) {
      errors.push(`src/data/licenses/${file}: summary missing locale "${loc}"`);
    }
    if (lic.notes && !Array.isArray(lic.notes[loc])) {
      errors.push(`src/data/licenses/${file}: notes missing locale "${loc}"`);
    }
  }
  if (lic.notes) {
    const lengths = new Set(SITE_LOCALES.map((loc) => lic.notes[loc]?.length));
    if (lengths.size > 1) {
      errors.push(`src/data/licenses/${file}: notes have different item counts across locales`);
    }
  }
}

// 6. Validate docs/glossary.yaml completeness across all glossary locales
const glossaryPath = join(root, 'docs/glossary.yaml');
try {
  const glossary = yaml.load(await readFile(glossaryPath, 'utf8'));
  const sections = ['brand', 'seo_keywords', 'categories', 'scripts', 'typography', 'licensing', 'features'];
  for (const section of sections) {
    const entries = glossary?.[section];
    if (!entries || typeof entries !== 'object') {
      errors.push(`docs/glossary.yaml: missing section "${section}"`);
      continue;
    }
    for (const [term, translations] of Object.entries(entries)) {
      for (const loc of REQUIRED_GLOSSARY_LOCALES) {
        if (!translations?.[loc] || typeof translations[loc] !== 'string') {
          errors.push(`docs/glossary.yaml: ${section}.${term} missing locale "${loc}"`);
        }
      }
    }
  }
  const declared = Array.isArray(glossary?.locales) ? glossary.locales : [];
  for (const loc of REQUIRED_GLOSSARY_LOCALES) {
    if (!declared.includes(loc)) {
      errors.push(`docs/glossary.yaml: top-level locales list missing "${loc}"`);
    }
  }
  for (const loc of REQUIRED_GLOSSARY_LOCALES) {
    if (!glossary?.demo_pangrams?.[loc]) {
      errors.push(`docs/glossary.yaml: demo_pangrams missing locale "${loc}"`);
    }
  }
} catch (err) {
  errors.push(`docs/glossary.yaml: failed to parse (${err.message})`);
}

// Phase 2 completeness warnings
if (stats.withUsage < stats.total) {
  warnings.push(`usage quick-check: ${stats.withUsage}/${stats.total} fonts populated`);
}
if (stats.withVerifiedAt < stats.total) {
  warnings.push(`license.verifiedAt: ${stats.withVerifiedAt}/${stats.total} fonts populated`);
}
if (stats.withLicenseUrl < stats.total) {
  warnings.push(`license.url: ${stats.withLicenseUrl}/${stats.total} fonts populated`);
}
if (stats.withPairings < stats.total) {
  warnings.push(`pairings: ${stats.withPairings}/${stats.total} fonts populated`);
}
if (stats.withUseCases < stats.total) {
  warnings.push(`useCases: ${stats.withUseCases}/${stats.total} fonts populated`);
}
if (stats.withI18nAll < stats.total) {
  warnings.push(
    `i18n (${SITE_LOCALES.join('/')} summary+faq): ${stats.withI18nAll}/${stats.total} fonts populated`,
  );
}
if (stats.withOgImage < stats.total) {
  warnings.push(`per-font OG images: ${stats.withOgImage}/${stats.total} generated`);
}

console.log('=== Free Fonts for Work Data Validation ===');
console.log('Fonts:', stats.total);
console.log('Providers:', JSON.stringify(stats.byProvider));
console.log('Licenses:', JSON.stringify(stats.byLicense));
console.log('Scripts:', JSON.stringify(stats.byScript));
if (warnings.length) {
  console.log('Phase 2 enrichment status:');
  for (const w of warnings) console.log(' -', w);
}

if (errors.length > 0 || (strict && warnings.length > 0)) {
  console.error('\nFAIL:');
  for (const e of errors) console.error(' [ERROR]', e);
  if (strict) {
    for (const w of warnings) console.error(' [STRICT]', w);
  }
  process.exit(1);
}

console.log('\nOK');
