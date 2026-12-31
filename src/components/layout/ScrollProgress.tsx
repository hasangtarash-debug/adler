import { useScrollProgress } from '../../hooks/useMisc';

export default function ScrollProgress() {
  const p = useScrollProgress();
  return <div className="scroll-progress" style={{ transform: `scaleX(${p})` }} aria-hidden />;
}
