'use client';
// "One day, five apps": five flat illustrated scenes under one sky. A single sun-to-moon orb travels across them.
// Only the active scene animates (CSS keyed on data-on). The art freezes off screen; the clock also holds on hover and focus.
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { products } from '@/data/products';
import { SCENE_MS, dayScenes } from '@/data/day';
import { useStill } from '../motion';
import { Scenes } from './day/scenes';
import { cn } from '@/lib/utils';

/** The hero section. Publishes the pointer position as CSS variables so the grid behind the headline can follow it. */
export function HeroSection({ children, className }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return <section onPointerMove={move} className={className}>{children}</section>;
}

const nameOf = (slug: string) => products.find((p) => p.slug === slug)?.name ?? slug;
const count = dayScenes.length;
const noscriptCss = '.day-sky,.day-scene{opacity:0!important}.day-sky[data-i="3"],.day-scene[data-i="3"]{opacity:1!important}';

export default function DayStage() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [hidden, setHidden] = useState(false);
  const still = useStill();
  const paused = !playing || hover || focused || !inView || hidden;
  const root = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const clock = useRef<Animation | null>(null);
  const advance = useRef(() => {});
  advance.current = () => setActive((a) => (a + 1) % count);

  // Pause while the hero is off screen or the tab is in the background.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting), { threshold: 0.2 });
    io.observe(root.current!);
    const vis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  // The clock: a six-second animation on the active tab's progress bar. When it ends, the next scene starts.
  useEffect(() => {
    if (!playing || still) return;
    const bar = bars.current[active];
    if (!bar) return;
    const a = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: SCENE_MS, fill: 'forwards', easing: 'linear' });
    clock.current = a;
    a.finished.then(() => advance.current()).catch(() => {});
    return () => { a.cancel(); clock.current = null; };
  }, [active, playing, still]);
  useEffect(() => {
    const a = clock.current;
    if (!a) return;
    if (paused) a.pause(); else if (a.playState === 'paused') a.play();
  }, [paused, active, playing]);

  const scene = dayScenes[active];
  const productName = nameOf(scene.slug);
  const { orb } = scene;

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label="One day, five apps" className="day mx-auto w-full max-w-[34rem]" data-paused={!inView || hidden}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setFocused(true); }}
      onBlur={() => setFocused(false)}>
      <noscript><style>{noscriptCss}</style></noscript>

      <div className="relative aspect-[4/3.7] overflow-hidden rounded-[28px] border border-white/15 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] sm:aspect-[4/4.3] sm:rounded-[36px]">
        {dayScenes.map((s, i) => (
          <div key={s.slug} aria-hidden data-i={i} className="day-sky absolute inset-0 transition-opacity duration-[1400ms]" style={{ opacity: i === active ? 1 : 0, background: `linear-gradient(to bottom, ${s.sky[0]}, ${s.sky[1]} 55%, ${s.sky[2]})` }} />
        ))}
        {/* the one orb that links every scene: sun by day, moon at night */}
        <span aria-hidden className="absolute rounded-full transition-all duration-[1600ms] ease-in-out"
          style={{ left: `${orb.x}%`, top: `${orb.y}%`, width: `${orb.size}%`, aspectRatio: '1', translate: '-50% -50%', background: orb.color, boxShadow: `0 0 0 6px ${orb.ring}, 0 0 60px 14px ${orb.glow}` }} />
        <Scenes active={active} />
      </div>

      {/* the time selector: tapping a time jumps to that scene and pauses auto-play */}
      <div className="mt-4 flex items-center justify-center gap-1 sm:gap-2">
        {dayScenes.map((s, i) => (
          <button key={s.slug} type="button" aria-current={i === active} aria-label={`${s.time}, ${nameOf(s.slug)}`}
            onClick={() => { setActive(i); setPlaying(false); }}
            className={cn('relative flex min-h-11 flex-1 flex-col items-center justify-center overflow-hidden rounded-xl px-1.5 text-center transition sm:px-3', i === active ? 'bg-[#6c4bff] text-white' : 'bg-white/[0.07] text-white/75 hover:bg-white/15 hover:text-white')}>
            <span className="text-xs font-bold tabular-nums sm:text-sm">{s.time}</span>
            <span className="text-[0.7rem] font-semibold leading-tight opacity-80 max-sm:hidden">{nameOf(s.slug)}</span>
            <span aria-hidden ref={(el) => { bars.current[i] = el; }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#ffb938]" />
          </button>
        ))}
        {!still && (
          <button type="button" aria-label={playing ? 'Pause the day' : 'Play the day'} onClick={() => setPlaying((v) => !v)} className="grid size-11 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white">
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </button>
        )}
      </div>

      {/* the live caption */}
      <p className="mt-3 min-h-[3.25rem] text-center text-sm text-white/85 sm:text-base" aria-live={playing ? 'off' : 'polite'}>
        <strong className="font-bold text-white">{scene.time} · {productName}.</strong> {scene.caption}{' '}
        <Link href={`/products#${scene.slug}`} className="whitespace-nowrap font-semibold text-[#ffb938] underline-offset-4 hover:underline">See {productName}<span aria-hidden> →</span></Link>
      </p>
    </div>
  );
}
