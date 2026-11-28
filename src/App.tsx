import { BlogPage, PostPage } from './pages/BlogPages';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { useLenis, scrollTop } from './hooks/useLenis';
import Cursor from './components/Cursor';
import Logo from './components/Logo';
import PageWipe from './components/PageWipe';
import HeadSync from './components/HeadSync';
import Home from './pages/Home';
import Devis from './pages/Devis';
import NichePage from './pages/NichePage';
import WorkPage from './pages/WorkPage';
import { AboutPage, ContactPage, LegalPage, PrivacyPage, NotFoundPage, FaqPage } from './pages/TextPages';
import ServicePage from './pages/ServicePage';
import CasePage from './pages/CasePage';
import WhatsAppButton from './components/WhatsAppButton';
import CookieBanner from './components/CookieBanner';
import type { ServiceKey } from './data/services';
import { LangProvider, useLang, type Lang } from './lib/i18n';
import { matchPath, NICHE_KEYS, type Match, type NicheKey } from './lib/routes';
import { nicheByKey, ACCENT_HEX } from './data/niches';
import { serviceByKey } from './data/services';

function Preloader() {
  const bars = ['#0391D1', '#FAE926', '#CB056C', '#FFFFFF'];
  return (
    <div aria-hidden className="ink-preloader fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-8">
        <Logo variant="primary-white" height={120} />
        <div className="flex gap-2">
          {bars.map((c, i) => (
            <span key={c} className="bar h-1.5 w-10 rounded-full" style={{ background: c, animationDelay: `${0.3 + i * 0.14}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RouteTransition({ match }: { match: Match | null }) {
  const { t } = useLang();
  const location = useLocation();
  const prevPath = useRef(location.pathname);
  const [wipe, setWipe] = useState<{ color: string; label: string; key: number } | null>(null);
  const keyRef = useRef(0);

  useEffect(() => {
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;
    scrollTop();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const niche = match ? nicheByKey(match.key === 'service' ? serviceByKey(match.param!)!.niche : match.key) : undefined;
    const color = niche ? ACCENT_HEX[niche.accent] : match?.key === 'quote' ? '#0391D1' : '#CB056C';
    const svc = match?.key === 'service' ? serviceByKey(match.param!) : undefined;
    const label = svc ? svc.title[match!.lang] : niche ? niche.name[match!.lang] : match?.key === 'quote' ? t.devis_title2 : 'INKOVA';
    keyRef.current += 1;
    setWipe({ color, label, key: keyRef.current });
  }, [location.pathname, match, t]);

  if (!wipe) return null;
  return <PageWipe key={wipe.key} color={wipe.color} label={wipe.label} onDone={() => setWipe(null)} />;
}

function PageView({ match }: { match: Match | null }) {
  if (!match) return <NotFoundPage />;
  if ((NICHE_KEYS as readonly string[]).includes(match.key)) return <NichePage nicheKey={match.key as NicheKey} />;
  switch (match.key) {
    case 'home':
      return <Home />;
    case 'quote':
      return <Devis />;
    case 'work':
      return <WorkPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'legal':
      return <LegalPage />;
    case 'privacy':
      return <PrivacyPage />;
    case 'faq':
      return <FaqPage />;
    case 'service':
      return <ServicePage key={match.param} serviceKey={match.param as ServiceKey} />;
    case 'blog':
      return <BlogPage />;
    case 'post':
      return <PostPage key={match.param} slug={match.param!} />;
    case 'case':
      return <CasePage key={match.param} slug={match.param!} />;
    default:
      return <NotFoundPage />;
  }
}

function langFromPath(pathname: string): Lang {
  const seg = pathname.split('/')[1];
  return seg === 'en' || seg === 'ar' || seg === 'de' ? seg : 'fr';
}

export default function App() {
  useLenis();
  const location = useLocation();
  const match = matchPath(location.pathname);
  const lang = match?.lang ?? langFromPath(location.pathname);

  return (
    <LangProvider lang={lang} page={match?.key ?? 'home'} param={match?.param}>
      <div className="bg-ink-black" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <Preloader />
        <HeadSync match={match} />
        <Cursor />
        <RouteTransition match={match} />
        <PageView match={match} />
        <WhatsAppButton />
        <CookieBanner />
      </div>
    </LangProvider>
  );
}
