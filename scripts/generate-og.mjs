// 產生社群分享圖 og.png 與 PWA/Apple 圖示。以 sharp 光柵化 SVG。
// 用法：node scripts/generate-og.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

// --- OG 分享圖 1200×630 ---
const ogSvg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#faf8f4"/>
  <rect x="0" y="0" width="1200" height="12" fill="#c8811d"/>
  <text x="80" y="150" font-family="Georgia, 'Noto Serif TC', serif" font-size="40" fill="#c8811d" font-weight="700">Aa 字</text>
  <text x="80" y="300" font-family="'PingFang TC','Noto Sans TC',system-ui,sans-serif" font-size="92" fill="#1a1a1a" font-weight="800">免費商用字體庫</text>
  <text x="80" y="390" font-family="system-ui,'Segoe UI',sans-serif" font-size="44" fill="#3d3d3d">Free-for-commercial CJK &amp; Latin fonts</text>
  <g transform="translate(80,470)">
    <rect x="0" y="0" width="300" height="60" rx="30" fill="#c8811d"/>
    <text x="150" y="40" text-anchor="middle" font-family="'PingFang TC','Noto Sans TC',system-ui,sans-serif" font-size="28" fill="#ffffff" font-weight="700">100% 免費商用授權</text>
  </g>
  <text x="80" y="588" font-family="system-ui,sans-serif" font-size="26" fill="#6b6b6b">即時預覽 · 示範網站 · 字體組合器 · 授權說明</text>
</svg>`;

await sharp(Buffer.from(ogSvg)).png().toFile(join(pub, 'og.png'));
console.log('wrote og.png (1200x630)');

// --- 圖示（品牌方塊 A）---
function iconSvg(size) {
  const r = Math.round(size * 0.22);
  const fs = Math.round(size * 0.62);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" rx="${r}" fill="#1a1a1a"/>
    <text x="50%" y="50%" dy="0.34em" text-anchor="middle" font-family="Georgia, serif" font-size="${fs}" font-weight="700" fill="#e0a94a">A</text>
  </svg>`;
}

for (const size of [192, 512]) {
  await sharp(Buffer.from(iconSvg(size))).png().toFile(join(pub, `icon-${size}.png`));
  console.log(`wrote icon-${size}.png`);
}
await sharp(Buffer.from(iconSvg(180))).png().toFile(join(pub, 'apple-touch-icon.png'));
console.log('wrote apple-touch-icon.png (180x180)');
