import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { APPLICATION_DOCUMENTS, APPLICATION_TIMELINE, STUDY_PATHS, MONEY_FACTS, type Tri } from '../../data/consult';
import { pickLang } from '../../lib/format';
import { scrollToId } from '../../hooks/useLenis';

const L = {
  docs: { fa: 'مدارک مورد نیاز', en: 'Required documents', de: 'Erforderliche Unterlagen' },
  timeline: { fa: 'زمان‌بندی سالانه', en: 'Yearly timeline', de: 'Jahreszeitplan' },
  req: { fa: 'الزامی', en: 'Required', de: 'Pflicht' },
  opt: { fa: 'اختیاری', en: 'Optional', de: 'Optional' },
} satisfies Record<string, Tri>;

export default function Consult() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const steps = t('consult.steps', { returnObjects: true }) as { n: string; title: string; text: string }[];

  return (
    <section id="consult" className="relative py-24">
      <div className="container-x">
        <SectionHead kicker={t('consult.kicker')} title={t('consult.title')} sub={t('consult.sub')} />

        {/* هفت قدم */}
        <Reveal>
          <h3 className="display mb-6 text-xl font-bold sm:text-2xl">{t('consult.stepsTitle')}</h3>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.04} className="panel flex flex-col gap-2 p-6">
              <span className="kicker-num">{s.n}</span>
              <h4 className="text-lg font-bold">{s.title}</h4>
              <p className="text-sm leading-7 text-[color:var(--muted)]">{s.text}</p>
            </Reveal>
          ))}
          <Reveal delay={steps.length * 0.04} className="panel flex flex-col justify-between gap-4 border-flag-red/40 p-6">
            <p className="text-sm leading-7 text-[color:var(--muted)]">{t('consult.costNote')}</p>
            <button onClick={() => scrollToId('contact')} className="rounded-full bg-flag-red px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">
              {t('consult.cta')}
            </button>
          </Reveal>
        </div>

        {/* مدارک */}
        <Reveal className="mt-16">
          <h3 className="display mb-6 text-xl font-bold sm:text-2xl">{pickLang(L.docs, lang)}</h3>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-2">
          {APPLICATION_DOCUMENTS.map((d, i) => (
            <Reveal key={d.id} delay={(i % 4) * 0.04} className="panel flex items-start gap-4 p-5">
              <span className={`mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold ${d.required ? 'bg-flag-red text-white' : 'bg-[var(--bg-2)] text-[color:var(--muted)]'}`}>
                {d.required ? '✓' : '·'}
              </span>
              <div>
                <p className="font-semibold">
                  {pickLang(d.title, lang)}
                  <span className="ms-2 text-xs font-normal text-[color:var(--muted)]">{pickLang(d.required ? L.req : L.opt, lang)}</span>
                </p>
                <p className="mt-1 text-sm leading-7 text-[color:var(--muted)]">{pickLang(d.note, lang)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* زمان‌بندی */}
        <Reveal className="mt-16">
          <h3 className="display mb-6 text-xl font-bold sm:text-2xl">{pickLang(L.timeline, lang)}</h3>
        </Reveal>
        <div className="relative border-s-2 border-[var(--line)] ps-6">
          {APPLICATION_TIMELINE.map((tl, i) => (
            <Reveal key={i} delay={i * 0.03} className="relative pb-8 last:pb-0">
              <span className="absolute -start-[31px] top-1 h-3 w-3 rounded-full bg-gold-500 ring-4 ring-[var(--bg-1,#0d0d0c)]" />
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-500">{tl.month}</p>
              <h4 className="mt-1 font-bold">{pickLang(tl.title, lang)}</h4>
              <p className="mt-1 text-sm leading-7 text-[color:var(--muted)]">{pickLang(tl.text, lang)}</p>
            </Reveal>
          ))}
        </div>

        {/* مسیرها */}
        <Reveal className="mt-16">
          <h3 className="display mb-6 text-xl font-bold sm:text-2xl">{t('consult.univTitle')}</h3>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {STUDY_PATHS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05} className="panel p-6">
              <h4 className="text-lg font-bold text-gold-500">{pickLang(p.title, lang)}</h4>
              <p className="mt-2 text-sm leading-7">{pickLang(p.desc, lang)}</p>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{pickLang(p.note, lang)}</p>
            </Reveal>
          ))}
        </div>

        {/* هزینه‌ها */}
        <Reveal className="mt-16">
          <h3 className="display mb-2 text-xl font-bold sm:text-2xl">{t('consult.costTitle')}</h3>
          <p className="mb-6 max-w-2xl text-sm leading-7 text-[color:var(--muted)]">{t('consult.costNote')}</p>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MONEY_FACTS.map((m, i) => (
            <Reveal key={i} delay={(i % 3) * 0.05} className="panel flex items-baseline justify-between gap-4 p-5">
              <span className="text-sm leading-6 text-[color:var(--muted)]">{pickLang(m.label, lang)}</span>
              <span className="display font-bold" dir={lang === 'fa' ? 'rtl' : 'ltr'}>{m.value}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
