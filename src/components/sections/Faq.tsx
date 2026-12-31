import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { FAQ } from '../../data/faq';
import { pickLang } from '../../lib/format';

export default function Faq() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="container-x max-w-4xl">
        <SectionHead kicker={t('faq.kicker')} title={t('faq.title')} sub={t('faq.sub')} />
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 0.03}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-start"
                >
                  <span className="font-semibold leading-7">{pickLang(item.q, lang)}</span>
                  <span className={`grid h-7 w-7 flex-none place-items-center rounded-full border border-[var(--line)] text-gold-500 transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="overflow-hidden text-sm leading-8 text-[color:var(--muted)]">{pickLang(item.a, lang)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
