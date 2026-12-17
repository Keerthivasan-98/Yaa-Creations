'use client';
// Page furniture that is not needed to read or use the page (smooth scrolling, pointer follower, route curtain).
// It is fetched and mounted once the browser is idle after load, so it never competes with the first paint.
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const SmoothScroll = dynamic(() => import('./SmoothScroll'), { ssr: false });
const Cursor = dynamic(() => import('./chrome').then((m) => m.Cursor), { ssr: false });
const RouteCurtain = dynamic(() => import('./chrome').then((m) => m.RouteCurtain), { ssr: false });

export default function Deferred() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let id = 0;
    const go = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      id = idle ? idle(() => setReady(true), { timeout: 3000 }) : window.setTimeout(() => setReady(true), 1500);
    };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);
  if (!ready) return null;
  return <><SmoothScroll /><RouteCurtain /><Cursor /></>;
}
