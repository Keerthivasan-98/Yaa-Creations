'use client';
// Animation primitives. Content is always in the server HTML; motion only enhances it.
import { Fragment, useEffect, useRef, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { usePathname } from 'next/navigation';
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { accentStyle, accentWords } from './type';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const REDUCE = '(prefers-reduced-motion: reduce)';
const watchReduce = (cb: () => void) => { const m = matchMedia(REDUCE); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
/** Use where the preference changes rendered styles: false on the server and during hydration, so both match. */
export const useStill = () => useSyncExternalStore(watchReduce, () => matchMedia(REDUCE).matches, () => false);

export function SmoothScroll() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.1, anchors: true, prevent: (el) => el.tagName === 'DIALOG' });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);
  useEffect(() => {
    lenis.current?.resize();
    if (!location.hash) lenis.current?.scrollTo(0, { immediate: true });
  }, [path]);
  return null;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand via-plum to-ember" />;
}

/** Marks an element that starts below the fold as pending, and clears the mark once it scrolls into view. */
function usePending(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add('pending');
    // The element's own transform or clip would hide it from the observer, so watch the parent box edge.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { el.classList.remove('pending'); io.disconnect(); }
    }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(el.parentElement ?? el);
    return () => io.disconnect();
  }, [ref]);
}

type Fx = 'up' | 'left' | 'right' | 'scale' | 'clip' | 'slant';
export function Reveal({ children, delay = 0, fx = 'up', className }: { children: ReactNode; delay?: number; fx?: Fx; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  usePending(ref);
  return <div ref={ref} data-fx={fx} className={cn('reveal', className)} style={{ '--d': `${delay}ms` } as CSSProperties}>{children}</div>;
}

/** Headline words that rise out of a mask as the page loads. `*Marked*` words take the serif accent. */
export function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {accentWords(text).map((w, i, all) => (
        <Fragment key={i}>
          <span className="word" style={{ '--d': `${delay + i * 70}ms` } as CSSProperties}><span className={w.accent ? 'accent' : undefined} style={accentStyle(w)}>{w.word}</span></span>
          {i < all.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  );
}

/** The same rise, played when the heading scrolls into view. `by="letter"` lifts single letters, for very large type. */
export function Rise({ text, delay = 0, by = 'word', className, letterClass }: { text: string; delay?: number; by?: 'word' | 'letter'; className?: string; letterClass?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  usePending(ref);
  const style = { '--d': `${delay}ms` } as CSSProperties;
  if (by === 'letter') {
    return (
      <span ref={ref} className={cn('rise', className)} style={style}>
        {Array.from(text).map((ch, i) => ch === ' '
          ? <span key={i} className="inline-block w-[0.26em]" />
          : <span key={i} className="w" style={{ '--i': i } as CSSProperties}><span className={letterClass}>{ch}</span></span>)}
      </span>
    );
  }
  return (
    <span ref={ref} className={cn('rise', className)} style={style}>
      {accentWords(text).map((w, i, all) => (
        <Fragment key={i}>
          <span className="w" style={{ '--i': i } as CSSProperties}><span className={w.accent ? 'accent' : undefined} style={accentStyle(w)}>{w.word}</span></span>
          {i < all.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  );
}

export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop = () => {};
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const c = animate(value > 1000 ? value - 40 : 0, value, { duration: 1.8, ease: [0.2, 0.7, 0.1, 1], onUpdate: (n) => { el.textContent = `${Math.round(n)}${suffix}`; } });
      stop = () => c.stop();
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); stop(); };
  }, [value, suffix]);
  return <span ref={ref} className="tabular-nums">{value}{suffix}</span>;
}

export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const x = useSpring(0, { stiffness: 220, damping: 15 });
  const y = useSpring(0, { stiffness: 220, damping: 15 });
  const reduce = useReducedMotion();
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  return <motion.div style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} className={cn('inline-block', className)}>{children}</motion.div>;
}

export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('spotlight', className)} onMouseMove={(e) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
    }}>{children}</div>
  );
}

/** Moves its child at a different speed from the page while it crosses the screen. */
export function Parallax({ children, amount = 60, className }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  return <div ref={ref} className={className}><motion.div style={{ y: reduce ? 0 : y }}>{children}</motion.div></div>;
}

/** Words light up one by one as you scroll through the paragraph. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('span', { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 55%', scrub: true } });
  }, { scope: ref });
  return <p ref={ref} className={className}>{text.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>;
}

/** A curved top edge that flattens as the section scrolls up. Place it first inside a `relative` section and give it the section's background. */
export function Arc({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.4'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return <div ref={ref} aria-hidden className="arc"><motion.div style={{ scaleY: still ? 0 : scaleY }} className={cn('arc-fill', className)} /></div>;
}

/**
 * A band of words that drifts sideways, speeds up with the scroll and turns round when the scroll does.
 * With `real`, the first copy is page text; otherwise the band is decoration and stays out of the page text.
 * When motion is reduced the band stands still, so a `real` band wraps onto several lines instead (see globals.css) and nothing is cut off.
 */
export function Ribbon({ items, speed = 45, real, className, itemClass, sep }: { items: string[]; speed?: number; real?: boolean; className?: string; itemClass?: string; sep?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const still = useStill();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const state = useRef({ half: 0, seen: false, dir: 1 });

  useEffect(() => {
    const s = state.current;
    const measure = () => { if (track.current) s.half = track.current.scrollWidth / 2; };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current!);
    const io = new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; }, { rootMargin: '120px' });
    io.observe(box.current!);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  useAnimationFrame((_, delta) => {
    const s = state.current;
    if (still || !s.seen || !s.half) return;
    const v = velocity.get();
    if (v < -40) s.dir = -1; else if (v > 40) s.dir = 1;
    const boost = Math.min(Math.abs(v) / 260, 6);
    let next = (x.get() - speed * s.dir * (1 + boost) * (Math.min(delta, 50) / 1000)) % s.half;
    if (next > 0) next -= s.half;
    x.set(next);
  });

  const copy = (ghost: boolean) => (
    <ul aria-hidden={ghost || undefined} className="flex shrink-0 items-center">
      {items.map((t, i) => <li key={i} className={cn('flex shrink-0 items-center', itemClass)}>{ghost ? <span className="ghost" data-t={t} /> : t}{sep}</li>)}
    </ul>
  );
  return (
    <div ref={box} data-real={real || undefined} className={cn('ribbon overflow-hidden', className)}>
      <motion.div ref={track} style={{ x }} className="flex w-max will-change-transform">{copy(!real)}{copy(true)}</motion.div>
    </div>
  );
}
