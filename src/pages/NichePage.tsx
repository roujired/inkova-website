import { Link } from 'react-router';
import { PageShell } from '../components/PageShell';
import NicheChapter from '../sections/NicheChapter';
import { useNiches, ACCENT_HEX } from '../data/content';
import { PUBLIC_WORK } from '../data/work';
import { servicesOf } from '../data/services';
import { MediaItem } from '../components/Media';
import { WorkCard } from '../components/WorkCards';
import { useLang } from '../lib/i18n';
import type { NicheKey } from '../lib/routes';

export default function NichePage({ nicheKey }: { nicheKey: NicheKey }) {
  const { t, href, lang } = useLang();
  const niches = useNiches();
  const niche = niches.find((n) => n.key === nicheKey)!;
  const accent = ACCENT_HEX[niche.accent];
  const related = PUBLIC_WORK.filter((w) => w.niches.includes(nicheKey)).slice(0, 6);
  const keyServices = servicesOf(nicheKey);
  const others = niches.filter((n) => n.key !== nicheKey);

  return (
    <PageShell>
      <div className="pt-16">
        <NicheChapter niche={niche} asPage />
      </div>

      {keyServices.length > 0 && (
        <section className="border-t border-white/10 bg-ink-black text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>
              <span className="h-[2px] w-10" style={{ background: accent }} />
              {t.key_services}
            </p>
            <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {keyServices.map((sv, i) => (
                <li key={sv.key}>
                  <Link to={href('service', undefined, sv.key)} data-cursor className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                    {sv.hero ? (
                      <div className="absolute inset-0 opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90">
                        <MediaItem slug={sv.hero.slug} src={sv.hero.src} kind={sv.hero.kind} alt={sv.title[lang]} sizes="(max-width: 768px) 100vw, 33vw" />
                      </div>
                    ) : (
                      <div aria-hidden className="absolute inset-0 opacity-40 transition-opacity group-hover:opacity-70" style={{ background: `radial-gradient(circle at 80% 20%, ${accent}, transparent 60%)` }} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="font-display text-xs" style={{ color: accent }}>{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-2 font-display text-xl leading-snug">{sv.title[lang]}</h3>
                      <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/70 group-hover:text-white">
                        {t.discover} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1 rtl:rotate-180">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-ink-black text-white">
          <div className="mx-auto max-w-7xl px-6 pb-24">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-16">
              <h2 className="font-display text-3xl md:text-4xl">{t.related_work}</h2>
              <Link to={href('work')} className="text-xs font-bold uppercase tracking-[0.25em] hover:opacity-70" style={{ color: accent }} data-cursor>
                {t.see_work} <span aria-hidden className="inline-block rtl:rotate-180">→</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {related.map((w, i) => (
                <WorkCard key={w.slug} w={w} i={i} showFact />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <p className="max-w-2xl font-display leading-tight" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.8rem)' }}>
            {niche.tagline}
          </p>
          <Link
            to={`${href('quote')}?pole=${niche.key}`}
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
