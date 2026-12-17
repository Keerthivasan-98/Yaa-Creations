'use client';
// The hero's interactive parts: a pointer-reactive section and a continuously turning 3D ring of the company's own products.
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { useStill } from '../motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { products } from '@/data/products';
import { DEMO_SECONDS, type DemoConfig } from '@/data/heroDemos';

type DemoSlug = DemoConfig['slug'];
import { cn, wide } from '@/lib/utils';

/** Publishes the pointer position as CSS variables: --x/--y light the grid, --rx/--ry tilt the stage. */
export function HeroSection({ children, className }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
    el.style.setProperty('--ry', `${(x / r.width - 0.5) * 9}deg`);
    el.style.setProperty('--rx', `${(0.5 - y / r.height) * 7}deg`);
  };
  return <section onPointerMove={move} className={className}>{children}</section>;
}

// The demo code is fetched only after the page has loaded, so it never counts against the first paint.
const ProductDemo = dynamic(() => import('./demos/ProductDemo'), { ssr: false });

const STEP = 360 / products.length;
const mod = (n: number) => ((n % products.length) + products.length) % products.length;
// One accent per card, all drawn from the logo palette.
const skins = [
  { art: 'from-[#f6447e] via-[#b01d63] to-[#5b1280]', text: 'text-brand' },
  { art: 'from-[#ffab3d] via-[#f6447e] to-[#a01a6b]', text: 'text-[#b4560a]' },
  { art: 'from-[#8b2fc4] via-[#5b1280] to-[#15033f]', text: 'text-plum' },
  { art: 'from-[#ff8e01] via-[#d6245f] to-[#5b1280]', text: 'text-brand' },
  { art: 'from-[#4527a0] via-[#2b0b6b] to-[#080131]', text: 'text-plum' },
];

/** Where card `i` sits on the ring when the ring is turned by `angle` degrees. */
function pose(i: number, angle: number) {
  const a = ((i * STEP + angle) * Math.PI) / 180;
  const side = Math.sin(a);
  const depth = (Math.cos(a) + 1) / 2; // 1 at the front, 0 at the back
  return {
    card: {
      transform: `translateX(${(side * 64).toFixed(2)}%) scale(${(0.6 + 0.4 * depth * depth).toFixed(4)}) perspective(1100px) rotateY(${(side * -28).toFixed(2)}deg)`,
      zIndex: Math.round(depth * 100),
      opacity: Number(Math.min(1, 0.35 + depth * 1.2).toFixed(3)),
    },
    shade: Number(((1 - depth) * 0.8).toFixed(3)),
  };
}

export function ProductStage() {
  const count = products.length;
  const [front, setFront] = useState(0); // the card nearest the front, while the ring moves
  const [active, setActive] = useState<number | null>(null); // the card whose story is playing; null while the ring moves
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [hidden, setHidden] = useState(false);
  const still = useStill();
  const paused = !playing || hover || focused || !inView || hidden;
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const shades = useRef<(HTMLSpanElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const ring = useRef({ angle: 0, target: null as number | null, drag: false });
  const dragged = useRef(false);
  const raf = useRef(0);
  const last = useRef(0);
  const clock = useRef<Animation | null>(null);
  const next = useRef(() => {});

  const paint = () => {
    const { angle } = ring.current;
    products.forEach((_, i) => {
      const { card, shade } = pose(i, angle);
      const el = cards.current[i];
      if (el) Object.assign(el.style, card);
      if (shades.current[i]) shades.current[i]!.style.opacity = String(shade);
    });
    setFront(mod(Math.round(-angle / STEP)));
  };

  // Eases the ring to its target, then starts that card's story.
  const tick = (now: number) => {
    const r = ring.current;
    const dt = Math.min(now - (last.current || now), 50);
    last.current = now;
    if (r.target === null || r.drag) { raf.current = 0; last.current = 0; return; }
    const left = r.target - r.angle;
    r.angle = Math.abs(left) < 0.15 ? r.target : r.angle + left * Math.min(1, dt / 140);
    paint();
    if (r.angle === r.target) { r.target = null; raf.current = 0; last.current = 0; setActive(mod(Math.round(-r.angle / STEP))); return; }
    raf.current = requestAnimationFrame(tick);
  };
  const run = () => { if (!raf.current) raf.current = requestAnimationFrame(tick); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /** Turns the ring the short way until product `k` faces the visitor. */
  const show = (k: number) => {
    const r = ring.current;
    const t = -mod(k) * STEP;
    const target = t + 360 * Math.round((r.angle - t) / 360);
    setActive(null);
    if (still) { r.angle = target; paint(); } else { r.target = target; run(); }
  };
  next.current = () => show(mod((active ?? front) + 1));

  // Start the first story once the page has loaded and the browser is idle. With reduced motion the cards stay still pictures.
  useEffect(() => {
    if (still) return;
    let id = 0;
    const go = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      const start = () => { setReady(true); setActive(0); };
      // A short beat after load, so the first story never competes with the page becoming usable.
      id = window.setTimeout(() => { if (idle) idle(start, { timeout: 2000 }); else start(); }, 3500);
    };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => { window.removeEventListener('load', go); window.clearTimeout(id); };
  }, [still]);

  // Pause while the hero is off screen or the tab is in the background.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting), { threshold: 0.2 });
    io.observe(root.current!);
    const vis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  // The clock: one eight-second animation on the active product's progress bar. When it ends, the next product comes round.
  useEffect(() => {
    if (active === null || !ready || still) return;
    const bar = bars.current[active];
    if (!bar) return;
    const a = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: DEMO_SECONDS * 1000, fill: 'forwards', easing: 'linear' });
    clock.current = a;
    a.finished.then(() => next.current()).catch(() => {});
    return () => { a.cancel(); clock.current = null; };
  }, [active, ready, still]);
  useEffect(() => {
    const a = clock.current;
    if (!a) return;
    if (paused) a.pause(); else if (a.playState === 'paused') a.play();
  }, [paused, active]);

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label="Our products" className="relative"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setFocused(true); }}
      onBlur={() => setFocused(false)}>
      <div className="relative transition-transform duration-300 ease-out [transform:perspective(75rem)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]">
        {/* glow behind, turntable underneath */}
        <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="aspect-square w-[82%] rounded-full bg-[radial-gradient(circle,rgb(246_68_126/0.45),rgb(91_18_128/0.25)_45%,transparent_70%)] blur-2xl" />
        </div>
        <svg aria-hidden viewBox="0 0 260 70" className="pointer-events-none absolute -bottom-2 left-[-4%] w-[108%] overflow-visible" fill="none">
          {[1, 0.72].map((k, i) => <ellipse key={k} cx="130" cy="35" rx={128 * k} ry={32 * k} stroke="var(--color-white)" strokeOpacity={i ? 0.08 : 0.16} vectorEffect="non-scaling-stroke" />)}
          <ellipse className="hero-comet" cx="130" cy="35" rx="128" ry="32" pathLength={100} stroke="#ff8e01" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <motion.div data-cursor="Drag" className="relative grid touch-pan-y select-none place-items-center py-8"
          onPanStart={() => { dragged.current = true; ring.current.drag = true; ring.current.target = null; setActive(null); }}
          onPan={(_, info) => { ring.current.angle += info.delta.x * 0.35; paint(); }}
          onPanEnd={(_, info) => {
            // Swipe: settle on the card the ring was heading for.
            ring.current.drag = false;
            show(Math.round(-(ring.current.angle + info.velocity.x * 0.12) / STEP));
            setTimeout(() => { dragged.current = false; });
          }}
          onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); } }}>
          {products.map((p, i) => {
            const skin = skins[i % skins.length];
            const first = pose(i, 0);
            const isFront = i === front;
            return (
              <div key={p.slug} ref={(el) => { cards.current[i] = el; }} style={first.card}
                className="solid relative flex aspect-[3/4.1] w-[clamp(14.5rem,min(64%,calc((100svh-20rem)*0.68)),21rem)] lg:w-[clamp(14.5rem,min(55%,calc((100svh-20rem)*0.68)),21rem)] @container flex-col overflow-hidden rounded-[30px] bg-white p-2 text-left text-ink shadow-[0_45px_80px_-30px_rgb(0_0_0/0.9)] [grid-area:1/1]">
                <div className={cn('relative min-h-0 flex-1 overflow-hidden rounded-[24px] bg-gradient-to-br', skin.art)}>
                  <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full border-[1.25rem] border-white/10" />
                  <div aria-hidden className="absolute -bottom-16 -left-12 size-48 rounded-full bg-white/10" />
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">{p.industry}</span>
                  <span aria-hidden className="absolute right-4 top-3 z-10 font-display text-sm font-bold text-white/70">0{i + 1}</span>
                  {p.frame === 'phone' ? (
                    <Image src={p.image} alt={p.imageAlt} fill priority={i < 3} sizes={`${wide(21.5)}, 340px`} draggable={false} className="object-contain object-bottom px-3 pt-11 drop-shadow-2xl" />
                  ) : (
                    <div className="absolute left-[7%] top-[24%] w-[108%] -rotate-6 overflow-hidden rounded-xl bg-white shadow-[0_30px_50px_-15px_rgb(0_0_0/0.6)]">
                      <div aria-hidden className="flex gap-1 px-2.5 py-2">{['bg-pink', 'bg-ember', 'bg-ink/20'].map((c) => <span key={c} className={cn('size-2 rounded-full', c)} />)}</div>
                      <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes={`${wide(22.5)}, 360px`} draggable={false} className="h-auto w-full" />
                    </div>
                  )}
                  {ready && !still && active === i && <div className="absolute inset-0 animate-in fade-in duration-500"><ProductDemo slug={p.slug as DemoSlug} paused={paused} getTime={() => Number(clock.current?.currentTime ?? 0)} /></div>}
                </div>
                <div className="px-3 pb-2 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block font-display text-[clamp(1.05rem,8cqw,1.5rem)] font-bold leading-tight">{p.name}</span>
                      <span className={cn('line-clamp-2 text-[clamp(0.75rem,4.2cqw,0.8125rem)] font-semibold leading-snug', skin.text)}>{p.category}</span>
                    </span>
                    <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white md:size-11"><ArrowUpRight className="size-4 md:size-5" /></span>
                  </div>
                  <ul className="mt-3 flex h-[3.5rem] flex-wrap content-start gap-1.5 overflow-hidden max-sm:hidden [@media(max-height:760px)]:hidden">
                    {p.features.slice(0, 2).map(([f]) => <li key={f} className="rounded-full bg-paper px-2.5 py-1 text-xs font-semibold leading-4 text-ink/70">{f}</li>)}
                  </ul>
                </div>
                {/* depth shading, and a sheen as a card arrives at the front */}
                <span ref={(el) => { shades.current[i] = el; }} aria-hidden style={{ opacity: first.shade }} className="pointer-events-none absolute inset-0 bg-(--shade,#080131)" />
                {isFront && !still && <motion.span key={front} aria-hidden initial={{ x: '-160%' }} animate={{ x: '260%' }} transition={{ duration: 1.3, ease: 'easeInOut' }} className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent" />}
                {isFront ? (
                  <Link href={`/products#${p.slug}`} draggable={false} aria-label={`${p.name}: product details`} className="absolute inset-0 rounded-[30px] focus-visible:-outline-offset-4" />
                ) : (
                  <button type="button" tabIndex={-1} aria-label={`Show ${p.name}`} onClick={() => show(i)} className="absolute inset-0" />
                )}
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="relative z-[110] mt-5 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
        {products.map((p, i) => (
          <button key={p.slug} type="button" aria-label={`Show ${p.name}`} aria-current={i === front} onClick={() => show(i)}
            className={cn('relative grid min-h-11 min-w-7 place-items-center overflow-hidden rounded-full text-xs font-semibold transition sm:min-h-9 sm:border sm:px-3.5', i === front ? 'solid text-white sm:border-transparent sm:bg-gradient-to-r sm:from-brand sm:to-plum' : 'text-white/65 hover:text-white sm:border-white/15')}>
            {/* this product's progress through its eight-second story */}
            <span aria-hidden ref={(el) => { bars.current[i] = el; }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-ember" />
            <span aria-hidden className={cn('h-1.5 rounded-full transition-all sm:hidden', i === front ? 'w-7 bg-gradient-to-r from-pink to-ember' : 'w-1.5 bg-white/40')} />
            <span className="max-sm:hidden">{p.name}</span>
          </button>
        ))}
        <button type="button" aria-label={playing ? 'Pause product rotation' : 'Play product rotation'} onClick={() => setPlaying((v) => !v)} className="grid size-11 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white sm:size-9">
          {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
        </button>
      </div>
    </div>
  );
}
