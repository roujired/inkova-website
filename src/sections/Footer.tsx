import { TRACKING_ON } from '../lib/analytics';
import { COOKIE_TXT, openCookieSettings } from '../components/CookieBanner';
import Logo from '../components/Logo';
import {
  useNiches,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  CONTACT_ADDRESS,
  CONTACT_MAP_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  LINKEDIN_URL,
  LINKEDIN_HANDLE,
} from '../data/content';
import { Link } from 'react-router';
import { useLang } from '../lib/i18n';

export default function Footer() {
  const NICHES = useNiches();
  const { t, href, lang } = useLang();
  return (
    <footer className="relative border-t border-white/10 bg-ink-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <Logo height={84} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              {t.footer_tagline}
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/40">{t.footer_services}</h4>
            <ul className="space-y-2.5">
              {NICHES.map((n) => (
                <li key={n.key}>
                  <Link to={href(n.key)} className="text-sm text-white/65 transition-colors hover:text-ink-yellow" data-cursor>
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mb-4 mt-8 text-xs font-bold uppercase tracking-[0.3em] text-white/40">{t.footer_nav}</h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
              {lang === 'fr' && (
                <li>
                  <Link to={href('blog')} className="text-sm text-white/65 transition-colors hover:text-ink-yellow" data-cursor>
                    Blog
                  </Link>
                </li>
              )}
              <li>
                <Link to={href('faq')} className="text-sm text-white/65 transition-colors hover:text-ink-yellow" data-cursor>
                  FAQ
                </Link>
              </li>
              {(['work', 'about', 'contact', 'quote'] as const).map((k) => (
                <li key={k}>
                  <Link to={href(k)} className="text-sm text-white/65 transition-colors hover:text-ink-yellow" data-cursor>
                    {{ work: t.nav_work, about: t.nav_about, contact: t.nav_contact, quote: t.nav_devis }[k]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/40">Contact</h4>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-semibold text-ink-blue hover:underline" data-cursor>
              {CONTACT_EMAIL}
            </a>
            <div className="mt-4 space-y-1.5 text-xs text-white/50">
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="block hover:text-ink-yellow" data-cursor>
                {CONTACT_PHONE}
              </a>
              <a
                href={CONTACT_MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-ink-yellow"
                data-cursor
              >
                {CONTACT_ADDRESS}
              </a>
              <p>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-ink-yellow" data-cursor>
                  {INSTAGRAM_HANDLE}
                </a>
                {' · '}
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-ink-yellow" data-cursor>
                  {LINKEDIN_HANDLE}
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/35 md:flex-row">
          <p>© {new Date().getFullYear()} INKOVA Communication. {t.footer_rights}</p>
          <p className="flex items-center gap-5">
            <Link to={href('legal')} className="hover:text-ink-yellow" data-cursor>{t.footer_legal}</Link>
            <Link to={href('privacy')} className="hover:text-ink-yellow" data-cursor>{t.footer_privacy}</Link>
            {TRACKING_ON && (
              <button type="button" onClick={openCookieSettings} className="hover:text-ink-yellow" data-cursor>{COOKIE_TXT[lang].manage}</button>
            )}
            <span className="flex items-center gap-1.5" aria-hidden>
              <span className="inline-block h-2 w-2 rounded-full bg-ink-blue" />
              <span className="inline-block h-2 w-2 rounded-full bg-ink-yellow" />
              <span className="inline-block h-2 w-2 rounded-full bg-ink-magenta" />
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
