/**
 * Offline inventory check for font "Get font" destinations.
 * Reads shipped YAML under src/data/fonts/ and the UI wiring in FontDemoPage.astro.
 * Run: node scripts/check-download-urls.mjs
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fontsDir = join(root, 'src/data/fonts');
const demoPage = join(root, 'src/components/pages/FontDemoPage.astro');

/** CDN-hosted fonts: Get font should open official source (not emfont middle page). */
const officialSources = {
  chenyuluoyan: 'https://github.com/Chenyu-otf/chenyuluoyan_thin',
  'cubic-11': 'https://github.com/ACh-K/Cubic-11',
  'genryu-min-tw': 'https://github.com/ButTaiwan/genryu-font',
  'gensen-rounded-tw': 'https://github.com/ButTaiwan/gensen-font',
  'genwan-min-tw': 'https://github.com/ButTaiwan/genwan-font',
  'genyo-gothic-tw': 'https://github.com/ButTaiwan/genyog-font',
  'genyo-min-tw': 'https://github.com/ButTaiwan/genyo-font',
  'genseki-gothic-tw': 'https://github.com/ButTaiwan/genseki-font',
  iansui: 'https://github.com/ButTaiwan/iansui',
  'smiley-sans': 'https://github.com/atelier-anchor/smiley-sans',
  'mantou-sans': 'https://github.com/mant0u0/MantouSans',
  'xiaolai-mono': 'https://github.com/lxgw/kose-font',
  'taipei-sans-tc': 'https://sites.google.com/view/jtfoundry/',
  'lxgw-wenkai-gb': 'https://github.com/lxgw/LxgwWenkaiGB',
  'glow-sans-sc': 'https://github.com/welai/glow-sans',
  'ibm-plex-sans-sc': 'https://github.com/IBM/plex',
  'zhuque-fangsong': 'https://github.com/TrionesType/zhuque',
  'chill-round-gothic': 'https://github.com/Warren2060/ChillRoundGothic',
};

const files = (await readdir(fontsDir)).filter((f) => f.endsWith('.yaml')).sort();
const rows = [];

for (const file of files) {
  const data = yaml.load(await readFile(join(fontsDir, file), 'utf8'));
  const id = file.replace(/\.yaml$/, '');
  const downloadUrl = data.downloadUrl ?? '';
  let host = '';
  try {
    host = downloadUrl ? new URL(downloadUrl).host : '';
  } catch {
    host = '(invalid)';
  }
  rows.push({
    id,
    sourceType: data.source?.type,
    downloadUrl,
    host,
  });
}

const google = rows.filter((r) => r.host === 'fonts.google.com');
const emtech = rows.filter((r) => r.host === 'font.emtech.cc');
const github = rows.filter((r) => r.host === 'github.com');
const other = rows.filter(
  (r) =>
    r.downloadUrl &&
    r.host !== 'fonts.google.com' &&
    r.host !== 'font.emtech.cc' &&
    r.host !== 'github.com' &&
    r.host !== 'sites.google.com',
);
const missing = rows.filter((r) => !r.downloadUrl);

const demoSrc = await readFile(demoPage, 'utf8');
const uiWired =
  demoSrc.includes('d.downloadUrl') &&
  demoSrc.includes('t.demo.getFont') &&
  /href=\{d\.downloadUrl\}/.test(demoSrc);

const errors = [];
if (rows.length < 109) errors.push(`expected at least 109 fonts, got ${rows.length}`);
if (missing.length) errors.push(`fonts missing downloadUrl: ${missing.map((r) => r.id).join(',')}`);
if (google.length < 91) errors.push(`expected at least 91 Google hosts, got ${google.length}`);
if (emtech.length !== 0) {
  errors.push(
    `expected 0 emtech downloadUrl (user wants no middle hop), got ${emtech.length}: ${emtech
      .map((r) => r.id)
      .join(',')}`,
  );
}
if (!uiWired) errors.push('FontDemoPage.astro does not wire d.downloadUrl → Get font button');

for (const [id, want] of Object.entries(officialSources)) {
  const row = rows.find((r) => r.id === id);
  if (!row) {
    errors.push(`${id}: missing font file`);
    continue;
  }
  if (row.downloadUrl !== want) {
    errors.push(`${id}: expected downloadUrl ${want}, got ${row.downloadUrl}`);
  }
  if (row.sourceType !== 'cdn') {
    errors.push(`${id}: expected source.type cdn, got ${row.sourceType}`);
  }
}

console.log('fonts:', rows.length);
console.log('google:', google.length);
console.log('github:', github.length);
console.log('sites.google.com:', rows.filter((r) => r.host === 'sites.google.com').length);
console.log('emtech downloadUrl:', emtech.length);
console.log('other:', other.length);
console.log('missing:', missing.length);
console.log('uiWired:', uiWired);
console.log('--- official sources ---');
for (const id of Object.keys(officialSources).sort()) {
  const row = rows.find((r) => r.id === id);
  console.log(`${id}\t${row?.downloadUrl}`);
}

if (errors.length) {
  console.error('FAIL');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}
console.log('OK');
