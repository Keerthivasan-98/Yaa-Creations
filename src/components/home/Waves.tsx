'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// React Bits GradientWaves (WebGL2). The CSS gradient underneath is the fallback.
const GradientWaves = dynamic(() => import('../GradientWaves'), { ssr: false });

/**
 * The WebGL shader is the heaviest thing on the page, so it never competes with the first load:
 * it starts only on a fine-pointer desktop, with motion allowed, and after the visitor first interacts (or 8 s idle).
 */
export default function Waves() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (!matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const events = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    let timer = 0;
    const go = () => { cleanup(); setLive(true); };
    const cleanup = () => { events.forEach((e) => window.removeEventListener(e, go)); window.clearTimeout(timer); };
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    timer = window.setTimeout(go, 8000);
    return cleanup;
  }, []);
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-[57.5rem] bg-[radial-gradient(90%_60%_at_50%_70%,rgb(140_30_160/0.35),transparent_70%)]">
      {live && <GradientWaves horizonColor="#6a1478" waveColor="#d6245f" crestColor="#ff8e01" speed={0.3} amplitude={2.4} brightness={0.95} quality="low" dpr={1.25} mouseInteraction />}
    </div>
  );
}
