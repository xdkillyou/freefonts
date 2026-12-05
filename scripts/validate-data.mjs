/**
 * Offline validation for Free Fonts for Work data files:
 *  - src/data/fonts/*.yaml (schema, Tier A open-source policy, license refs, pairings, CSP hosts)
 *  - docs/glossary.yaml (all 6 locales populated for every term)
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
const REQUIRED_GLOSSARY_LOCALES = ['en', 'zh-Hant', 'ja', 'ko', 'es', 'pt-BR'];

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
  if (!VALID_CATEGORIES.has(d.category)) errors.push(`${file}: invalid category "${d.category}"`);

  if (!Array.isArray(d.scripts) || d.scripts.length === 0) {
    errors.push(`${file}: scripts must be a non-empty array`);
  } else {
    for (const s of d.scripts) {
      if (!VALID_SCRIPTS.has(s)) errors.push(`${file}: invalid script "${s}"`);
      stats.byScript[s] = (stats.byScript[s] || 0) + 1;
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
  const has3LocaleCopy = ['en', 'zh-Hant', 'ja'].every(
    (loc) =>
      typeof d.i18n?.[loc]?.summary === 'string' &&
      d.i18n[loc].summary.length > 20 &&
      Array.isArray(d.i18n?.[loc]?.faq) &&
      d.i18n[loc].faq.length >= 3,
  );
  if (has3LocaleCopy) stats.withI18nAll++;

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

// 5. Validate docs/glossary.yaml completeness across all 6 locales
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
  warnings.push(`i18n (en/zh-Hant/ja summary+faq): ${stats.withI18nAll}/${stats.total} fonts populated`);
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
