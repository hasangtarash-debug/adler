import type { ReactNode } from 'react';
import Reveal from './Reveal';

type SectionHeadProps = {
  kicker?: string;
  title: ReactNode;
  sub?: ReactNode;
};

export default function SectionHead({ kicker, title, sub }: SectionHeadProps) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      {kicker ? <p className="eyebrow">{kicker}</p> : null}
      <h2 className="display mt-3 text-3xl font-black leading-tight sm:text-5xl">{title}</h2>
      {sub ? <p className="mt-4 text-[var(--muted)] sm:text-lg">{sub}</p> : null}
    </Reveal>
  );
}
