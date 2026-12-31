import { useTranslation } from 'react-i18next';
import { LANGS } from '../../config/i18n.config';

export default function LangSwitcher() {
  const { i18n } = useTranslation();
  const cur = i18n.language.slice(0, 2);
  return (
    <div className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--card)] p-1" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => void i18n.changeLanguage(l.code)}
          aria-pressed={cur === l.code}
          className={`rounded-full px-2.5 py-1 text-xs font-bold transition ${cur === l.code ? 'bg-gold-500 text-ink-950' : 'text-[var(--muted)] hover:text-[var(--fg)]'}`}
          title={l.label}
        >
          {l.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
