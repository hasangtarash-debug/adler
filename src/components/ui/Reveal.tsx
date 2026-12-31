import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/** محتوای فرزندان ابتدا پنهان است و با رسیدن به دید، نرم ظاهر می‌شود. */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translate3d(0,0,0)' : 'translate3d(0,26px,0)',
        transition: `opacity 900ms cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 900ms cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        willChange: shown ? undefined : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
