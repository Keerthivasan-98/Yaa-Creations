'use client';
// Site-wide motion: the first-visit intro, the curtain between pages, the pointer follower and the office clock.
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Spark } from './type';

const REDUCE = '(prefers-reduced-motion: reduce)';

/**
 * Shown once per browser session. A script in the layout sets data-intro on <html> before the first paint;
 * the styles do all the animation, so the page is never stuck behind it. This only clears the flag afterwards,
 * or at once if the visitor clicks or presses a key.
 */
export function Intro() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.intro) return;
    const timers: number[] = [];
    const clear = () => { delete root.dataset.intro; };
    // The star has opened; let the headline finish rising and the content settle, then drop the flag. The long timer is a safety net.
    const opened = (e: AnimationEvent) => { if (e.animationName === 'intro-iris') timers.push(window.setTimeout(clear, 900)); };
    const el = box.current;
    el?.addEventListener('animationend', opened);
    window.addEventListener('pointerdown', clear, { once: true });
    window.addEventListener('keydown', clear, { once: true });
    timers.push(window.setTimeout(clear, 9000));
    return () => { el?.removeEventListener('animationend', opened); window.removeEventListener('pointerdown', clear); window.removeEventListener('keydown', clear); timers.forEach((t) => window.clearTimeout(t)); };
  }, []);
  return (
    <div ref={box} className="intro" aria-hidden>
      <div className="intro-fill" />
      {/* Lazy, so pages that do not show the intro never download it. */}
      <div className="intro-mark"><Image src="/images/logo-light.png" alt="" width={272} height={85} loading="lazy" fetchPriority="high" /></div>
      <span className="intro-l">Loading</span>
      <span className="intro-n" />
    </div>
  );
}

// Kept short, so the curtain never makes a page that is ready wait: it adds about 0.7 s to a page switch.
const COVER = 250; // the ribbons have covered the screen
const LIFT = 440; // and have left it again

/**
 * Plays two slanted ribbons over the screen while an internal link loads its page. The page is requested at the click,
 * shown as soon as the screen is covered, and the curtain stays longer only when the page has not arrived yet.
 */
export function RouteCurtain() {
  const router = useRouter();
  const path = usePathname();
  const [state, setState] = useState<'idle' | 'cover' | 'reveal'>('idle');
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  // Uses only refs and state setters, so the copies held by the effects below never go stale.
  const lift = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    setState('reveal');
    timers.current = [window.setTimeout(() => { setState('idle'); busy.current = false; }, LIFT)];
  };

  useEffect(() => {
    // Runs after React's capture handlers and before a Link's own click handler, which then sees the click as handled.
    const click = (e: MouseEvent) => {
      if (busy.current || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || matchMedia(REDUCE).matches) return;
      e.preventDefault();
      busy.current = true;
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      setState('cover');
      timers.current = [
        window.setTimeout(() => router.push(href), COVER),
        window.setTimeout(lift, 8000), // never leave the page covered
      ];
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, [router]);

  // The new page is in place: lift the curtain.
  useEffect(() => {
    if (!busy.current) return;
    const t = window.setTimeout(lift, 40);
    return () => window.clearTimeout(t);
  }, [path]);

  return (
    <div className="curtain" data-state={state} aria-hidden>
      <span className="curtain-a" />
      <span className="curtain-b"><Spark className="size-12 animate-twinkle [animation-duration:1.4s]" /></span>
    </div>
  );
}

type Mode = 'dot' | 'link' | 'tag';

/** A ring that trails the mouse, grows over links, and names the action over anything marked with data-cursor. */
export function Cursor() {
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState(false);
  const [mode, setMode] = useState<Mode>('dot');
  const [tag, setTag] = useState('');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 420, damping: 38, mass: 0.5 });

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia(REDUCE).matches) return;
    setOn(true);
    let visible = false;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) { visible = true; sx.jump(e.clientX); sy.jump(e.clientY); setShown(true); }
    };
    const over = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      const tagged = t?.closest('[data-cursor]');
      if (tagged) { setTag(tagged.getAttribute('data-cursor') ?? ''); setMode('tag'); }
      else setMode(t?.closest('a, button, summary, label, input, select, textarea') ? 'link' : 'dot');
    };
    const hide = () => { visible = false; setShown(false); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [x, y, sx, sy]);

  if (!on) return null;
  return (
    <>
      <motion.div aria-hidden className="cursor-ring" data-on={shown} data-mode={mode} style={{ x: sx, y: sy }}><span /></motion.div>
      <motion.div aria-hidden className="cursor-tag" data-on={shown} data-mode={mode} style={{ x: sx, y: sy }}><span>{tag}</span></motion.div>
    </>
  );
}

/** The current time at the offices in Tamil Nadu. Filled in after load, so the server and the browser agree. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState('--:--');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });
    const tick = () => setTime(fmt.format(new Date()).toUpperCase());
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return <span className={className}><span className="tabular-nums">{time}</span> IST</span>;
}
