import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '@/lib/site';
import { demoCssUrl, fontNameVariants } from '@/lib/fonts';
import { locales, localeName, localizedPath } from '@/lib/i18n';

/**
 * 動態產生 /llms-full.txt：完整結構化的字體與商用授權全文索引，
 * 讓 AI 搜尋引擎與 AI 助理可直接查詢任意字體的商用條件、嵌入方式與推薦搭配。
 */
export const GET: APIRoute = async () => {
  const fonts = await getCollection('fonts');
  const licenses = await getCollection('licenses');
  const licenseMap = new Map(licenses.map((l) => [l.id, l.data]));

  const sorted = [...fonts].sort((a, b) => a.data.name.en.localeCompare(b.data.name.en));
  const base = site.url;

  const lines: string[] = [
    `# ${site.name} — Full Font & Commercial License Reference`,
    '',
    `Canonical site: ${base}/`,
    `Localized home pages: ${locales.map((l) => `${localeName[l]} ${new URL(localizedPath('/', l), base).href}`).join(' | ')}`,
    `Compact index: ${base}/llms.txt`,
    'Policy: 100% Tier A open-source, free-for-commercial fonts only (SIL OFL 1.1, Apache License 2.0, MIT, CC0). No proprietary vendor "free commercial" fonts and no personal-use-only fonts.',
    '',
    '## License Quick Reference',
    '- SIL OFL 1.1 (OFL-1.1): Print=yes, Web embed=yes, App embed=yes, Logo/branding=yes, Video=yes, Modify=yes (rename if redistributing derivatives with Reserved Font Name), Redistribute font files=yes with unmodified OFL.txt/LICENSE, Attribution on typeset output=not required.',
    '- Apache License 2.0 (Apache-2.0): Print=yes, Web embed=yes, App embed=yes, Logo/branding=yes, Video=yes, Modify=yes, Redistribute font files=yes with LICENSE/NOTICE, Attribution on typeset output=not required.',
    '',
    `## Complete Catalog (${sorted.length} Fonts)`,
    '',
  ];

  for (const f of sorted) {
    const d = f.data;
    const lic = licenseMap.get(d.license.id);
    const licName = lic?.spdxId ?? lic?.name ?? d.license.id;
    // 英文名後附上其他名稱變體（繁中、簡中、韓文等），方便以任一寫法查詢
    const otherNames = fontNameVariants(d).filter((n) => n !== d.name.en);
    const title = otherNames.length ? `${d.name.en} (${otherNames.join(' / ')})` : d.name.en;
    const u = d.usage;

    lines.push(`### ${title}`);
    lines.push(`- Page: ${base}/font/${f.id}/`);
    if (d.designer) lines.push(`- Designer: ${d.designer}`);
    lines.push(
      `- Category: ${d.category} | Scripts: ${d.scripts.join(', ')} | Weights: ${d.weights.join(', ')}${d.variable ? ' (Variable)' : ''}${d.italic ? ' | Italic: yes' : ''}`,
    );
    lines.push(
      `- License: ${licName} (Tier ${d.license.tier}, Free Commercial: yes)${d.license.verifiedAt ? ` | Verified: ${d.license.verifiedAt}` : ''}`,
    );
    if (d.license.url) lines.push(`- Official License URL: ${d.license.url}`);
    if (u) {
      lines.push(
        `- Commercial Quick-Check: print=${u.print}, web_embed=${u.webEmbed}, app_embed=${u.appEmbed}, logo=${u.logo}, video=${u.video}, modify=${u.modify}, redistribute=${u.redistribute}, attribution=${u.attribution}`,
      );
    }
    if (d.useCases?.length) lines.push(`- Best For: ${d.useCases.join(', ')}`);
    if (d.i18n?.en?.summary) lines.push(`- Summary: ${d.i18n.en.summary}`);
    if (d.pairings?.length) {
      lines.push(`- Recommended Pairings: ${d.pairings.join(', ')}`);
    }
    if (d.downloadUrl) lines.push(`- Official Download: ${d.downloadUrl}`);
    lines.push(`- Web Embed CSS: ${demoCssUrl(d)}`);
    if (d.source.npm) lines.push(`- npm: ${d.source.npm}`);
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
