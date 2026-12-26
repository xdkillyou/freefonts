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

const CJK_SCRIPTS = ['zh-Hant', 'zh-Hans', 'ja', 'ko'];

/** 字體第一個 CJK 字集（與 src/lib/fonts.ts 的 primaryCjkScript 相同規則） */
function primaryCjk(d) {
  return (d.scripts ?? []).find((s) => CJK_SCRIPTS.includes(s));
}

/**
 * 標題英文名後面附的「母語名稱」與其字集（與 src/lib/fonts.ts 的 nativeFontName 相同規則）：
 * 韓文字體 → name.ko（韓文）；只支援簡中的字體 → name['zh-Hans']（簡體）；其餘 → name.zh（繁體）。
 */
function nativeName(d) {
  const n = d.name;
  const scripts = d.scripts ?? [];
  if (scripts.includes('ko') && n.ko) return { text: n.ko, script: 'ko' };
  if (scripts.includes('zh-Hans') && !scripts.includes('zh-Hant') && n['zh-Hans']) {
    return { text: n['zh-Hans'], script: 'zh-Hans' };
  }
  return { text: n.zh, script: 'zh-Hant' };
}

/*
 * 系統字體堆疊（macOS 產圖）。韓文需 Apple SD Gothic Neo／AppleMyungjo 才有諺文字形，
 * 簡中用 PingFang SC／Songti SC 才是大陸字形；繁中與日文維持原本的堆疊，既有圖不變。
 */
const LATIN_TAIL = "system-ui,-apple-system,'Segoe UI'";
const TEXT_STACK = {
  'zh-Hant': `'PingFang TC','Hiragino Sans','Noto Sans TC',${LATIN_TAIL},sans-serif`,
  'zh-Hans': `'PingFang SC','Hiragino Sans GB','Noto Sans SC',${LATIN_TAIL},sans-serif`,
  ko: `'Apple SD Gothic Neo','Noto Sans KR','PingFang TC',${LATIN_TAIL},sans-serif`,
};

function previewFontStack(category, script) {
  if (category === 'serif') {
    if (script === 'ko') return "'AppleMyungjo','Apple SD Gothic Neo','Noto Serif KR',Georgia,serif";
    if (script === 'zh-Hans') return "'Songti SC','Noto Serif SC','Songti TC',Georgia,serif";
    return "'Songti TC','Hiragino Mincho ProN','Noto Serif TC',Georgia,serif";
  }
  if (category === 'mono') {
    if (script === 'ko') return "'SF Mono',Menlo,'Apple SD Gothic Neo',monospace";
    if (script === 'zh-Hans') return "'SF Mono',Menlo,'PingFang SC',monospace";
    return "'SF Mono',Menlo,'PingFang TC',monospace";
  }
  if (script === 'ko' || script === 'zh-Hans') return TEXT_STACK[script];
  return "'PingFang TC','Hiragino Sans','Noto Sans TC',system-ui,-apple-system,'Segoe UI',sans-serif";
}

function buildFontOgSvg(slug, d) {
  const titleEn = d.name.en;
  const native = nativeName(d);
  const titleNative = native.text && native.text !== titleEn ? native.text : '';
  const displayTitle = titleNative ? `${titleEn} · ${titleNative}` : titleEn;
  // 標題與設計師列的字體堆疊跟著母語名稱的字集走（韓文名要有諺文字形、簡體名用大陸字形）
  const textStack = TEXT_STACK[native.script] ?? TEXT_STACK['zh-Hant'];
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
  <text x="72" y="210" font-family="${textStack}" font-size="${titleSize}" font-weight="800" fill="#1a1a1a" letter-spacing="-1">${escXml(displayTitle)}</text>
  <text x="72" y="264" font-family="${textStack}" font-size="24" fill="#5c574f">${escXml(metaLine)}</text>

  <!-- Specimen preview card -->
  <rect x="72" y="302" width="1056" height="214" rx="22" fill="#ffffff" stroke="#e4ddd0" stroke-width="2"/>
  <text x="600" y="424" text-anchor="middle" font-family="${previewFontStack(d.category, primaryCjk(d))}" font-size="${previewSize}" font-weight="600" fill="#1a1a1a">${escXml(rawPreview)}</text>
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
