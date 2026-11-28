import { Link } from 'react-router';
import { PageShell } from '../components/PageShell';
import NicheChapter from '../sections/NicheChapter';
import { useNiches, ACCENT_HEX } from '../data/content';
import { PUBLIC_WORK } from '../data/work';
import { useLang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

export default function NichePage({ nicheKey }: { nicheKey: NicheKey }) {
  const { t, href, lang } = useLang();
  const niches = useNiches();
  const niche = niches.find((n) => n.key === nicheKey)!;
  const accent = ACCENT_HEX[niche.accent];
  const related = PUBLIC_WORK.filter((w) => w.niches.includes(nicheKey)).slice(0, 4);
  const others = niches.filter((n) => n.key !== nicheKey);

  return (
    <PageShell>
      <div className="pt-16">
        <NicheChapter niche={niche} asPage />
      </div>

      {related.length > 0 && (
        <section className="border-t border-white/10 bg-ink-black text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-3xl md:text-4xl">{t.related_work}</h2>
              <Link to={href('work')} className="text-xs font-bold uppercase tracking-[0.25em] hover:opacity-70" style={{ color: accent }} data-cursor>
                {t.see_work} <span aria-hidden className="inline-block rtl:rotate-180">→</span>
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
              {related.map((w) => (
                <li key={w.slug} className="bg-ink-black p-7 md:p-9">
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em]" style={{ color: accent }}>
                    {w.client}
                  </p>
                  <h3 className="mt-3 font-display text-xl leading-snug">{w.title[lang]}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{w.scope[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <p className="max-w-2xl font-display leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.8rem)' }}>
            {niche.tagline}
          </p>
          <Link
            to={href('quote')}
            data-cursor
            className="rounded-full px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] transition-transform hover:scale-[1.03]"
            style={{ background: accent, color: niche.accent === 'yellow' ? '#000' : '#fff' }}
          >
            {t.cta_quote_for}
          </Link>
        </div>
      </section>

      <nav aria-label={t.nav_services} className="border-t border-white/10 bg-ink-black text-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-6 py-12 md:grid-cols-3 lg:grid-cols-6">
          {others.map((n) => (
            <li key={n.key}>
              <Link to={href(n.key)} className="group block rounded-xl p-4 transition-colors hover:bg-white/[0.05]" data-cursor>
                <span className="font-display text-xs" style={{ color: ACCENT_HEX[n.accent] }}>
                  {n.index}
                </span>
                <span className="mt-1 block text-sm font-semibold leading-snug text-white/80 group-hover:text-white">{n.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  );
}
