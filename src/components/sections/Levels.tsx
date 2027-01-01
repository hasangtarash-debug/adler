import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { COURSES } from '../../config/levels.config';
import { formatToman, pickLang } from '../../lib/format';
import { goTo } from '../../hooks/useRoute';

export default function Levels() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <section id="levels" className="relative bg-[var(--bg-2)] py-28 sm:py-36">
      <div className="container-x">
        <SectionHead kicker={t('levels.kicker')} title={t('levels.title')} sub={t('levels.sub')} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((lv, i) => (
            <Reveal key={lv.id} delay={i * 0.05}>
              <article
                className="panel group relative flex h-full flex-col overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1"
                style={{ borderColor: `${lv.color}55` }}
              >
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${lv.color}, ${lv.glow})` }} />
                <div className="pointer-events-none absolute -end-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-50" style={{ background: lv.color }} />

                <span className="display text-4xl font-black" style={{ color: lv.color }}>{lv.cefr}</span>
                <h3 className="display mt-2 text-lg font-bold leading-snug">{pickLang(lv.title, lang)}</h3>

                <dl className="mt-5 space-y-3 text-xs">
                  <div>
                    <dt className="eyebrow !text-[10px]">{t('levels.duration')}</dt>
                    <dd className="mt-1 font-medium">{pickLang(lv.duration, lang)} · {lv.sessions} × {lv.minutes}′</dd>
                  </div>
                  <div>
                    <dt className="eyebrow !text-[10px]">{t('levels.monster')}</dt>
                    <dd className="mt-1 font-medium" style={{ color: lv.color }}>{pickLang(lv.monsterName, lang)}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow !text-[10px]">{t('levels.fee')}</dt>
                    <dd className="mt-1 font-medium">{formatToman(lv.fee, lang)} {t('levels.toman')}</dd>
                  </div>
                </dl>

                <p className="mt-4 flex-1 text-sm leading-7 text-[var(--muted)]">{pickLang(lv.desc, lang)}</p>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href="#/grammar"
                    onClick={(e) => { e.preventDefault(); goTo('grammar'); }}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:text-gold-500"
                  >
                    {t('levels.enter')}
                    <span aria-hidden>→</span>
                  </a>
                  <a
                    href="#/enroll"
                    onClick={(e) => { e.preventDefault(); goTo('enroll'); }}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-flag-red transition-colors hover:text-gold-500"
                  >
                    {t('levels.enroll')}
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
