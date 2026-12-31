import { useEffect, useState } from 'react';
import { scrollToId } from './useLenis';

/** بخش‌هایی که در صفحه‌ی اصلی می‌مانند (لنگر درون‌صفحه‌ای). */
export const HOME_SECTIONS = ['levels', 'placement', 'consult', 'contact'] as const;
/** بخش‌هایی که صفحه‌ی مستقل دارند و از منو باز می‌شوند. */
export const PAGE_SECTIONS = ['story', 'grammar', 'osd', 'teachers', 'testimonials', 'faq', 'blog', 'newsletter'] as const;

export type PageSection = (typeof PAGE_SECTIONS)[number];
export type Route = 'home' | PageSection;

export const parseRoute = (hash: string): Route => {
  const m = hash.replace(/^#\/?/, '').split(/[?#]/)[0];
  return (PAGE_SECTIONS as readonly string[]).includes(m) ? (m as PageSection) : 'home';
};

export const currentRoute = (): Route =>
  typeof window === 'undefined' ? 'home' : parseRoute(window.location.hash);

export const isPageSection = (id: string): id is PageSection =>
  (PAGE_SECTIONS as readonly string[]).includes(id);

export const sectionHref = (id: string): string => (isPageSection(id) ? `#/${id}` : `#${id}`);

let pending: string | null = null;
export function consumePending(): string | null {
  const p = pending;
  pending = null;
  return p;
}

/** ناوبری یکپارچه: صفحات مستقل با هش، بخش‌های صفحه‌ی اصلی با اسکرول نرم. */
export function goTo(id: string) {
  if (id === 'top') {
    if (currentRoute() === 'home') scrollToId('top');
    else window.location.hash = '#/';
    return;
  }
  if (isPageSection(id)) {
    window.location.hash = `#/${id}`;
    return;
  }
  if (currentRoute() === 'home') {
    scrollToId(id);
  } else {
    pending = id;
    window.location.hash = '#/';
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => currentRoute());
  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}
