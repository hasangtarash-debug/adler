// ─────────────────────────────────────────────────────────────
// زمینه‌ی صدا — یک نمونه‌ی useSound در بالای درخت تا همه‌ی بخش‌ها
// همان وضعیت روشن/خاموش را ببینند.
// ─────────────────────────────────────────────────────────────
import { createContext, useContext, type ReactNode } from 'react';
import { useSound } from '../hooks/useSound';

type AudioCtx = ReturnType<typeof useSound>;
const Ctx = createContext<AudioCtx | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audio = useSound();
  return <Ctx.Provider value={audio}>{children}</Ctx.Provider>;
}

export function useAudio(): AudioCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>');
  return ctx;
}
