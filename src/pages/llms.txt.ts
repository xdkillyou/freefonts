import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '@/lib/site';
import { locales, localeName, localizedPath } from '@/lib/i18n';

/**
 * 動態產生 /llms.txt，供 AI 搜尋引擎與助理理解本站定位、授權準則與字體索引。
 */
export const GET: APIRoute = async () => {
  const fonts = await getCollection('fonts');
  const licenses = await getCollection('licenses');
  const licenseMap = new Map(licenses.map((l) => [l.id, l.data.spdxId ?? l.data.name]));

  const sorted = [...fonts].sort((a, b) => a.data.name.en.localeCompare(b.data.name.en));
  const base = site.url;

  const lines: string[] = [
    `# ${site.name}`,
    '',
    '> 100% open-source, free-for-commercial CJK (Chinese, Japanese, Korean) & Latin font library. The interface is available in English, Traditional Chinese, Simplified Chinese, Japanese and Korean. Every listed typeface uses an open-source Tier A license (SIL OFL 1.1, Apache 2.0, MIT, CC0) and includes live card previews, real demo website specimens, a mixed-script Font Stack Playground, and clear commercial-use license explanations.',
    '',
    '## Key Pages',
    `- [Full Structured Font & License Reference (llms-full.txt)](${base}/llms-full.txt)`,
    ...locales.map(
      (l) => `- [Font Library (${localeName[l]})](${new URL(localizedPath('/', l), base).href})`,
    ),
    `- [Font Stack Playground](${base}/mix/)`,
    `- [Font Licenses Explained](${base}/license/)`,
    `- [How to Use](${base}/guide/)`,
    `- [About](${base}/about/)`,
    `- [Privacy Policy](${base}/privacy/)`,
    `- [Contact & Report](${base}/contact/)`,
    '',
    '## Inclusion Policy',
    '- Tier A open-source licenses only: SIL OFL 1.1, Apache License 2.0, MIT, CC0.',
    '- No proprietary vendor "free commercial" fonts and no personal-use-only fonts.',
    '- Every font links directly to its official upstream source for download and license verification.',
    '',
    `## Font Catalog (${sorted.length} fonts)`,
    ...sorted.map((f) => {
      const lic = licenseMap.get(f.data.license.id) ?? f.data.license.id;
      const scripts = f.data.scripts.join(', ');
      return `- [${f.data.name.en}](${base}/font/${f.id}/): ${f.data.category} · ${lic} · scripts: ${scripts}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
