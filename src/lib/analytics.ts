/**
 * Consent-gated tracking (decisions doc §9).
 *
 * Nothing loads and no cookie is set until (1) an ID is configured at build
 * time and (2) the visitor accepts in the cookie banner. IDs:
 *   VITE_GA4_ID          e.g. G-XXXXXXXXXX
 *   VITE_META_PIXEL_ID   e.g. 1234567890
 *   VITE_CLARITY_ID      e.g. abcdefghij
 * Google Consent Mode v2 defaults to "denied" and is updated on choice.
 *
 * Conversion events: form_contact_sent, devis_sent, whatsapp_click,
 * call_click, email_click, instagram_click.
 */

export const GA4_ID: string = import.meta.env.VITE_GA4_ID || '';
export const META_PIXEL_ID: string = import.meta.env.VITE_META_PIXEL_ID || '';
export const CLARITY_ID: string = import.meta.env.VITE_CLARITY_ID || '';
export const TRACKING_ON = Boolean(GA4_ID || META_PIXEL_ID || CLARITY_ID);

export type Consent = 'granted' | 'denied';
const KEY = 'inkova-consent-v1';

type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
  fbq?: ((...a: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; callMethod?: (...a: unknown[]) => void; push?: unknown };
  _fbq?: unknown;
  clarity?: ((...a: unknown[]) => void) & { q?: unknown[] };
};
const w = () => (typeof window === 'undefined' ? undefined : (window as W));

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function addScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

let loaded = false;
function loadTrackers() {
  const win = w();
  if (!win || loaded) return;
  loaded = true;
  if (GA4_ID) {
    addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
    win.gtag!('js', new Date());
    win.gtag!('config', GA4_ID, { send_page_view: false });
  }
  if (META_PIXEL_ID) {
    const fbq = function (...a: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...a);
      else fbq.queue!.push(a);
    } as NonNullable<W['fbq']>;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    win.fbq = fbq;
    win._fbq = fbq;
    addScript('https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID);
  }
  if (CLARITY_ID) {
    const c = function (...a: unknown[]) {
      (c.q = c.q || []).push(a);
    } as NonNullable<W['clarity']>;
    win.clarity = c;
    addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
  }
}

/** Sets up Consent Mode defaults; loads trackers right away if consent was already given. */
export function initAnalytics() {
  const win = w();
  if (!win || !TRACKING_ON) return;
  win.dataLayer = win.dataLayer || [];
  win.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    win.dataLayer!.push(arguments);
  };
  win.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });
  if (readConsent() === 'granted') setConsent('granted');
}

export function setConsent(c: Consent) {
  const win = w();
  if (!win) return;
  try {
    localStorage.setItem(KEY, c);
  } catch {
    /* private mode */
  }
  if (!TRACKING_ON) return;
  win.gtag?.('consent', 'update', {
    ad_storage: c,
    ad_user_data: c,
    ad_personalization: c,
    analytics_storage: c,
  });
  if (c === 'granted') {
    loadTrackers();
    pageview(win.location.pathname);
  }
}

const granted = () => TRACKING_ON && loaded && readConsent() === 'granted';

export function pageview(path: string) {
  const win = w();
  if (!win || !granted()) return;
  if (GA4_ID) win.gtag?.('event', 'page_view', { page_path: path, page_location: win.location.href, page_title: document.title });
  win.fbq?.('track', 'PageView');
}

const PIXEL_EVENT: Record<string, string> = {
  form_contact_sent: 'Contact',
  devis_sent: 'Lead',
  whatsapp_click: 'Contact',
  call_click: 'Contact',
  email_click: 'Contact',
  instagram_click: 'Contact',
};

export function track(event: string, params: Record<string, string> = {}) {
  const win = w();
  if (!win || !granted()) return;
  if (GA4_ID) win.gtag?.('event', event, params);
  if (PIXEL_EVENT[event]) win.fbq?.('track', PIXEL_EVENT[event], params);
  win.clarity?.('event', event);
}

/** One listener for every contact link on the site (no need to tag each link). */
export function installClickTracking() {
  const win = w();
  if (!win) return;
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const h = a.getAttribute('href') || '';
      const where = { link_url: h, page_path: win.location.pathname };
      if (/wa\.me|whatsapp/i.test(h)) track('whatsapp_click', where);
      else if (h.startsWith('tel:')) track('call_click', where);
      else if (h.startsWith('mailto:')) track('email_click', where);
      else if (/instagram\.com|ig\.me/i.test(h)) track('instagram_click', where);
    },
    { capture: true },
  );
}
