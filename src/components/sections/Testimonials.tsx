import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { TESTIMONIALS } from '../../data/testimonials';
import { pickLang } from '../../lib/format';

const BAR: Record<string, string> = { black: 'bg-[#1D1D1B]', red: 'bg-flag-red', gold: 'bg-gold-500' };

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <section id="testimonials" className="relative py-24">
      <div className="container-x">
        <SectionHead kicker={t('testimonials.kicker')} title={t('testimonials.title')} sub={t('testimonials.sub')} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((tm, i) => (
            <Reveal key={tm.id} delay={(i % 3) * 0.07} className="panel flex flex-col p-6">
              <span className={`-mt-6 mb-5 block h-1 w-16 rounded-b ${BAR[tm.flag] ?? BAR.black}`} />
              <p className="text-4xl leading-none text-gold-500" aria-hidden>”</p>
              <p className="mt-2 flex-1 text-sm leading-8">{pickLang(tm.text, lang)}</p>
              <div className="mt-6 border-t border-[var(--line)] pt-4">
                <p className="font-bold">{tm.name}</p>
                <p className="mt-0.5 text-xs text-[color:var(--muted)]">{pickLang(tm.city, lang)}</p>
                <p className="mt-2 text-xs">
                  <span className="text-[color:var(--muted)]">{t('testimonials.level')}: </span>
                  <span className="font-semibold text-gold-500" dir="ltr">{tm.level}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
