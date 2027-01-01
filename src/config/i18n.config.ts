import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fa from '../locales/fa.json';
import en from '../locales/en.json';
import de from '../locales/de.json';

export const LANGS = [
  { code: 'fa', label: 'فارسی', flag: '🇮🇷', dir: 'rtl' },
  { code: 'en', label: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
] as const;

export type LangCode = (typeof LANGS)[number]['code'];
export const STORAGE_KEY = 'adler.lang';

export function detectLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as LangCode | null;
    if (saved && LANGS.some((l) => l.code === saved)) return saved;
  } catch { /* ignore */ }
  return 'fa';
}

export function applyDocumentLang(lang: LangCode) {
  const meta = LANGS.find((l) => l.code === lang) ?? LANGS[0];
  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;
  document.documentElement.dataset.lang = lang;
}

i18n.use(initReactI18next).init({
  resources: { fa: { translation: fa }, en: { translation: en }, de: { translation: de } },
  lng: detectLang(),
  fallbackLng: 'fa',
  interpolation: { escapeValue: false },
  returnNull: false,
});

applyDocumentLang(i18n.language as LangCode);
i18n.on('languageChanged', (l: string) => applyDocumentLang(l as LangCode));

export default i18n;
