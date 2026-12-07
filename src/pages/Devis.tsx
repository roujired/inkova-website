import { useEffect, useState, type FormEvent } from 'react';
import { serviceByKey, type ServiceKey } from '../data/services';
import { NICHE_DATA } from '../data/niches';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { useNiches, ACCENT_HEX, ACCENT_ON, CONTACT_EMAIL } from '../data/content';
import Logo from '../components/Logo';
import Magnetic from '../components/Magnetic';
import LangSwitcher from '../components/LangSwitcher';
import { scrollToId } from '../hooks/useLenis';
import { useLang } from '../lib/i18n';
import { FORM } from '../lib/formText';
import { sendForm } from '../lib/sendForm';
import { track } from '../lib/analytics';

const BUDGETS = ['< 100 000 DZD', '100 000 – 500 000 DZD', '500 000 – 2 000 000 DZD', '> 2 000 000 DZD'];
const PILLAR_COLORS = ['#009FE3', '#FFED00', '#E5007D'];

function fmtSubmitTime() {
  return new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Devis() {
  const NICHES = useNiches();
  const { t, href, lang } = useLang();
  const F = FORM[lang];
  const budgets = [...BUDGETS, F.tbd];
  const timelines = [...F.timelines, F.tbd];
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [sent, setSent] = useState(false);
  const [service, setService] = useState<ServiceKey | null>(null);

  // Pre-fill from the page the visitor came from: ?service=<key> or ?pole=<area key>
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const sv = q.get('service');
    const pole = q.get('pole');
    const svc = sv ? serviceByKey(sv as ServiceKey) : undefined;
    const nicheKey = svc ? svc.niche : pole;
    const anchor = NICHE_DATA.find((n) => n.key === nicheKey)?.anchor;
    if (svc) setService(svc.key);
    if (anchor) setSelected((cur) => (cur.includes(anchor) ? cur : [...cur, anchor]));
  }, []);
  const svcTitle = service ? serviceByKey(service)?.title[lang] : undefined;

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get('botcheck')) return;
    const services = selected
      .map((id) => NICHES.find((n) => n.id === id)?.name)
      .filter(Boolean)
      .join(', ');
    setStatus('sending');
    const r = await sendForm(`Demande de devis — ${f.get('name')} — ${fmtSubmitTime()}`, {
      Formulaire: 'Devis',
      Langue: lang.toUpperCase(),
      Nom: String(f.get('name') || ''),
      Société: String(f.get('company') || '—'),
      Email: String(f.get('email') || ''),
      Téléphone: String(f.get('phone') || '—'),
      'Service précis': service ? serviceByKey(service)!.title.fr : '—',
      'Services souhaités': services || '—',
      'Budget estimé': budget || '—',
      'Délai souhaité': timeline || '—',
      Message: String(f.get('message') || '—'),
    }, String(f.get('email') || ''));
    if (r === 'ok') {
      track('devis_sent');
      setSent(true);
      setStatus('idle');
    } else setStatus('error');
  };

  const inputCls =
    'w-full rounded-xl border border-black/15 bg-white px-4 py-3.5 text-sm text-black placeholder-black/35 outline-none transition-all focus:border-ink-blue focus:ring-2 focus:ring-ink-blue/25';

  return (
    <div className="bg-ink-black text-white">
      {/* Minimal top bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to={href('home')} aria-label={F.backHome} data-cursor>
            <Logo kind={lang === 'ar' ? 'arabic' : 'horizontal'} height={56} />
          </Link>
          <div className="flex items-center gap-5">
            <Link
              to={href('home')}
              className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-ink-yellow sm:block"
              data-cursor
            >
              {t.nav_back}
            </Link>
            <LangSwitcher compact />
            <Magnetic>
              <button
                onClick={() => scrollToId('devis-form')}
                data-cursor
                className="rounded-full bg-ink-yellow px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-ink-blue hover:text-white"
              >
                {t.nav_devis}
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-40 md:pb-28 md:pt-52">
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-ink-blue/25 blur-[130px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-ink-magenta/20 blur-[130px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-ink-yellow" />
            {t.devis_kicker}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display leading-[0.98]"
            style={{ fontSize: 'clamp(2.4rem, 7vw, 5.2rem)' }}
          >
            {t.devis_title1}
            <br />
            <span className="text-ink-blue">{t.devis_title2}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
          >
            {F.heroSub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-10"
          >
            <Magnetic>
              <button
                onClick={() => scrollToId('devis-form')}
                data-cursor
                className="group relative overflow-hidden rounded-full bg-ink-blue px-9 py-4 text-sm font-bold uppercase tracking-widest text-white"
              >
                <span className="absolute inset-0 translate-y-full bg-ink-yellow transition-transform duration-400 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-300 group-hover:text-black">
                  {t.devis_cta}
                </span>
              </button>
            </Magnetic>
          </motion.div>

          {/* trust stats */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.46 }}
            className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {F.trust.map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-xl text-ink-yellow md:text-3xl">{v}</div>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-white/50 md:text-xs">
                  {l}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Inkova — condensed */}
      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {F.pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="mb-4 block h-1.5 w-10 rounded-full" style={{ background: PILLAR_COLORS[i] }} />
              <h2 className="font-display text-lg">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lead form */}
      <section id="devis-form" className="bg-ink-white px-6 py-20 text-ink-black md:py-32">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-10 text-center"
          >
            <div className="mb-4 flex items-center justify-center gap-4">
              <span className="h-[2px] w-12 bg-ink-blue" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-black/60">
                {F.formKicker}
              </span>
              <span className="h-[2px] w-12 bg-ink-blue" />
            </div>
            <h2 className="font-display leading-[0.98]" style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}>
              {t.devis_form_title1}
              <br />
              <span className="text-ink-blue">{t.devis_form_title2}</span>
            </h2>
          </motion.div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-ink-blue/30 bg-ink-blue/5 p-10 text-center"
            >
              <p className="font-display text-xl text-ink-blue">{F.thanks}</p>
              <p className="mt-3 text-sm leading-relaxed text-black/60">
                {F.thanksText}
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              onSubmit={onSubmit}
              className="space-y-8"
            >
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
              {/* Identity */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input name="name" required placeholder={F.fullName} className={inputCls} data-cursor />
                <input name="company" placeholder={F.company} className={inputCls} data-cursor />
                <input name="email" type="email" required placeholder={F.email} className={inputCls} data-cursor />
                <input name="phone" type="tel" placeholder={F.phone} className={inputCls} data-cursor />
              </div>

              {/* Services */}
              <div>
                {svcTitle && (
                  <p className="mb-4 inline-flex items-center gap-3 rounded-full bg-ink-blue/10 px-4 py-2 text-sm font-semibold text-ink-blue">
                    {svcTitle}
                    <button type="button" onClick={() => setService(null)} aria-label="×" className="text-ink-blue/60 hover:text-ink-blue" data-cursor>×</button>
                  </p>
                )}
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-black/50">
                  {F.services}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {NICHES.map((n) => {
                    const isSel = selected.includes(n.id);
                    return (
                      <button
                        type="button"
                        key={n.id}
                        onClick={() => toggle(n.id)}
                        data-cursor
                        className="flex items-center gap-3 rounded-xl border px-4 py-3 text-start text-sm font-medium transition-colors"
                        style={{
                          borderColor: isSel ? ACCENT_HEX[n.accent] : 'rgba(0,0,0,.12)',
                          background: isSel ? `${ACCENT_HEX[n.accent]}14` : 'transparent',
                        }}
                      >
                        <span
                          className="grid h-5 w-5 shrink-0 place-items-center rounded-md border"
                          style={{
                            borderColor: isSel ? ACCENT_HEX[n.accent] : 'rgba(0,0,0,.25)',
                            background: isSel ? ACCENT_HEX[n.accent] : 'transparent',
                          }}
                        >
                          {isSel && (
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={ACCENT_ON[n.accent]} strokeWidth="3">
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          )}
                        </span>
                        {n.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget + timeline */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-black/50">{F.budget}</p>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setBudget(b)}
                        data-cursor
                        className="rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: budget === b ? '#009FE3' : 'rgba(0,0,0,.15)',
                          background: budget === b ? '#009FE3' : 'transparent',
                          color: budget === b ? '#fff' : 'rgba(0,0,0,.6)',
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-black/50">{F.timeline}</p>
                  <div className="flex flex-wrap gap-2">
                    {timelines.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTimeline(t)}
                        data-cursor
                        className="rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: timeline === t ? '#E5007D' : 'rgba(0,0,0,.15)',
                          background: timeline === t ? '#E5007D' : 'transparent',
                          color: timeline === t ? '#fff' : 'rgba(0,0,0,.6)',
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <textarea
                name="message"
                rows={4}
                placeholder={F.projectMsg}
                className={inputCls}
                data-cursor
              />

              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  data-cursor
                  className="group relative w-full disabled:opacity-60 overflow-hidden rounded-full bg-ink-black px-8 py-4 text-sm font-bold uppercase tracking-widest text-white sm:w-auto"
                >
                  <span className="absolute inset-0 translate-y-full bg-ink-yellow transition-transform duration-400 ease-out group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-300 group-hover:text-black">
                    {status === 'sending' ? F.sending : F.sendQuote}
                  </span>
                </button>
              </Magnetic>
              {status === 'error' && (
                <p role="alert" className="text-sm font-semibold text-ink-magenta">{F.error}</p>
              )}
              <p className="text-xs text-black/40">
                {F.required} {CONTACT_EMAIL}.
              </p>
            </motion.form>
          )}
        </div>
      </section>

      {/* Minimal footer */}
      <footer className="border-t border-white/10 bg-ink-black px-6 py-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <Logo kind="1208" height={34} />
          <div className="flex flex-col items-center gap-1 sm:items-end">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-semibold text-ink-blue hover:underline" data-cursor>
              {CONTACT_EMAIL}
            </a>
            <p className="text-xs text-white/35">© 2026 INKOVA Communication.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
