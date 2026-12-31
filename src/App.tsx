import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import Nav from './components/layout/Nav';
import ScrollProgress from './components/layout/ScrollProgress';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Story from './components/sections/Story';
import Levels from './components/sections/Levels';
import Grammar from './components/sections/Grammar';
import Osd from './components/sections/Osd';
import Placement from './components/sections/Placement';
import Consult from './components/sections/Consult';
import Teachers from './components/sections/Teachers';
import Testimonials from './components/sections/Testimonials';
import Faq from './components/sections/Faq';
import Blog from './components/sections/Blog';
import Newsletter from './components/sections/Newsletter';
import Contact from './components/sections/Contact';
import { useLenis } from './hooks/useLenis';
import { usePrefersReducedMotion } from './hooks/useMisc';
import { SITE } from './config/site.config';

export default function App() {
  const { t, i18n } = useTranslation();
  const reduced = usePrefersReducedMotion();
  useLenis(!reduced);

  useEffect(() => {
    document.documentElement.classList.toggle('fa', i18n.language === 'fa');
  }, [i18n.language]);

  return (
    <>
      <Helmet>
        <html lang={i18n.language} dir={i18n.language === 'fa' ? 'rtl' : 'ltr'} />
        <title>{t('meta.title')}</title>
        <meta name="description" content={t('meta.desc')} />
        <meta property="og:title" content={t('meta.title')} />
        <meta property="og:description" content={t('meta.desc')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE.url} />
        <meta property="og:image" content={`${import.meta.env.BASE_URL}og-image.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Levels />
        <Grammar />
        <Osd />
        <Placement />
        <Consult />
        <Teachers />
        <Testimonials />
        <Faq />
        <Blog />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
