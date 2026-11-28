import { useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';

const MSG: Record<string, string> = {
  fr: 'Bonjour INKOVA, je souhaite un devis pour : ',
  en: 'Hello INKOVA, I would like a quote for: ',
  ar: 'مرحبًا INKOVA، أريد عرض سعر لـ: ',
  de: 'Hallo INKOVA, ich hätte gern ein Angebot für: ',
};

/** Floating WhatsApp button (decisions doc §10), appears after a short scroll. */
export default function WhatsAppButton() {
  const { lang, page } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 300);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (page === 'quote') return null;
  return (
    <a
      href={`https://wa.me/213667969758?text=${encodeURIComponent(MSG[lang])}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      data-cursor
      className={`fixed bottom-5 end-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition-all duration-500 hover:scale-110 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden>
        <path d="M16.04 3C9.1 3 3.46 8.63 3.46 15.57c0 2.22.58 4.38 1.68 6.29L3.36 28.4l6.71-1.76a12.5 12.5 0 0 0 5.97 1.52h.01c6.93 0 12.57-5.63 12.57-12.57S22.98 3 16.04 3Zm0 22.98h-.01c-1.88 0-3.72-.5-5.33-1.46l-.38-.23-3.98 1.04 1.06-3.88-.25-.4a10.4 10.4 0 0 1-1.6-5.48c0-5.77 4.7-10.46 10.48-10.46 5.77 0 10.46 4.7 10.46 10.47 0 5.77-4.7 10.4-10.45 10.4Zm5.74-7.83c-.31-.16-1.86-.92-2.15-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.23-.68.08-.31-.16-1.33-.49-2.53-1.56-.93-.83-1.56-1.86-1.75-2.17-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.6c-.21 0-.55.08-.83.39-.29.31-1.09 1.07-1.09 2.6 0 1.53 1.12 3.02 1.27 3.22.16.21 2.2 3.36 5.33 4.71.75.32 1.33.51 1.78.66.75.24 1.43.2 1.97.12.6-.09 1.86-.76 2.12-1.5.26-.73.26-1.36.18-1.5-.08-.13-.29-.21-.6-.37Z" />
      </svg>
    </a>
  );
}
