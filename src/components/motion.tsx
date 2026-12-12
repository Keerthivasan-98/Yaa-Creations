'use client';
// Animation primitives. Content is always in the server HTML; motion only enhances it.
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { animate, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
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

type Fx = 'up' | 'left' | 'right' | 'scale' | 'clip';
export function Reveal({ children, delay = 0, fx = 'up', className }: { children: ReactNode; delay?: number; fx?: Fx; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add('pending');
    // The wrapper's own transform/clip would hide it from the observer, so watch the parent box edge.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { el.classList.remove('pending'); io.disconnect(); }
    }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(el.parentElement ?? el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-fx={fx} className={cn('reveal', className)} style={{ '--d': `${delay}ms` } as CSSProperties}>{children}</div>;
}

export function Words({ text, gradientFrom = Infinity, delay = 0 }: { text: string; gradientFrom?: number; delay?: number }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className={cn('word pb-[0.08em]', i >= gradientFrom && 'text-gradient')} style={{ '--d': `${delay + i * 80}ms` } as CSSProperties}>{w}</span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </>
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
