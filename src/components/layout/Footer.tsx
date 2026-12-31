import { useTranslation } from 'react-i18next';
import { SITE, telHref } from '../../config/site.config';
import { goTo, sectionHref } from '../../hooks/useRoute';

const LINKS = ['levels', 'grammar', 'osd', 'placement', 'consult', 'teachers', 'blog', 'contact'] as const;

export default function Footer() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const slogan = lang === 'de' ? SITE.sloganDe : lang === 'en' ? SITE.sloganEn : SITE.sloganFa;
  const address = lang === 'de' ? SITE.addressDe : lang === 'en' ? SITE.addressEn : SITE.address;

  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--bg-2)] py-16">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#top" onClick={(e) => { e.preventDefault(); goTo('top'); }} className="display text-2xl font-black tracking-tight">
            Adler<span className="text-flag-red">.</span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--muted)]">{slogan}</p>
          <p className="mt-2 text-xs text-[var(--muted)]">{address}</p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow">{t('footer.quick')}</p>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
            {LINKS.map((id) => (
              <li key={id}>
                <a href={sectionHref(id)} onClick={(e) => { e.preventDefault(); goTo(id); }} className="text-[var(--muted)] transition-colors hover:text-gold-500">
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow">{t('footer.contactTitle')}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SITE.phones.map((p) => (
              <li key={p.number}>
                <span className="text-[var(--muted)]">{lang === 'de' ? p.labelDe : lang === 'en' ? p.labelEn : p.label}: </span>
                <a dir="ltr" href={telHref(p.number)} className="font-medium transition-colors hover:text-gold-500">{p.number}</a>
              </li>
            ))}
            <li>
              <a dir="ltr" href={`mailto:${SITE.email}`} className="text-[var(--muted)] transition-colors hover:text-gold-500">{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-12 flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.nameFa} — {t('footer.rights')}</p>
        <p>{t('footer.made')}</p>
      </div>
    </footer>
  );
}
