import { useState } from 'react';
import { useTranslation } from 'react-i18next';

type Act = { n: string; title: string; text: string };

export default function Story() {
  const { t } = useTranslation();
  const acts = t('story.acts', { returnObjects: true }) as Act[];
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="story" className="relative mx-auto max-w-6xl px-6 py-24">
      <p className="eyebrow text-gold-500">{t('story.kicker')}</p>
      <h2 className="display mt-3 text-3xl md:text-5xl">{t('story.title')}</h2>
      <p className="mt-4 max-w-2xl text-[color:var(--muted)]">{t('story.sub')}</p>

      <div className="mt-12 space-y-4">
        {acts.map((a, i) => {
          const isOpen = open === i;
          return (
            <article key={i} className={`panel overflow-hidden transition-all ${isOpen ? 'ring-1 ring-gold-500/50' : ''}`}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-5 p-6 text-start md:p-8"
              >
                <span className="kicker-num grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold-500/50 text-lg text-gold-500">
                  {a.n}
                </span>
                <span className="display flex-1 text-xl md:text-3xl">{a.title}</span>
                <span className={`text-2xl text-gold-500 transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
              </button>
              {isOpen && (
                <div className="border-t border-[color:var(--card-line)] px-6 pb-8 pt-5 md:px-8 md:ps-28">
                  <p className="text-lg leading-9 text-[color:var(--muted)]">{a.text}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
