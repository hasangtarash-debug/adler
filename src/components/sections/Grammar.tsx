import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Reveal from '../ui/Reveal';
import SectionHead from '../ui/SectionHead';
import { GRAMMAR, type GrammarTopic } from '../../data/grammar';
import { LEVELS } from '../../config/levels.config';
import { pickLang } from '../../lib/format';
import { useSound } from '../../hooks/useSound';

function TopicCard({ topic, lang, t }: { topic: GrammarTopic; lang: string; t: (k: string) => string }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const { ping } = useSound();
  const ex = topic.exercise;

  return (
    <article className="panel overflow-hidden">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-start gap-4 p-5 text-start">
        <span className="kicker-num mt-1 shrink-0">{topic.level}</span>
        <span className="min-w-0 flex-1">
          <span className="display block text-lg leading-snug">{pickLang(topic.title, lang)}</span>
          <span className="mt-1 block text-sm text-[color:var(--muted)]">{pickLang(topic.summary, lang)}</span>
        </span>
        <span className={`mt-1 text-gold-500 transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="border-t border-[color:var(--line)] px-5 pb-6 pt-5">
          <p className="text-sm leading-8 text-[color:var(--muted)]">{pickLang(topic.explanation, lang)}</p>

          <div className="mt-5 space-y-2">
            {topic.examples.map((e, i) => (
              <div key={i} className="rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-2)] p-3">
                <div className="font-semibold" dir="ltr">{e.german}</div>
                <div className="mt-1 text-sm text-[color:var(--muted)]" dir="ltr">{pickLang(e, lang)}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-dashed border-gold-500/40 p-4">
            <div className="eyebrow text-gold-500">{t('grammar.tip')}</div>
            <p className="mt-2 text-sm leading-7">{pickLang(topic.tip, lang)}</p>
          </div>

          <div className="mt-5 rounded-xl border border-[color:var(--line)] p-4" dir="ltr">
            <div className="eyebrow text-flag-red">{t('grammar.exercise')}</div>
            <p className="mt-2 font-semibold">{pickLang(ex.prompt, lang)}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {ex.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => { setPicked(i); ping(i === ex.answer ? 880 : 220, 0.16); }}
                  className={`rounded-lg border px-3 py-2 text-start text-sm transition-colors ${
                    picked !== null && i === ex.answer
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : picked === i
                        ? 'border-flag-red bg-flag-red/10'
                        : 'border-[color:var(--line)] hover:border-gold-500/60'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {picked !== null && (
              <p className={`mt-3 text-sm ${picked === ex.answer ? 'text-emerald-500' : 'text-flag-red'}`} dir="auto">
                {picked === ex.answer ? t('grammar.correct') : `${t('grammar.wrong')} ${ex.options[ex.answer]}`}
                <span className="mt-1 block text-[color:var(--muted)]">
                  {t('grammar.explain')}: {pickLang(ex.explain, lang)}
                </span>
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export default function Grammar() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [q, setQ] = useState('');
  const [level, setLevel] = useState('all');

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return GRAMMAR.filter((g) => {
      if (level !== 'all' && g.level !== level) return false;
      if (!needle) return true;
      return [g.title, g.summary, g.explanation].some((tr) =>
        Object.values(tr).some((v) => v.toLowerCase().includes(needle)),
      );
    });
  }, [q, level]);

  return (
    <section id="grammar" className="container-x py-24">
      <SectionHead kicker={t('grammar.kicker')} title={t('grammar.title')} sub={t('grammar.sub')} />

      <Reveal>
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('grammar.search')}
            className="w-full max-w-md rounded-xl border border-[color:var(--line)] bg-transparent px-4 py-3 text-sm outline-none focus:border-gold-500"
          />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setLevel('all')}
              className={`rounded-full border px-4 py-1.5 text-xs ${level === 'all' ? 'border-flag-red bg-flag-red text-white' : 'border-[color:var(--line)]'}`}
            >
              {t('grammar.all')}
            </button>
            {LEVELS.map((l) => (
              <button
                key={l.id}
                onClick={() => setLevel(l.id)}
                className={`rounded-full border px-4 py-1.5 text-xs ${level === l.id ? 'border-flag-red bg-flag-red text-white' : 'border-[color:var(--line)]'}`}
              >
                {l.id}
              </button>
            ))}
            <span className="self-center text-xs text-[color:var(--muted)]">
              {list.length} {t('grammar.count')}
            </span>
          </div>
        </div>
      </Reveal>

      {list.length === 0 ? (
        <p className="panel p-8 text-center text-sm text-[color:var(--muted)]">{t('grammar.empty')}</p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {list.map((g, i) => (
            <Reveal key={g.id} delay={(i % 6) * 0.04}>
              <TopicCard topic={g} lang={lang} t={t} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
