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
const { render, allRoutes, buildHead, headToHtml, pathFor, LANG_ORDER, SITE_URL, NICHE_DATA, metaFor, PUBLIC_WORK, SERVICES, POSTS, postsFor, langsFor } = ssr;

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
    urls.push(`  <url>\n    <loc>${SITE_URL}${pathFor(key, lang, param)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n${alts}\n  </url>`);
  }
}
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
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
  ...SERVICES.map((s) => `- [${s.title.en} / ${s.title.fr}](${SITE_URL}${pathFor('service', fr, s.key)}): ${s.lead.en}`),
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
  '## Languages',
  ...LANG_ORDER.map((l) => `- ${l.toUpperCase()}: ${SITE_URL}${pathFor('home', l)} — ${metaFor('home', l).title}`),
  '',
].join('\n');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length} pages + 404, sitemap.xml (${urls.length} URLs), robots.txt, llms.txt → ${SITE_URL}`);
