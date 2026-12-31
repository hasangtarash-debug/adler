import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { goTo, sectionHref, useRoute } from '../../hooks/useRoute';
import { useBodyLock } from '../../hooks/useMisc';
import { useAudio } from '../../lib/audio';
import { SITE } from '../../config/site.config';
import { cn } from '../../lib/cn';
import LangSwitcher from '../ui/LangSwitcher';
import { SoundToggle, ThemeToggle } from '../ui/Toggles';

const LINKS = ['levels', 'grammar', 'osd', 'placement', 'consult', 'teachers', 'faq', 'blog', 'contact'] as const;
const MENU = ['story', 'levels', 'grammar', 'osd', 'placement', 'consult', 'teachers', 'testimonials', 'faq', 'blog', 'newsletter', 'contact'] as const;

export default function Nav() {
  const { t, i18n } = useTranslation();
  const brand = i18n.language === 'fa' ? SITE.nameFa : SITE.name;
  const { soundOn, toggleSound } = useAudio();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useBodyLock(open);
  const route = useRoute();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    goTo(id);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => { e.preventDefault(); go('top'); }}
            className="display flex items-center gap-2 text-xl font-black tracking-tight"
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/logo.webp`}
              alt={brand}
              className="h-9 w-9 rounded-full object-cover ring-1 ring-[var(--card-line)]"
            />
            <span>{brand}</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={t('nav.menu')}>
            {LINKS.map((id) => (
              <a
                key={id}
                href={sectionHref(id)}
                onClick={(e) => { e.preventDefault(); go(id); }}
                className={cn(
                  'rounded-full px-3 py-2 text-[13px] font-semibold transition-colors hover:bg-[var(--card)] hover:text-[var(--fg)]',
                  route === id ? 'text-[var(--fg)]' : 'text-[var(--muted)]',
                )}
              >
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitcher />
            <ThemeToggle />
            <SoundToggle on={soundOn} onToggle={toggleSound} />
            <button
              type="button"
              className="icon-btn lg:hidden"
              aria-label={open ? t('nav.close') : t('nav.menu')}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* کشوی موبایل */}
      <div
        className={cn(
          'fixed inset-0 z-40 transition-opacity duration-300 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <aside
          className={cn(
            'glass absolute bottom-0 top-0 w-[86%] max-w-sm overflow-y-auto p-6 pt-24 transition-transform duration-500 ease-silk',
            'end-0',
            open ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full',
          )}
        >
          <p className="eyebrow">{t('nav.menu')}</p>
          <nav className="mt-6 flex flex-col" aria-label={t('nav.menu')}>
            {MENU.map((id, i) => (
              <a
                key={id}
                href={sectionHref(id)}
                onClick={(e) => { e.preventDefault(); go(id); }}
                className={cn(
                  'display border-b border-[var(--line)] py-4 text-lg font-bold transition-colors hover:text-gold-500',
                  route === id && 'text-flag-red',
                )}
              >
                <span className="kicker-num me-3 text-xs">{String(i + 1).padStart(2, '0')}</span>
                {t(`nav.${id}`)}
              </a>
            ))}
          </nav>
          <button type="button" className="btn-primary mt-8 w-full" onClick={() => go('placement')}>
            {t('common.start')}
          </button>
        </aside>
      </div>
    </>
  );
}
