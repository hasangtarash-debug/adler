import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Reveal from '../ui/Reveal';
import SectionHead from '../ui/SectionHead';
import { PLACEMENT_QUESTIONS } from '../../data/placementTest';
import { LEVELS, type LevelId } from '../../config/levels.config';
import { pickLang } from '../../lib/format';
import { goTo } from '../../hooks/useRoute';

const ORDER: LevelId[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const TOTAL = 25;

export default function Placement() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const [started, setStarted] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const [current, setCurrent] = useState(PLACEMENT_QUESTIONS[0].id);
  const [picked, setPicked] = useState<number | null>(null);
  const [showExplain, setShowExplain] = useState(false);
  const [perLevel, setPerLevel] = useState<Record<string, { ok: number; total: number }>>({});
  const [done, setDone] = useState(false);

  const byId = useMemo(() => new Map(PLACEMENT_QUESTIONS.map((q) => [q.id, q])), []);
  const question = byId.get(current)!;

  function start() {
    setStarted(true);
    setAsked([]);
    setPicked(null);
    setShowExplain(false);
    setPerLevel({});
    setDone(false);
    setCurrent(PLACEMENT_QUESTIONS[0].id);
  }

  function pick(i: number) {
    if (showExplain) return;
    setPicked(i);
    setShowExplain(true);
    const ok = i === question.answer;
    setPerLevel((prev) => {
      const cur = prev[question.level] ?? { ok: 0, total: 0 };
      return { ...prev, [question.level]: { ok: cur.ok + (ok ? 1 : 0), total: cur.total + 1 } };
    });
  }

  function next() {
    const nextAsked = [...asked, question.id];
    setAsked(nextAsked);
    if (nextAsked.length >= TOTAL) {
      setDone(true);
      return;
    }
    setPicked(null);
    setShowExplain(false);

    const wasCorrect = picked === question.answer;
    let idx = ORDER.indexOf(question.level);
    if (wasCorrect && idx < ORDER.length - 1) idx += 1;
    if (!wasCorrect && idx > 0) idx -= 1;

    const prefer = ORDER[idx];
    const pool = PLACEMENT_QUESTIONS.filter((q) => q.level === prefer && !nextAsked.includes(q.id));
    const fallback = PLACEMENT_QUESTIONS.filter((q) => !nextAsked.includes(q.id));
    const chosen = pool[0] ?? fallback[0];
    if (chosen) setCurrent(chosen.id);
    else setDone(true);
  }

  const result: LevelId = useMemo(() => {
    let level: LevelId = 'A1';
    for (const l of ORDER) {
      const s = perLevel[l];
      if (s && s.total >= 1 && s.ok / s.total >= 0.6) level = l;
    }
    return level;
  }, [perLevel]);

  const progress = Math.round((asked.length / TOTAL) * 100);

  return (
    <section id="placement" className="container-x py-24">
      <SectionHead kicker={t('placement.kicker')} title={t('placement.title')} sub={t('placement.sub')} />

      <Reveal>
        <div className="panel mx-auto max-w-3xl p-6 md:p-10">
          {!started && (
            <div className="text-center">
              <div className="kicker-num">{TOTAL}</div>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-[color:var(--muted)]">{t('placement.sub')}</p>
              <button
                onClick={start}
                className="mt-6 rounded-full bg-flag-red px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                {t('placement.start')}
              </button>
            </div>
          )}

          {started && !done && (
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[color:var(--muted)]">
                <span>{t('placement.progress')}</span>
                <span>
                  {asked.length + 1} / {TOTAL}
                </span>
              </div>
              <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-[color:var(--line)]">
                <div className="h-full rounded-full bg-gold-500 transition-all" style={{ width: `${progress}%` }} />
              </div>

              <div className="kicker-num">{question.level}</div>
              <p className="display mt-2 text-2xl" dir="ltr">{question.prompt}</p>

              <div className="mt-6 grid gap-2">
                {question.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => pick(i)}
                    disabled={showExplain}
                    dir="ltr"
                    className={`rounded-xl border px-4 py-3 text-start text-sm transition-colors ${
                      showExplain && i === question.answer
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : showExplain && i === picked
                          ? 'border-flag-red bg-flag-red/10'
                          : 'border-[color:var(--line)] hover:border-gold-500/60'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {showExplain && (
                <div className="mt-5 rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-2)] p-4">
                  <div className={`text-sm font-semibold ${picked === question.answer ? 'text-emerald-500' : 'text-flag-red'}`}>
                    {picked === question.answer ? t('placement.correct') : t('placement.wrong')}
                  </div>
                  <p className="mt-2 text-sm leading-8 text-[color:var(--muted)]">{pickLang(question.explain, lang)}</p>
                  <button
                    onClick={next}
                    className="mt-4 rounded-full bg-flag-red px-6 py-2 text-sm font-semibold text-white"
                  >
                    {asked.length + 1 >= TOTAL ? t('placement.resultTitle') : t('common.next', 'ادامه')}
                  </button>
                </div>
              )}
            </div>
          )}

          {done && (
            <div className="text-center">
              <div className="eyebrow text-gold-500">{t('placement.resultTitle')}</div>
              <div className="display mt-2 text-6xl text-flag-red">{result}</div>
              <p className="mt-3 text-sm text-[color:var(--muted)]">{t('placement.resultSub')} <b>{t(`placement.levels.${result}`)}</b></p>
              <p className="mt-1 text-sm text-[color:var(--muted)]">{t(`placement.advice.${result}`)}</p>

              <div className="mx-auto mt-6 grid max-w-sm gap-1 text-sm">
                {ORDER.map((l) => {
                  const s = perLevel[l] ?? { ok: 0, total: 0 };
                  return (
                    <div key={l} className="flex justify-between border-b border-[color:var(--line)] py-1 last:border-0">
                      <span>{l}</span>
                      <span className="text-[color:var(--muted)]">
                        {s.ok} / {s.total}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button onClick={() => goTo('consult')} className="rounded-full bg-flag-red px-6 py-3 text-sm font-semibold text-white">
                  {t('placement.consult')}
                </button>
                <button onClick={start} className="rounded-full border border-[color:var(--line)] px-6 py-3 text-sm">
                  {t('placement.restart')}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
