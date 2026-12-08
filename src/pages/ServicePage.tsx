import AkaLine from '../components/AkaLine';
import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { PageShell } from '../components/PageShell';
import { MediaItem } from '../components/Media';
import { WorkCard } from '../components/WorkCards';
import { serviceByKey, servicesOf } from '../data/services';
import { PUBLIC_WORK } from '../data/work';
import { nicheByKey, ACCENT_HEX, ACCENT_ON } from '../data/niches';
import { useLang } from '../lib/i18n';
import type { ServiceKey } from '../data/services';

const FIELD = { fr: 'Sur le terrain', en: 'In the field', ar: 'من الميدان', de: 'Aus der Praxis' } as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function Faq({ items, dark = false }: { items: { q: Record<string, string>; a: Record<string, string> }[]; dark?: boolean }) {
  const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className={`divide-y border-y ${dark ? 'divide-white/10 border-white/10' : 'divide-black/10 border-black/10'}`}>
      {items.map((f, i) => (
        <li key={i}>
          <button
            className="flex w-full items-center justify-between gap-6 py-5 text-start"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            data-cursor
          >
            <span className="text-base font-semibold md:text-lg">{f.q[lang]}</span>
            <span aria-hidden className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg transition-transform ${dark ? 'border-white/20' : 'border-black/15'} ${open === i ? 'rotate-45' : ''}`}>
              +
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                <p className={`max-w-3xl pb-6 leading-relaxed ${dark ? 'text-white/65' : 'text-black/65'}`}>{f.a[lang]}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}

export default function ServicePage({ serviceKey }: { serviceKey: ServiceKey }) {
  const { lang, t, href } = useLang();
  const s = serviceByKey(serviceKey)!;
  const niche = nicheByKey(s.niche)!;
  const accent = ACCENT_HEX[niche.accent];
  const accentText = niche.accent === 'yellow' ? '#FFED00' : accent;
  const proof = PUBLIC_WORK.filter((w) => w.services.includes(serviceKey));
  const siblings = servicesOf(s.niche).filter((x) => x.key !== serviceKey);

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-black pt-28 text-white md:pt-32">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full opacity-20 blur-[150px]" style={{ background: accent }} />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 lg:grid-cols-12">
          <motion.div className="lg:col-span-6" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/45">
              <Link to={href('home')} className="hover:text-white" data-cursor>INKOVA</Link>
              <span aria-hidden>/</span>
              <Link to={href(s.niche)} className="hover:text-white" data-cursor style={{ color: accentText }}>
                {niche.index} {niche.name[lang]}
              </Link>
            </nav>
            <h1 className="mt-6 font-display leading-[0.98]" style={{ fontSize: 'clamp(2.2rem, 5.4vw, 4.6rem)' }}>
              {s.title[lang]}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">{s.lead[lang]}</p>
            <AkaLine termKey={s.key} className="mt-4 max-w-xl text-white/60" />
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to={`${href('quote')}?service=${s.key}`}
                data-cursor
                className="rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] transition-transform hover:scale-[1.03]"
                style={{ background: accent, color: ACCENT_ON[niche.accent] }}
              >
                {t.cta_quote_for}
              </Link>
              <a
                href={`https://wa.me/213667969758?text=${encodeURIComponent(`${s.title[lang]} — INKOVA`)}`}
                target="_blank"
                rel="noreferrer"
                data-cursor
                className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                WhatsApp
              </a>
            </div>
          </motion.div>
          <motion.div className="lg:col-span-6" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
              {s.hero ? (
                <MediaItem slug={s.hero.slug} src={s.hero.src} kind={s.hero.kind} alt={s.title[lang]} eager sizes="(max-width: 1024px) 100vw, 50vw" />
              ) : (
                <ServiceArt accent={accent} index={niche.index} />
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offer */}
      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <h2 className="font-display text-3xl md:text-5xl">{t.what_we_offer}</h2>
          <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2">
            {s.offer.map((o, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="flex items-start gap-5 bg-ink-white p-7 md:p-9"
              >
                <span className="font-display text-sm" style={{ color: niche.accent === 'yellow' ? '#1D1D1B' : accent }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-lg font-semibold leading-snug">{o[lang]}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {s.gallery && s.gallery.length > 0 && (
        <section className="bg-ink-white pb-20 text-ink-black md:pb-28">
          <div className="mx-auto max-w-7xl px-6">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-black/50">
              <span className="h-[2px] w-10" style={{ background: accent }} />
              {FIELD[lang]}
            </p>
            <div className={`mt-8 grid grid-cols-1 gap-6 ${s.gallery.length > 2 ? 'sm:grid-cols-2 lg:grid-cols-3' : s.gallery.length > 1 ? 'sm:grid-cols-2' : 'sm:max-w-xl'}`}>
              {s.gallery.map((g, i) => (
                <motion.figure
                  key={g.src}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-black/5">
                    <MediaItem slug="field" src={g.src} kind="img" alt={g.alt[lang]} sizes="(max-width: 640px) 100vw, 50vw" />
                  </div>
                  <figcaption className="mt-3 text-sm text-black/60">{g.alt[lang]}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Proof */}
      {proof.length > 0 && (
        <section className="bg-ink-black text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: accentText }}>
              <span className="h-[2px] w-10" style={{ background: accent }} />
              {t.proof}
            </p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">{t.home_proof_title}</h2>
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {proof.map((w, i) => (
                <WorkCard key={w.slug} w={w} i={i} showFact />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-ink-white text-ink-black">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-20 md:grid-cols-12 md:py-28">
          <h2 className="font-display text-3xl md:col-span-4 md:text-4xl">{t.faq_title}</h2>
          <div className="md:col-span-8">
            <Faq items={s.faq} />
          </div>
        </div>
      </section>

      {/* Siblings */}
      {siblings.length > 0 && (
        <nav aria-label={t.other_services} className="border-t border-white/10 bg-ink-black text-white">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/45">{t.other_services}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {siblings.map((x) => (
                <li key={x.key}>
                  <Link to={href('service', undefined, x.key)} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-white hover:text-white" data-cursor>
                    {x.title[lang]}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={href(s.niche)} className="inline-block rounded-full px-5 py-2.5 text-sm font-bold" style={{ color: accentText }} data-cursor>
                  {t.all_services} <span aria-hidden className="inline-block rtl:rotate-180">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </PageShell>
  );
}

/** Generated artwork for services without a project photo yet: CMYK halftone + registration marks. */
function ServiceArt({ accent, index }: { accent: string; index: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden>
      <defs>
        <pattern id={`dots-${index}`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="11" cy="11" r="3.2" fill={accent} opacity="0.55" />
        </pattern>
        <radialGradient id={`fade-${index}`} cx="70%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`m-${index}`}>
          <rect width="800" height="600" fill={`url(#fade-${index})`} />
        </mask>
      </defs>
      <rect width="800" height="600" fill="#0b0b0b" />
      <rect width="800" height="600" fill={`url(#dots-${index})`} mask={`url(#m-${index})`} />
      <g opacity="0.9">
        <circle cx="300" cy="320" r="150" fill="#009FE3" style={{ mixBlendMode: 'screen' }} />
        <circle cx="400" cy="250" r="150" fill="#E5007D" style={{ mixBlendMode: 'screen' }} />
        <circle cx="490" cy="340" r="150" fill="#FFED00" style={{ mixBlendMode: 'screen' }} opacity="0.85" />
      </g>
      {[
        [60, 60],
        [740, 60],
        [60, 540],
        [740, 540],
      ].map(([x, y], i) => (
        <g key={i} stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" fill="none">
          <circle cx={x} cy={y} r="14" />
          <line x1={x - 24} y1={y} x2={x + 24} y2={y} />
          <line x1={x} y1={y - 24} x2={x} y2={y + 24} />
        </g>
      ))}
      <text x="740" y="300" textAnchor="end" fill="#fff" fillOpacity="0.12" fontFamily="Archivo Black" fontSize="180">
        {index}
      </text>
    </svg>
  );
}
