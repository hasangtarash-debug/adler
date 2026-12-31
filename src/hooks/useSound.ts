import { useCallback, useEffect, useRef, useState } from 'react';

type Ctx = AudioContext | null;

/** افکت‌های صوتی با Web Audio API (بدون فایل صوتی). پیش‌فرض خاموش. */
export function useSound() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<Ctx>(null);
  const droneRef = useRef<{ osc: OscillatorNode[]; gain: GainNode } | null>(null);

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) ctxRef.current = new AC();
    }
    if (ctxRef.current?.state === 'suspended') void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const stopDrone = useCallback(() => {
    const d = droneRef.current;
    const ctx = ctxRef.current;
    if (!d || !ctx) return;
    d.gain.gain.cancelScheduledValues(ctx.currentTime);
    d.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    d.osc.forEach((o) => { try { o.stop(ctx.currentTime + 1.6); } catch { /* noop */ } });
    droneRef.current = null;
  }, []);

  const startDrone = useCallback(() => {
    const ctx = ensureCtx();
    if (!ctx || droneRef.current) return;
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.setTargetAtTime(0.045, ctx.currentTime, 1.4);

    const freqs = [73.42, 110.0, 146.83];
    const osc: OscillatorNode[] = freqs.map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 2 ? 'triangle' : 'sine';
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i === 2 ? 0.18 : 0.5;
      o.connect(g).connect(master);
      o.start();
      return o;
    });
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.6;
    lfo.connect(lfoGain).connect(osc[2].frequency);
    lfo.start();

    droneRef.current = { osc, gain: master };
  }, [ensureCtx]);

  const ping = useCallback((freq = 660, dur = 0.18, type: OscillatorType = 'sine') => {
    if (!on) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur + 0.05);
  }, [on, ensureCtx]);

  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      if (next) { ensureCtx(); startDrone(); ping(880, 0.2); }
      else { stopDrone(); }
      return next;
    });
  }, [ensureCtx, startDrone, stopDrone, ping]);

  useEffect(() => () => { stopDrone(); void ctxRef.current?.close(); }, [stopDrone]);

  return { soundOn: on, toggleSound: toggle, ping };
}
