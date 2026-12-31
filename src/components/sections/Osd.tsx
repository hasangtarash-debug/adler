import { useTranslation } from 'react-i18next';
import Reveal from '../ui/Reveal';
import SectionHead from '../ui/SectionHead';
import { OSD_LEVELS, OSD_TASKS, OSD_WRITING_CRITERIA, OSD_SAMPLE_TOPICS, OSD_RESOURCES } from '../../data/osd';
import { pickLang } from '../../lib/format';

export default function Osd() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <section id="osd" className="container-x py-24">
      <SectionHead kicker={t('osd.kicker')} title={t('osd.title')} sub={t('osd.sub')} />

      <Reveal>
        <h3 className="display mb-5 text-xl">{t('osd.levelsTitle')}</h3>
      </Reveal>
      <div className="mb-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {OSD_LEVELS.map((l, i) => (
          <Reveal key={l.id} delay={i * 0.05}>
            <div className="panel h-full p-5">
              <div className="kicker-num">{l.id}</div>
              <div className="display mt-1 text-lg">{l.exam}</div>
              <div className="mt-1 text-xs text-gold-500">{l.duration}</div>
              <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{pickLang(l.use, lang)}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mb-14 -mt-8 text-sm text-[color:var(--muted)]" dir="auto">{t('osd.levelNote')}</p>

      <Reveal>
        <h3 className="display mb-5 text-xl">{t('osd.partsTitle')}</h3>
      </Reveal>
      <div className="mb-14 grid gap-4 lg:grid-cols-2">
        {t('osd.parts', { returnObjects: true }) as { name: string; fa: string; desc: string }[] && (t('osd.parts', { returnObjects: true }) as { name: string; fa: string; desc: string }[]).map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="panel h-full p-6">
              <div className="flex items-baseline gap-3">
                <span className="display text-2xl text-flag-red">{p.name}</span>
                <span className="text-sm text-gold-500">{p.fa}</span>
              </div>
              <p className="mt-3 text-sm leading-8 text-[color:var(--muted)]">{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="display mb-5 text-xl">Aufgaben</h3>
      </Reveal>
      <div className="mb-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {OSD_TASKS.map((task, i) => (
          <Reveal key={task.id} delay={(i % 6) * 0.05}>
            <div className="panel h-full p-5">
              <div className="flex items-center justify-between">
                <span className="eyebrow uppercase text-flag-red">{task.part}</span>
                <span className="text-xs text-[color:var(--muted)]">{task.time}</span>
              </div>
              <div className="display mt-2 text-base">{pickLang(task.title, lang)}</div>
              <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{pickLang(task.detail, lang)}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mb-14 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="panel h-full p-6">
            <div className="eyebrow text-gold-500">Schreiben</div>
            <div className="mt-4 space-y-4">
              {OSD_WRITING_CRITERIA.map((c, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{pickLang(c.title, lang)}</span>
                    <span className="text-gold-500">{Math.round(c.weight * 100)}%</span>
                  </div>
                  <p className="text-xs text-[color:var(--muted)]">{pickLang(c.desc, lang)}</p>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[color:var(--line)]">
                    <div className="h-full rounded-full bg-flag-red" style={{ width: `${c.weight * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="panel h-full p-6">
            <div className="eyebrow text-gold-500">Themen</div>
            <ul className="mt-4 space-y-3 text-sm">
              {OSD_SAMPLE_TOPICS.map((s, i) => (
                <li key={i} className="border-b border-[color:var(--line)] pb-3 last:border-0">
                  {pickLang(s, lang)}
                </li>
              ))}
            </ul>
            {OSD_RESOURCES.length > 0 && (
              <div className="mt-6 grid gap-2">
                {OSD_RESOURCES.map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-[color:var(--line)] px-3 py-2 text-sm transition-colors hover:border-gold-500"
                  >
                    <span className="font-semibold">{r.name}</span>
                    <span className="mt-0.5 block text-xs text-[color:var(--muted)]">{pickLang(r.label, lang)}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <h3 className="display mb-5 text-xl">{t('osd.tipsTitle')}</h3>
      </Reveal>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {((t('osd.tips', { returnObjects: true }) as { title: string; text: string }[]) || []).map((tip, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="panel h-full p-5">
              <span className="kicker-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="display mt-2 text-base">{tip.title}</div>
              <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{tip.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
