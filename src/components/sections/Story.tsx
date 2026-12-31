import { useTranslation } from 'react-i18next';
import Reveal from '../ui/Reveal';
import { faDigits } from '../../lib/format';

export default function Story() {
  const { t } = useTranslation();
  const acts = t('story.acts', { returnObjects: true }) as { n: string; title: string; text: string }[];
  return (
    <section id="story" className="relative overflow-hidden bg-[var(--bg)] py-28 sm:py-36">
      <div className="pointer-events-none absolute -start-32 top-20 h-72 w-72 rounded-full bg-flag-red/10 blur-3xl" />
      <div className="container-x relative">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className="eyebrow">{t('story.kicker')}</p>
            <h2 className="display mt-3 text-3xl font-black leading-tight sm:text-5xl">{t('story.title')}</h2>
            <p className="mt-4 text-[var(--muted)] sm:text-lg">{t('story.sub')}</p>
          </Reveal>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2">
          {acts.map((a, i) => (
            <Reveal key={a.n} delay={(i % 2) * 0.08} className={i % 3 === 0 ? 'md:col-span-2' : ''}>
              <article className="panel group relative h-full overflow-hidden p-7 transition-colors hover:border-gold-500/40 sm:p-9">
                <span className="kicker-num absolute end-6 top-5 text-4xl opacity-25 transition group-hover:opacity-60 sm:text-5xl">{faDigits(a.n)}</span>
                <div className="mb-4 h-1 w-10 bg-gradient-to-r from-flag-red to-gold-500" />
                <h3 className="display relative text-xl font-bold sm:text-2xl">{a.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">{a.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
