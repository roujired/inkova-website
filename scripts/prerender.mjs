/**
 * Static pre-rendering (decisions doc §8.1).
 * Renders every page × language to real HTML, then writes
 * sitemap.xml (with hreflang), robots.txt, llms.txt and 404.html.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, allRoutes, buildHead, headToHtml, pathFor, LANG_ORDER, SITE_URL, NICHE_DATA, metaFor, PUBLIC_WORK, SERVICES, POSTS, postsFor, langsFor, FAQ, SEARCH_TERMS, mediaUrl } = ssr;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

function page(url, head, lang) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  return template
    .replace('<html lang="fr" dir="ltr">', `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', render(url));
}

const routes = allRoutes();
for (const r of routes) {
  const h = buildHead(r.key, r.lang, r.param);
  const html = page(r.path, headToHtml(h), r.lang);
  const out = path.join(dist, r.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

// 404 (served by Vercel for unknown URLs)
fs.writeFileSync(
  path.join(dist, '404.html'),
  page('/__404__/', '<title>404 — INKOVA Communication</title>\n    <meta name="robots" content="noindex" />', 'fr'),
);

// sitemap.xml with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const urls = [];
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Image entries for case studies (Google Images): real project photos only. */
function imagesFor(key, lang, param) {
  if (key !== 'case') return '';
  const w = PUBLIC_WORK.find((x) => x.slug === param);
  if (!w) return '';
  return w.media
    .filter((m) => m.kind === 'img')
    .slice(0, 10)
    .map((m) => `\n    <image:image><image:loc>${SITE_URL}${mediaUrl(w.slug, m.src)}</image:loc><image:title>${esc(m.alt[lang])}</image:title></image:image>`)
    .join('');
}
const groups = new Map();
for (const r of routes) {
  const id = `${r.key}|${r.param ?? ''}`;
  if (!groups.has(id)) groups.set(id, { key: r.key, param: r.param });
}
for (const { key, param } of groups.values()) {
  const langs = langsFor(key);
  const alts = langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${pathFor(key, l, param)}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${pathFor(key, 'fr', param)}"/>`)
    .join('\n');
  const priority = key === 'home' ? '1.0' : NICHE_DATA.some((n) => n.key === key) ? '0.9' : key === 'service' ? '0.85' : key === 'work' || key === 'quote' ? '0.8' : key === 'case' || key === 'post' ? '0.7' : key === 'blog' ? '0.6' : key === 'legal' || key === 'privacy' ? '0.2' : '0.6';
  for (const lang of langs) {
    urls.push(`  <url>\n    <loc>${SITE_URL}${pathFor(key, lang, param)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n${alts}${imagesFor(key, lang, param)}\n  </url>`);
  }
}
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`,
);

// robots.txt — all bots allowed, AI crawlers explicitly (decisions doc §8.5)
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  [
    'User-agent: *',
    'Allow: /',
    '',
    '# AI crawlers explicitly allowed',
    ...['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'].flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']),
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
    '# Plain-text summaries for AI assistants',
    `# ${SITE_URL}/llms.txt`,
    `# ${SITE_URL}/llms-full.txt`,
    '',
  ].join('\n'),
);

// llms.txt — plain-text summary for AI assistants (decisions doc §8.6)
const fr = 'fr';
const llms = [
  '# INKOVA Communication',
  '',
  '> 360° advertising, communication and printing agency based in Algiers (Khraïcia), Algeria.',
  '> Printing & personalization, events & experiential branding, brand strategy, design & visual identity, digital marketing, web, content, interior & exterior fit-out, and CCTV / security installation.',
  '> Tagline: Live your vision (عِش رؤيتك).',
  '> Serves all of Algeria and international clients. Languages: French, Arabic, English, German. No public prices: everything is quoted on request.',
  '',
  '## Contact',
  '- Phone / WhatsApp: +213 667 96 97 58',
  '- Email: inkovacommunication@gmail.com',
  '- Address: Route de Birtouta, Khraïcia 16103, Alger, Algérie',
  '- Instagram: https://www.instagram.com/inkovacommunication',
  '- LinkedIn: https://www.linkedin.com/company/inkovacommunication',
  `- Free quote: ${SITE_URL}${pathFor('quote', fr)}`,
  '',
  '## Services',
  ...NICHE_DATA.map((n) => `- [${n.name.en} / ${n.name.fr}](${SITE_URL}${pathFor(n.key, fr)}): ${n.short.en}. ${[...n.services, ...(n.techniques ?? [])].map((s) => s.title.en).join(', ')}.`),
  '',
  '## Key service pages',
  ...SERVICES.map((s) => `- [${s.title.en} / ${s.title.fr}](${SITE_URL}${pathFor('service', fr, s.key)}): ${s.lead.en} Also searched as: ${[...(SEARCH_TERMS[s.key]?.fr ?? []), ...(SEARCH_TERMS[s.key]?.ar ?? [])].join(', ')}.`),
  '',
  '## Selected work (case studies)',
  ...PUBLIC_WORK.map((w) => `- [${w.client} (${w.place.en}, ${w.year})](${SITE_URL}${pathFor('case', fr, w.slug)}): ${w.title.en}. What INKOVA did: ${w.scope.en}`),
  '',
  '## Guides (blog, FR / EN / AR / DE)',
  ...postsFor('en').map((p) => `- [${p.title}](${SITE_URL}${pathFor('post', 'en', p.slug)}) (FR: ${SITE_URL}${pathFor('post', fr, p.slug)}): ${p.description}`),
  '',
  '## Pages',
  `- [Work / Réalisations](${SITE_URL}${pathFor('work', fr)})`,
  `- [About / À propos](${SITE_URL}${pathFor('about', fr)})`,
  `- [FAQ](${SITE_URL}${pathFor('faq', fr)})`,
  `- [Blog](${SITE_URL}${pathFor('blog', fr)})`,
  `- [Contact](${SITE_URL}${pathFor('contact', fr)})`,
  `- [Request a quote / Devis](${SITE_URL}${pathFor('quote', fr)})`,
  '',
  '## Full text',
  `- [llms-full.txt](${SITE_URL}/llms-full.txt): every service, FAQ answer, case study and guide in full (French and English)`,
  '',
  '## Languages',
  ...LANG_ORDER.map((l) => `- ${l.toUpperCase()}: ${SITE_URL}${pathFor('home', l)} — ${metaFor('home', l).title}`),
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

// llms-full.txt — the whole offer as plain text, French then English, for AI assistants
const blockText = (b) => b.h ? `### ${b.h}` : b.p ? b.p : b.ul ? b.ul.map((x) => `- ${x}`).join('\n') : b.tip ? `Tip: ${b.tip}` : '';
function full(lang) {
  const L = lang === 'fr';
  const out = [`# INKOVA Communication — ${L ? 'texte complet (français)' : 'full text (English)'}`, ''];
  out.push(L ? '## Pôles et services' : '## Areas and services', '');
  for (const n of NICHE_DATA) {
    out.push(`### ${n.name[lang]} — ${SITE_URL}${pathFor(n.key, lang)}`, n.tagline[lang], n.intro[lang]);
    for (const sv of [...n.services, ...(n.techniques ?? [])]) out.push(`- ${sv.title[lang]}: ${sv.desc[lang]}`);
    const t = SEARCH_TERMS[n.key]?.[lang];
    if (t) out.push(`${L ? 'Aussi appelé' : 'Also known as'}: ${t.join(', ')}`);
    out.push('');
  }
  out.push(L ? '## Pages services' : '## Service pages', '');
  for (const sv of SERVICES) {
    out.push(`### ${sv.title[lang]} — ${SITE_URL}${pathFor('service', lang, sv.key)}`, sv.lead[lang]);
    out.push(...sv.offer.map((o) => `- ${o[lang]}`));
    const t = SEARCH_TERMS[sv.key]?.[lang];
    if (t) out.push(`${L ? 'Aussi appelé' : 'Also known as'}: ${t.join(', ')}`);
    for (const f of sv.faq) out.push(`Q: ${f.q[lang]}`, `A: ${f.a[lang]}`);
    out.push('');
  }
  out.push(L ? '## Réalisations (uniquement ce qu’INKOVA a réellement fait)' : '## Case studies (only what INKOVA actually did)', '');
  for (const w of PUBLIC_WORK) {
    out.push(`### ${w.title[lang]} — ${SITE_URL}${pathFor('case', lang, w.slug)}`, `${L ? 'Client' : 'Client'}: ${w.client} · ${w.place[lang]} · ${w.year}`, `${L ? 'Rôle d’INKOVA' : 'INKOVA’s role'}: ${w.scope[lang]}`, w.body[0][lang], w.body[1][lang]);
    out.push(...w.deliverables.map((d) => `- ${d[lang]}`), '');
  }
  out.push(L ? '## Questions fréquentes' : '## Frequently asked questions', '');
  for (const f of FAQ) out.push(`Q: ${f.q[lang]}`, `A: ${f.a[lang]}`, '');
  out.push(L ? '## Guides' : '## Guides', '');
  for (const p of postsFor(lang)) out.push(`### ${p.title} — ${SITE_URL}${pathFor('post', lang, p.slug)}`, ...p.body.map(blockText), '');
  return out.join('\n');
}
const llmsFull = [
  '# INKOVA Communication',
  '> 360° advertising, printing and events agency in Algiers (Khraïcia), Algeria. Tagline: Live your vision. No public prices: quotes on request.',
  `> Contact: +213 667 96 97 58 · inkovacommunication@gmail.com · ${SITE_URL}${pathFor('quote', fr)}`,
  '',
  full('fr'),
  '',
  full('en'),
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'llms-full.txt'), llmsFull);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} pages + 404, sitemap.xml (${urls.length} URLs), robots.txt, llms.txt, llms-full.txt (${Math.round(llmsFull.length / 1024)} KB) → ${SITE_URL}`);
