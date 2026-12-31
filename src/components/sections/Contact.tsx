import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { SITE, telHref, waHref } from '../../config/site.config';
import { submitToWeb3Forms } from '../../config/forms.config';
import { useSound } from '../../hooks/useSound';

type Fields = {
  name: string;
  email: string;
  phone: string;
  level: string;
  subject: string;
  message: string;
  company: string; // honeypot
};

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'none'] as const;

export default function Contact() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { ping } = useSound();
  const [ticket, setTicket] = useState<string | null>(null);
  const [fail, setFail] = useState(false);

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('common.required')),
        email: z.string().trim().email(t('common.email')),
        phone: z.string().trim().regex(/^[0-9+\-\s]{7,}$/, t('common.phone')).or(z.literal('')),
        level: z.string(),
        subject: z.string().trim().min(2, t('common.required')),
        message: z.string().trim().min(10, t('common.required')),
        company: z.string().optional(),
      }),
    [t],
  );

  const { register, handleSubmit, reset, formState } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '', level: 'none', subject: '', message: '', company: '' },
  });

  async function onSubmit(values: Fields) {
    setFail(false);
    if (values.company) return; // honeypot filled → silently drop
    const res = await submitToWeb3Forms({
      subject: `Contact — ${values.subject}`,
      name: values.name,
      email: values.email,
      phone: values.phone || '-',
      level: values.level,
      message: values.message,
      language: lang,
      page: 'contact',
    });
    if (res.ok) {
      const code = `ED-${Date.now().toString(36).toUpperCase().slice(-6)}`;
      setTicket(code);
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
    <section id="contact" className="relative py-24">
      <div className="container-x">
        <SectionHead kicker={t('contact.kicker')} title={t('contact.title')} sub={t('contact.sub')} />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* ستون تماس */}
          <div className="flex flex-col gap-4">
            <Reveal className="panel p-6">
              <h3 className="text-sm font-bold text-gold-500">{t('contact.callTitle')}</h3>
              <ul className="mt-4 space-y-3">
                {SITE.phones.map((p) => (
                  <li key={p.number} className="flex items-center justify-between gap-3">
                    <span className="text-sm text-[color:var(--muted)]">{lang === 'de' ? p.labelDe : lang === 'en' ? p.labelEn : p.label}</span>
                    <a href={telHref(p.number)} dir="ltr" className="font-semibold tracking-wide transition hover:text-gold-500">
                      {p.number}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.06} className="panel p-6">
              <h3 className="text-sm font-bold text-gold-500">{t('contact.waTitle')}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {SITE.whatsapp.map((w) => (
                  <a
                    key={w}
                    href={waHref(w, t('contact.waText'))}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/25"
                  >
                    WhatsApp
                  </a>
                ))}
              </div>
              <a href={`mailto:${SITE.email}`} dir="ltr" className="mt-4 block text-sm text-[color:var(--muted)] transition hover:text-gold-500">
                {SITE.email}
              </a>
            </Reveal>
          </div>

          {/* فرم */}
          <Reveal delay={0.1} className="panel p-6 sm:p-8">
            <h3 className="display mb-6 text-xl font-bold">{t('contact.formTitle')}</h3>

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
                {/* honeypot */}
                <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('company')} />

                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.name')}</label>
                  <input className={field} {...register('name')} />
                  {err('name') && <p className="mt-1 text-xs text-flag-red">{err('name')}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.email')}</label>
                  <input className={field} dir="ltr" {...register('email')} />
                  {err('email') && <p className="mt-1 text-xs text-flag-red">{err('email')}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.phone')}</label>
                  <input className={field} dir="ltr" {...register('phone')} />
                  {err('phone') && <p className="mt-1 text-xs text-flag-red">{err('phone')}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.levelLabel')}</label>
                  <select className={field} {...register('level')}>
                    {LEVELS.map((l) => (
                      <option key={l} value={l}>{t(`contact.levelLevels.${l}`)}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.subject')}</label>
                  <input className={field} {...register('subject')} />
                  {err('subject') && <p className="mt-1 text-xs text-flag-red">{err('subject')}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-[color:var(--muted)]">{t('contact.message')}</label>
                  <textarea rows={5} className={`${field} resize-y`} {...register('message')} />
                  {err('message') && <p className="mt-1 text-xs text-flag-red">{err('message')}</p>}
                </div>

                {fail && <p className="sm:col-span-2 text-sm text-flag-red">{t('common.error')}</p>}

                <div className="sm:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-6 text-[color:var(--muted)]">{t('contact.privacy')}</p>
                  <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className="rounded-full bg-flag-red px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                  >
                    {formState.isSubmitting ? t('common.sending') : t('common.submit')}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
