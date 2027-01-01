import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { COURSES, type CourseId } from '../../config/levels.config';
import { submitToWeb3Forms } from '../../config/forms.config';
import { formatToman, pickLang } from '../../lib/format';
import { SITE, telHref, waHref } from '../../config/site.config';
import { useSound } from '../../hooks/useSound';

const CARD = '6219861990154543';
const CARD_FA = '۶۲۱۹۸۶۱۹۹۰۱۵۴۵۴۳';
const CARD_HOLDER = 'حسن سنگ‌تراش';

type Fields = {
  name: string;
  phone: string;
  email: string;
  course: string;
  slot: string;
  message: string;
  company: string; // honeypot
};

const SLOTS = ['evening', 'afternoon', 'any'] as const;

export default function Enroll() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { ping } = useSound();
  const [ticket, setTicket] = useState<string | null>(null);
  const [fail, setFail] = useState(false);
  const [copied, setCopied] = useState(false);

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('common.required')),
        phone: z.string().trim().regex(/^[0-9+\-\s]{7,}$/, t('common.phone')),
        email: z.string().trim().email(t('common.email')).or(z.literal('')),
        course: z.string().min(1, t('common.required')),
        slot: z.string(),
        message: z.string().trim().optional(),
        company: z.string().optional(),
      }),
    [t],
  );

  const { register, handleSubmit, reset, formState } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', email: '', course: 'A1', slot: 'evening', message: '', company: '' },
  });

  async function copyCard() {
    try {
      await navigator.clipboard.writeText(CARD);
      setCopied(true);
      ping(880, 0.15);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function onSubmit(values: Fields) {
    setFail(false);
    if (values.company) return;
    const courseTitle = COURSES.find((c) => c.id === values.course);
    const res = await submitToWeb3Forms({
      subject: `Enrollment — ${values.course}`,
      name: values.name,
      phone: values.phone,
      email: values.email || '-',
      level: values.course,
      course: courseTitle ? pickLang(courseTitle.title, 'en') : values.course,
      slot: values.slot,
      message: values.message || '-',
      language: lang,
      page: 'enroll',
    });
    if (res.ok) {
      setTicket(`ED-${Date.now().toString(36).toUpperCase().slice(-6)}`);
      reset();
      ping(880, 0.2);
    } else {
      setFail(true);
      ping(220, 0.2);
    }
  }

  const err = (k: keyof Fields) => formState.errors[k]?.message as string | undefined;
  const field = 'w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 text-sm outline-none focus:border-gold-500';

  return (
    <div id="enroll" className="relative pt-28">
      {/* هدر صفحه */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">{t('enroll.kicker')}</p>
            <h1 className="display mt-3 text-4xl font-black leading-tight sm:text-5xl">{t('enroll.title')}</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-[color:var(--muted)]">{t('enroll.sub')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#form" className="rounded-full bg-flag-red px-6 py-3 text-sm font-bold text-white transition hover:opacity-90">
                {t('enroll.ctaForm')}
              </a>
              <a href={telHref(SITE.phones[0].number)} dir="ltr" className="rounded-full border border-[color:var(--line)] px-6 py-3 text-sm font-semibold transition hover:border-gold-500">
                {SITE.phones[0].number}
              </a>
            </div>
          </div>
          <Reveal>
            <img
              src={`${import.meta.env.BASE_URL}assets/hero-knight.webp`}
              alt=""
              loading="eager"
              fetchPriority="high"
              className="mx-auto w-full max-w-md drop-shadow-2xl"
            />
          </Reveal>
        </div>
      </section>

      {/* شهریه و کتاب‌ها */}
      <section className="bg-[var(--bg-2)] py-20">
        <div className="container-x">
          <SectionHead kicker={t('enroll.feesKicker')} title={t('enroll.feesTitle')} sub={t('enroll.feesSub')} />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.05}>
                <article className="panel flex h-full flex-col p-6" style={{ borderColor: `${c.color}55` }}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="display text-3xl font-black" style={{ color: c.color }}>{c.cefr}</span>
                      <h3 className="display mt-1 text-base font-bold">{pickLang(c.title, lang)}</h3>
                    </div>
                    <span className="rounded-full border border-[color:var(--line)] px-3 py-1 text-[11px] font-semibold">{c.id}</span>
                  </div>

                  <dl className="mt-5 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[color:var(--muted)]">{t('enroll.sessions')}</dt>
                      <dd className="font-medium">{c.sessions} × {c.minutes}′</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[color:var(--muted)]">{t('enroll.duration')}</dt>
                      <dd className="font-medium">{pickLang(c.duration, lang)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-[color:var(--muted)]">{t('enroll.fee')}</dt>
                      <dd className="font-bold text-gold-500">{formatToman(c.fee, lang)} {t('enroll.toman')}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 border-t border-[color:var(--line)] pt-4">
                    <p className="eyebrow !text-[10px]">{t('enroll.books')}</p>
                    <ul className="mt-2 space-y-1.5">
                      {c.books.map((b) => (
                        <li key={b.name} className="text-xs leading-6">
                          <span className="font-semibold" dir="ltr">{b.de}</span>
                          <span className="text-[color:var(--muted)]"> — {pickLang(b.note, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* پرداخت و برنامه */}
      <section className="py-20">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="panel p-7">
            <h2 className="display text-xl font-bold">{t('enroll.payTitle')}</h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{t('enroll.paySub')}</p>

            <div className="mt-6 rounded-2xl border border-gold-500/40 bg-gold-500/5 p-5">
              <p className="eyebrow !text-[10px]">{t('enroll.cardLabel')}</p>
              <p dir="ltr" className="mt-2 font-mono text-xl font-bold tracking-widest text-gold-500 sm:text-2xl">
                {lang === 'fa' ? CARD_FA : CARD.replace(/(\d{4})(?=\d)/g, '$1 ')}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[color:var(--muted)]">
                <span>{t('enroll.cardHolder')}: <b className="text-[color:var(--fg)]">{CARD_HOLDER}</b></span>
                <span>{t('enroll.bank')}: <b className="text-[color:var(--fg)]">{t('enroll.bankName')}</b></span>
              </div>
              <button
                type="button"
                onClick={copyCard}
                className="mt-5 rounded-full border border-[color:var(--line)] px-5 py-2.5 text-xs font-semibold transition hover:border-gold-500"
              >
                {copied ? t('enroll.copied') : t('enroll.copyCard')}
              </button>
            </div>

            <p className="mt-5 text-xs leading-6 text-[color:var(--muted)]">{t('enroll.payNote')}</p>
          </Reveal>

          <Reveal delay={0.06} className="panel p-7">
            <h2 className="display text-xl font-bold">{t('enroll.scheduleTitle')}</h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{t('enroll.scheduleSub')}</p>

            <ul className="mt-6 space-y-4">
              <li className="rounded-2xl border border-[color:var(--line)] p-4">
                <p className="text-sm font-bold text-gold-500">{t('enroll.slotEvening')}</p>
                <p className="mt-1 text-sm leading-7 text-[color:var(--muted)]">{t('enroll.slotEveningDesc')}</p>
              </li>
              <li className="rounded-2xl border border-[color:var(--line)] p-4">
                <p className="text-sm font-bold text-gold-500">{t('enroll.slotAfternoon')}</p>
                <p className="mt-1 text-sm leading-7 text-[color:var(--muted)]">{t('enroll.slotAfternoonDesc')}</p>
              </li>
            </ul>

            <a
              href={waHref(SITE.whatsapp[0], t('enroll.waText'))}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-5 py-2.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/25"
            >
              WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      {/* فرم ثبت‌نام */}
      <section id="form" className="bg-[var(--bg-2)] py-20">
        <div className="container-x">
          <SectionHead kicker={t('enroll.formKicker')} title={t('enroll.formTitle')} sub={t('enroll.formSub')} />

          <Reveal className="panel mx-auto max-w-3xl p-6 sm:p-8">
            {ticket ? (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
                <p className="text-lg font-bold text-emerald-400">{t('common.success')}</p>
                <p className="mt-3 text-sm text-[color:var(--muted)]">
                  {t('contact.ticket')}: <span dir="ltr" className="font-mono font-semibold text-gold-500">{ticket}</span>
                </p>
                <button
                  onClick={() => { setTicket(null); setFail(false); }}
                  className="mt-6 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold transition hover:border-gold-500"
                >
                  {t('common.submitAnother')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
                <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('company')} />

                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.name')}</label>
                  <input className={field} {...register('name')} />
                  {err('name') && <p className="mt-1 text-xs text-flag-red">{err('name')}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.phone')}</label>
                  <input className={field} dir="ltr" {...register('phone')} />
                  {err('phone') && <p className="mt-1 text-xs text-flag-red">{err('phone')}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.email')}</label>
                  <input className={field} dir="ltr" {...register('email')} />
                  {err('email') && <p className="mt-1 text-xs text-flag-red">{err('email')}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('enroll.formCourse')}</label>
                  <select className={field} {...register('course')}>
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.id}>{c.id} — {pickLang(c.title, lang)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('enroll.formSlot')}</label>
                  <select className={field} {...register('slot')}>
                    {SLOTS.map((s) => (
                      <option key={s} value={s}>{t(`enroll.slots.${s}`)}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('enroll.formMessage')}</label>
                  <textarea rows={4} className={`${field} resize-y`} {...register('message')} />
                </div>

                {fail && <p className="sm:col-span-2 text-sm text-flag-red">{t('common.error')}</p>}

                <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-6 text-[color:var(--muted)]">{t('contact.privacy')}</p>
                  <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className="rounded-full bg-flag-red px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                  >
                    {formState.isSubmitting ? t('common.sending') : t('enroll.formSubmit')}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
