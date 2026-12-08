import { useLang } from '../lib/i18n';
import { AKA_LABEL, termsFor } from '../data/searchTerms';

/** "Aussi appelé : …" — the words people search for this service, as plain text (no links). */
export default function AkaLine({ termKey, className = '' }: { termKey: string; className?: string }) {
  const { lang } = useLang();
  const terms = termsFor(termKey, lang);
  if (!terms.length) return null;
  return (
    <p className={`text-xs leading-relaxed md:text-sm ${className}`}>
      <span className="font-bold uppercase tracking-[0.2em] opacity-70">{AKA_LABEL[lang]} :</span>{' '}
      <span className="opacity-80">{terms.join(' · ')}</span>
    </p>
  );
}
