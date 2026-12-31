import { useTranslation } from 'react-i18next';
import SectionHead from '../ui/SectionHead';
import Reveal from '../ui/Reveal';
import { BLOG_POSTS } from '../../data/blog';
import { pickLang, num } from '../../lib/format';

export default function Blog() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [lead, ...rest] = BLOG_POSTS;

  return (
    <section id="blog" className="relative py-24">
      <div className="container-x">
        <SectionHead kicker={t('blog.kicker')} title={t('blog.title')} sub={t('blog.sub')} />

        <Reveal className="panel grid gap-6 overflow-hidden p-7 md:grid-cols-[1.3fr_1fr] md:p-10">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-flag-red/10 px-3 py-1 text-xs font-semibold text-flag-red">
                {pickLang(lead.tag, lang)}
              </span>
              <h3 className="display mt-4 text-2xl font-bold leading-snug sm:text-3xl">{pickLang(lead.title, lang)}</h3>
              <p className="mt-3 text-sm leading-8 text-[color:var(--muted)]">{pickLang(lead.excerpt, lang)}</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-[color:var(--muted)]">
              <span>{lead.date}</span>
              <span>·</span>
              <span>{num(lead.minutes, lang)} {t('blog.minutes')}</span>
            </div>
          </div>
          <div className="relative hidden min-h-[220px] overflow-hidden rounded-2xl md:block" aria-hidden>
            <span className="absolute inset-0 bg-gradient-to-br from-[#1D1D1B] via-[#3a2a1c] to-[#8D440D]" />
            <span className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 bg-flag-red/80" />
            <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-[calc(50%-32px)] bg-gold-500/90" />
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} className="panel flex flex-col p-6">
              <span className="text-xs font-semibold text-gold-500">{pickLang(p.tag, lang)}</span>
              <h3 className="mt-2 text-lg font-bold leading-snug">{pickLang(p.title, lang)}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[color:var(--muted)]">{pickLang(p.excerpt, lang)}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-[var(--line)] pt-4 text-xs text-[color:var(--muted)]">
                <span>{p.date}</span>
                <span>·</span>
                <span>{num(p.minutes, lang)} {t('blog.minutes')}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
