'use client';
// A tiny declarative timeline for the hero demos, built on the Web Animations API (so it runs off the main thread).
// An element opts in with attributes; the scene components never touch timing code:
//   data-t="a-b"   visible from second a to second b (stays to the end when b is the last second)
//   data-fx        how it enters: "up" (rises), "pop" (scales in); default is a plain fade
//   data-in        start hidden even when a is 0
//   data-from/to   CSS transforms across the window; data-loop="n" makes n ping-pong half-cycles of it
//   data-draw="s"  an SVG shape with pathLength=1 draws itself over s seconds
//   data-spin="s"  turns forever, one turn per s seconds (not tied to the window)
import { useEffect, type RefObject } from 'react';
import { DEMO_SECONDS } from '@/data/heroDemos';

const FADE = 0.25;
const EASE_IN = 'cubic-bezier(.2,.8,.2,1)';

type Frame = Keyframe & { offset: number };

function windowFrames(el: Element): Keyframe[] | null {
  const d = (el as HTMLElement).dataset;
  if (!d.t) return null;
  const [a, b] = d.t.split('-').map(Number);
  const hold = b >= DEMO_SECONDS;
  const fx = d.fx;
  const rest = fx === 'up' ? 'translateY(10px)' : fx === 'pop' ? 'scale(0.78)' : 'none';
  const from = d.from ?? 'none';
  const to = d.to ?? from;
  const hidden = d.from ? from : rest;
  const draw = d.draw ? Number(d.draw) : 0;
  const o = (s: number) => Math.min(1, Math.max(0, s / DEMO_SECONDS));
  const inEnd = Math.min(a + FADE, b);
  const outStart = Math.max(b - FADE, inEnd);
  const mk = (s: number, vis: number, transform: string, dash?: number, easing?: string): Frame => ({ offset: o(s), opacity: vis, transform, ...(draw ? { strokeDashoffset: dash ?? 0 } : {}), ...(easing ? { easing } : {}) });

  const f: Frame[] = [];
  const startsVisible = a <= 0 && d.in === undefined;
  if (!startsVisible) { f.push(mk(0, 0, hidden, 1)); if (a > 0) f.push(mk(a, 0, hidden, 1, EASE_IN)); }
  else f.push(mk(0, 1, from, draw ? 1 : 0, EASE_IN));
  if (!startsVisible || draw) f.push(mk(inEnd, 1, from, draw ? 1 : 0));
  if (draw) f.push(mk(Math.min(inEnd + draw, outStart), 1, from, 0));
  const loops = Number(d.loop ?? 0);
  if (loops > 0) {
    const span = Math.max(outStart - inEnd, 0.01);
    for (let i = 1; i <= loops; i++) f.push(mk(inEnd + (span * i) / loops, 1, i % 2 ? to : from, 0, 'ease-in-out'));
  } else f.push(mk(outStart, 1, to, 0));
  f.push(hold ? mk(DEMO_SECONDS, 1, to, 0) : mk(b, 0, to, 0));
  if (!hold && b < DEMO_SECONDS) f.push(mk(DEMO_SECONDS, 0, to, 0));
  // Offsets must not go backwards.
  let last = 0;
  return f.map((k) => { k.offset = Math.max(k.offset, last); last = k.offset; return k; });
}

/** Builds the animations for every cue under `root`, and pauses or resumes them together. A fresh mount restarts the story. */
export function useTimeline(root: RefObject<Element | null>, paused: boolean, getTime?: () => number) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const anims: Animation[] = [];
    el.querySelectorAll('[data-t]').forEach((n) => {
      const frames = windowFrames(n);
      if (frames) anims.push(n.animate(frames, { duration: DEMO_SECONDS * 1000, fill: 'both', easing: 'linear' }));
    });
    el.querySelectorAll('[data-spin]').forEach((n) => {
      anims.push(n.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: Number((n as HTMLElement).dataset.spin) * 1000, iterations: Infinity, easing: 'linear' }));
    });
    // Join the master clock where it is now, so a late-loading demo is never behind its progress bar.
    const t = getTime?.() ?? 0;
    if (t > 0) anims.forEach((a) => { a.currentTime = t; });
    if (document.hidden || el.getAttribute('data-paused') === 'true') anims.forEach((a) => a.pause());
    (el as Element & { __anims?: Animation[] }).__anims = anims;
    return () => { anims.forEach((a) => a.cancel()); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root]);

  useEffect(() => {
    const anims = (root.current as (Element & { __anims?: Animation[] }) | null)?.__anims;
    anims?.forEach((a) => { if (paused) a.pause(); else if (a.playState === 'paused') a.play(); });
    root.current?.setAttribute('data-paused', String(paused));
  }, [paused, root]);
}
