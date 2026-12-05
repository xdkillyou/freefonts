/**
 * 為每款字體產生專屬 1200×630 OG 分享圖：public/og/fonts/<slug>.png
 * 用法：node scripts/generate-font-og.mjs
 */
import sharp from 'sharp';
import yaml from 'js-yaml';
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fontsDir = join(root, 'src/data/fonts');
const outDir = join(root, 'public/og/fonts');

await mkdir(outDir, { recursive: true });

const CATEGORY_LABEL = {
  sans: 'Sans-serif',
  serif: 'Serif',
  mono: 'Monospace',
  handwriting: 'Script / Handwriting',
  display: 'Display',
  rounded: 'Rounded',
};

const SCRIPT_LABEL = {
  latin: 'Latin',
  'zh-Hant': 'Trad. CN',
  'zh-Hans': 'Simp. CN',
  ja: 'Japanese',
  ko: 'Korean',
  number: 'Numerals',
  symbol: 'Symbols',
  emoji: 'Emoji',
};

const LICENSE_LABEL = {
  ofl: 'SIL OFL 1.1',
  'apache-2.0': 'Apache 2.0',
  mit: 'MIT',
  cc0: 'CC0',
};

function escXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function previewFontStack(category) {
  if (category === 'serif') {
    return "'Songti TC','Hiragino Mincho ProN','Noto Serif TC',Georgia,serif";
  }
  if (category === 'mono') {
    return "'SF Mono',Menlo,'PingFang TC',monospace";
  }
  return "'PingFang TC','Hiragino Sans','Noto Sans TC',system-ui,-apple-system,'Segoe UI',sans-serif";
}

function buildFontOgSvg(slug, d) {
  const titleEn = d.name.en;
  const titleZh = d.name.zh && d.name.zh !== d.name.en ? d.name.zh : '';
  const displayTitle = titleZh ? `${titleEn} · ${titleZh}` : titleEn;
  const titleSize =
    displayTitle.length > 30 ? 48 : displayTitle.length > 22 ? 58 : displayTitle.length > 16 ? 66 : 74;

  const licText = LICENSE_LABEL[d.license.id] ?? d.license.id.toUpperCase();
  const catText = CATEGORY_LABEL[d.category] ?? d.category;
  const weightsText = `${d.weights.length} ${d.weights.length === 1 ? 'weight' : 'weights'}${d.variable ? ' · Variable' : ''}`;
  const metaLine = [d.designer, catText, weightsText].filter(Boolean).join('  ·  ');

  const rawPreview = (d.previewText || 'The quick brown fox 0123').slice(0, 36);
  const previewSize = rawPreview.length > 26 ? 38 : rawPreview.length > 18 ? 44 : 52;

  const scripts = d.scripts
    .filter((s) => s !== 'number' && s !== 'symbol')
    .slice(0, 4)
    .map((s) => SCRIPT_LABEL[s] ?? s);
  if (scripts.length === 0) scripts.push('Latin');

  // Render script chips horizontally
  let chipX = 72;
  const chipsSvg = scripts
    .map((label) => {
      const w = Math.max(88, label.length * 13 + 34);
      const svg = `<g transform="translate(${chipX}, 548)">
        <rect x="0" y="0" width="${w}" height="38" rx="19" fill="#efeae0" stroke="#dfd7c8" stroke-width="1"/>
        <text x="${w / 2}" y="25" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="18" font-weight="600" fill="#4a463f">${escXml(label)}</text>
      </g>`;
      chipX += w + 12;
      return svg;
    })
    .join('');

  const licBadgeW = Math.max(270, (licText.length + 18) * 11.5);
  const licBadgeX = 1128 - licBadgeW;

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#faf8f4"/>
  <rect x="0" y="0" width="1200" height="12" fill="#c8811d"/>

  <!-- Brand header -->
  <g transform="translate(64, 42) scale(0.55)">
    <text x="64" y="78" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="72" font-weight="700" fill="#1a1a1a" letter-spacing="-2">Aa</text>
    <rect x="28" y="92" width="72" height="8" rx="4" fill="#e0a94a"/>
  </g>
  <text x="148" y="88" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="26" font-weight="700" fill="#1a1a1a">Free Fonts for Work</text>

  <!-- License pill -->
  <g transform="translate(${licBadgeX}, 56)">
    <rect x="0" y="0" width="${licBadgeW}" height="46" rx="23" fill="#c8811d"/>
    <text x="${licBadgeW / 2}" y="30" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="20" font-weight="700" fill="#ffffff">Free Commercial · ${escXml(licText)}</text>
  </g>

  <!-- Font title & metadata -->
  <text x="72" y="210" font-family="'PingFang TC','Hiragino Sans','Noto Sans TC',system-ui,-apple-system,'Segoe UI',sans-serif" font-size="${titleSize}" font-weight="800" fill="#1a1a1a" letter-spacing="-1">${escXml(displayTitle)}</text>
  <text x="72" y="264" font-family="'PingFang TC','Hiragino Sans','Noto Sans TC',system-ui,-apple-system,'Segoe UI',sans-serif" font-size="24" fill="#5c574f">${escXml(metaLine)}</text>

  <!-- Specimen preview card -->
  <rect x="72" y="302" width="1056" height="214" rx="22" fill="#ffffff" stroke="#e4ddd0" stroke-width="2"/>
  <text x="600" y="424" text-anchor="middle" font-family="${previewFontStack(d.category)}" font-size="${previewSize}" font-weight="600" fill="#1a1a1a">${escXml(rawPreview)}</text>
  <text x="108" y="344" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="16" font-weight="700" fill="#b47114" letter-spacing="1.2">SPECIMEN PREVIEW</text>
  <text x="1092" y="492" text-anchor="end" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="17" fill="#7a746a">freefontsforwork.com/font/${escXml(slug)}/</text>

  <!-- Bottom scripts & tagline -->
  ${chipsSvg}
  <text x="1128" y="574" text-anchor="end" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="20" fill="#6b655c">Commercial Quick-Check · Demo · Web Embed</text>
</svg>`;
}

const files = (await readdir(fontsDir)).filter((f) => f.endsWith('.yaml')).sort();
let count = 0;

for (const file of files) {
  const slug = file.replace(/\.yaml$/, '');
  const data = yaml.load(await readFile(join(fontsDir, file), 'utf8'));
  const svg = buildFontOgSvg(slug, data);
  await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9, palette: true, quality: 85 })
    .toFile(join(outDir, `${slug}.png`));
  count++;
}

console.log(`Generated ${count} per-font OG images in public/og/fonts/`);
