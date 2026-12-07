import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';
import Logo from './Logo';
import LangSwitcher from './LangSwitcher';
import { useLang } from '../lib/i18n';
import { useNiches, ACCENT_HEX } from '../data/content';
import type { PageKey } from '../lib/routes';

export default function Header() {
  const { t, href, page, lang } = useLang();
  const NICHES = useNiches();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 320 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [page]);

  const LINKS: { key: PageKey; label: string }[] = [
    { key: 'work', label: t.nav_work },
    { key: 'blog' as PageKey, label: t.nav_blog },
    { key: 'about', label: t.nav_about },
    { key: 'contact', label: t.nav_contact },
  ];
  const isNiche = NICHES.some((n) => n.key === page);
  const linkCls = (active: boolean) =>
    `text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:text-ink-yellow ${
      active ? 'text-ink-yellow' : 'text-white/70'
    }`;

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen && !servicesOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || menuOpen ? 'border-b border-white/10 bg-black/75 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to={href('home')} aria-label="INKOVA Communication" data-cursor>
            <Logo kind={lang === 'ar' ? 'arabic' : 'horizontal'} height={58} className="h-[50px] w-auto md:h-[58px]" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label={{ fr: 'Navigation principale', en: 'Main navigation', ar: 'التنقل الرئيسي', de: 'Hauptnavigation' }[lang]}>
            <div className="relative" onMouseEnter={openServices} onMouseLeave={closeServices}>
              <button
                className={`${linkCls(isNiche)} flex items-center gap-1.5`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((o) => !o)}
                onFocus={openServices}
                data-cursor
              >
                {t.nav_services}
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: -8, x: '-50%' }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-full mt-4 w-[34rem] rounded-2xl border border-white/10 bg-black/95 p-3 shadow-2xl backdrop-blur-xl"
                  >
                    <ul className="grid grid-cols-1 gap-1">
                      {NICHES.map((n) => (
                        <li key={n.key}>
                          <Link
                            to={href(n.key)}
                            data-cursor
                            className={`group flex items-center gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.06] ${
                              page === n.key ? 'bg-white/[0.06]' : ''
                            }`}
                          >
                            <span className="font-display text-sm" style={{ color: ACCENT_HEX[n.accent] }}>
                              {n.index}
                            </span>
                            <span className="flex-1">
                              <span className="block text-sm font-semibold text-white">{n.name}</span>
                              <span className="block text-xs text-white/45">{n.short}</span>
                            </span>
                            <span aria-hidden className="text-white/30 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1">
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {LINKS.map((l) => (
              <Link key={l.key} to={href(l.key)} className={linkCls(page === l.key)} data-cursor>
                {l.label}
              </Link>
            ))}
            <LangSwitcher />
            <Link
              to={href('quote')}
              data-cursor
              className="rounded-full bg-ink-blue px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-ink-magenta"
            >
              {t.nav_devis}
            </Link>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <LangSwitcher compact />
            <button
              className="grid h-10 w-10 place-items-center"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={t.nav_menu}
              aria-expanded={menuOpen}
            >
              <div className="space-y-1.5">
                <span className={`block h-[2px] w-6 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
                <span className={`block h-[2px] w-6 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-[2px] w-6 bg-white transition-transform ${menuOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-black/95 px-6 pb-12 pt-24 backdrop-blur-xl lg:hidden"
          >
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{t.nav_services}</p>
            <ul className="mb-8 space-y-1">
              {NICHES.map((n, i) => (
                <motion.li key={n.key} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link to={href(n.key)} className="flex items-baseline gap-3 py-2">
                    <span className="font-display text-xs" style={{ color: ACCENT_HEX[n.accent] }}>
                      {n.index}
                    </span>
                    <span className="text-base font-semibold text-white">{n.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <ul className="space-y-3 border-t border-white/10 pt-6">
              {LINKS.map((l) => (
                <li key={l.key}>
                  <Link to={href(l.key)} className="font-display text-2xl text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={href('quote')} className="mt-8 inline-block rounded-full bg-ink-blue px-8 py-3.5 font-display text-base text-white">
              {t.nav_devis}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
