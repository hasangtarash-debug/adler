import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { goTo } from '../../hooks/useRoute';
import { useSound } from '../../hooks/useSound';

export default function Hero() {
  const { t } = useTranslation();
  const { ping } = useSound();
  const ref = useRef<HTMLElement>(null);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#120d0a] text-[#f6e7cf]">
      <div className="hero-bg absolute inset-0" aria-hidden="true">
        <img
          src={`${import.meta.env.BASE_URL}assets/logo.webp`}
          alt=""
          width={420}
          height={420}
          fetchPriority="high"
          decoding="async"
          className="hero-logo"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0807]/75 via-[#120d0a]/35 to-[#0b0807]" />
      <div className="vignette" />

      <div className="container-x relative z-10 flex flex-col items-center pb-24 pt-32 text-center">
        <p className="eyebrow justify-center text-gold-400">{t('hero.kicker')}</p>

        <h1 className="display mt-6 text-4xl font-black leading-[1.1] sm:text-6xl lg:text-7xl">
          <span className="block">{t('hero.titleA')}</span>
          <span className="gold-text mt-2 block">{t('hero.titleB')}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-8 text-[#e7d5bc]/85 sm:text-lg">{t('hero.sub')}</p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <button
            type="button"
            className="btn-primary w-full sm:w-auto"
            onClick={() => { ping(720, 0.16); goTo('placement'); }}
          >
            {t('hero.ctaA')}
          </button>
          <button
            type="button"
            className="btn-gold w-full sm:w-auto"
            onClick={() => { ping(520, 0.16); goTo('levels'); }}
          >
            {t('hero.ctaB')}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => goTo('story')}
        aria-label={t('hero.scroll')}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-widest text-[#e7d5bc]/70 transition hover:text-gold-400"
      >
        <span>{t('hero.scroll')}</span>
        <span className="animate-floaty inline-flex h-9 w-6 items-start justify-center rounded-full border border-current pt-1.5">
          <span className="block h-2 w-1 rounded-full bg-current" />
        </span>
      </button>
    </section>
  );
}
