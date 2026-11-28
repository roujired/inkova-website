import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useLang, type Lang } from '../lib/i18n';
import { TRACKING_ON, readConsent, setConsent, pageview, installClickTracking, initAnalytics } from '../lib/analytics';

const TXT: Record<Lang, { title: string; body: string; accept: string; refuse: string; more: string; manage: string }> = {
  fr: {
    title: 'Cookies',
    body: 'Nous utilisons des cookies de mesure d’audience et de publicité uniquement si vous les acceptez. Le site fonctionne normalement si vous refusez.',
    accept: 'Accepter',
    refuse: 'Refuser',
    more: 'En savoir plus',
    manage: 'Gérer les cookies',
  },
  en: {
    title: 'Cookies',
    body: 'We only use analytics and advertising cookies if you accept them. The site works normally if you decline.',
    accept: 'Accept',
    refuse: 'Decline',
    more: 'Learn more',
    manage: 'Cookie settings',
  },
  ar: {
    title: 'ملفات تعريف الارتباط',
    body: 'لا نستخدم ملفات تعريف الارتباط الخاصة بقياس الزيارات والإعلانات إلا بعد موافقتك. يعمل الموقع بشكل طبيعي إذا رفضت.',
    accept: 'موافق',
    refuse: 'رفض',
    more: 'معرفة المزيد',
    manage: 'إعدادات ملفات تعريف الارتباط',
  },
  de: {
    title: 'Cookies',
    body: 'Wir verwenden Analyse- und Werbe-Cookies nur, wenn Sie zustimmen. Die Website funktioniert auch ohne Zustimmung normal.',
    accept: 'Akzeptieren',
    refuse: 'Ablehnen',
    more: 'Mehr erfahren',
    manage: 'Cookie-Einstellungen',
  },
};

export const COOKIE_TXT = TXT;
const OPEN_EVENT = 'inkova:cookies';
/** Re-opens the banner (footer "Cookie settings" link). */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

/**
 * Consent banner (decisions doc §9). Shown only when a tracking ID is set,
 * or with ?cookies=1 to preview it. Equal-weight Accept / Decline buttons.
 */
export default function CookieBanner() {
  const { lang, href } = useLang();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const preview = typeof window !== 'undefined' && new URLSearchParams(location.search).has('cookies');

  useEffect(() => {
    initAnalytics();
    installClickTracking();
    if ((TRACKING_ON && readConsent() === null) || new URLSearchParams(window.location.search).has('cookies')) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  useEffect(() => {
    pageview(location.pathname);
  }, [location.pathname]);

  if (!open || (!TRACKING_ON && !preview)) return null;
  const t = TXT[lang];
  const choose = (c: 'granted' | 'denied') => {
    setConsent(c);
    setOpen(false);
  };
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t.title}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-white/10 bg-ink-black/95 p-5 text-ink-white shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur md:inset-x-auto md:start-6 md:bottom-6 md:p-6"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="flex gap-1" aria-hidden>
          {['#0391D1', '#FAE926', '#CB056C'].map((c) => (
            <span key={c} className="h-1.5 w-5 rounded-full" style={{ background: c }} />
          ))}
        </span>
        <p className="font-display text-sm uppercase tracking-widest">{t.title}</p>
      </div>
      <p className="text-sm leading-relaxed text-white/75">
        {t.body}{' '}
        <Link to={href('privacy')} className="text-ink-blue underline-offset-2 hover:underline" data-cursor>
          {t.more}
        </Link>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition hover:border-white"
          data-cursor
        >
          {t.refuse}
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="rounded-full bg-ink-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          data-cursor
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
}
