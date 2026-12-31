import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { TEACHERS } from '../../data/teachers';
import { pickLang, num } from '../../lib/format';

const FLAG: Record<string, string> = {
  black: 'bg-[#1D1D1B] text-white',
  red: 'bg-flag-red text-white',
  gold: 'bg-gold-500 text-[#1D1D1B]',
};

export default function Teachers() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <section id="teachers" className="relative py-24">
      <div className="container-x">
        <SectionHead kicker={t('teachers.kicker')} title={t('teachers.title')} sub={t('teachers.sub')} />
        <div className="grid gap-5 md:grid-cols-3">
          {TEACHERS.map((tc, i) => (
            <Reveal key={tc.id} delay={i * 0.08} className="panel overflow-hidden">
              <div className={`flex items-center justify-between px-6 py-5 ${FLAG[tc.flag] ?? FLAG.black}`}>
                <span className="display text-3xl font-black tracking-wider">{tc.initials}</span>
                <span className="h-8 w-12 rounded-sm bg-gradient-to-b from-transparent via-transparent" aria-hidden>
                  <span className="block h-2.5 bg-[#1D1D1B]" />
                  <span className="block h-3 bg-flag-red" />
                  <span className="block h-2.5 bg-gold-500" />
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{pickLang(tc.name, lang)}</h3>
                <p className="mt-1 text-sm text-gold-500">{pickLang(tc.role, lang)}</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex gap-2">
                    <dt className="text-[color:var(--muted)]">{t('teachers.exp')}:</dt>
                    <dd>{num(tc.exp, lang)}</dd>
                  </div>
                  <div>
                    <dt className="text-[color:var(--muted)]">{t('teachers.spec')}:</dt>
                    <dd className="mt-1 leading-7">{pickLang(tc.spec, lang)}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-flag-red/10 p-6">
        <p className="max-w-xl text-sm text-[color:var(--muted)]">{t('teachers.cta', { defaultValue: 'یک جلسه‌ی آزمایشی و تعیین سطح رایگان با استاد خودتان رزرو کنید.' })}</p>
        <a href="#contact" className="btn btn-primary">{t('nav.contact')}</a>
      </div>
    </section>
  );
}
