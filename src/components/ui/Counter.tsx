import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCountUp } from '../../hooks/useMisc';
import { num } from '../../lib/format';
import { cn } from '../../lib/cn';

type CounterProps = {
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
};

/** عدد شمارشی — با ورود به دید شروع می‌شود و با ارقام هر زبان نمایش داده می‌شود. */
export default function Counter({ to, suffix, prefix, decimals = 0, duration = 1400, className }: CounterProps) {
  const { i18n } = useTranslation();
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(false);
  const value = useCountUp(to, active, duration);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fixed = decimals > 0 ? Number(value.toFixed(decimals)) : Math.round(value);
  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {num(fixed, i18n.language)}
      {suffix}
    </span>
  );
}
