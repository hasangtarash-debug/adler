import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Reveal from '../ui/Reveal';
import { submitToWeb3Forms } from '../../config/forms.config';
import { useSound } from '../../hooks/useSound';

export default function Newsletter() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { ping } = useSound();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState('error');
      return;
    }
    setState('sending');
    const res = await submitToWeb3Forms({
      subject: 'Newsletter',
      email,
      type: 'newsletter',
      language: lang,
    });
    setState(res.ok ? 'done' : 'error');
    if (res.ok) ping(880, 0.18);
  }

  return (
    <section id="newsletter" className="relative py-16">
      <div className="container-x">
        <Reveal className="panel relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <span className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-flag-red/20 blur-3xl" aria-hidden />
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow">{t('newsletter.kicker')}</p>
              <h2 className="display mt-3 text-2xl font-bold sm:text-3xl">{t('newsletter.title')}</h2>
              <p className="mt-3 max-w-md text-sm leading-8 text-[color:var(--muted)]">{t('newsletter.sub')}</p>
            </div>
            {state === 'done' ? (
              <p className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm leading-7 text-emerald-400">
                {t('newsletter.thanks')}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row" noValidate>
                <label className="sr-only" htmlFor="nl-email">{t('newsletter.placeholder')}</label>
                <input
                  id="nl-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
                  placeholder={t('newsletter.placeholder')}
                  className="w-full rounded-full border border-[var(--line)] bg-transparent px-5 py-3.5 text-sm outline-none focus:border-gold-500"
                />
                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="flex-none rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold text-[#1D1D1B] transition hover:brightness-95 disabled:opacity-60"
                >
                  {state === 'sending' ? t('common.sending') : t('newsletter.cta')}
                </button>
                {state === 'error' && (
                  <p className="text-xs text-flag-red sm:absolute sm:mt-16">{t('common.error')}</p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
