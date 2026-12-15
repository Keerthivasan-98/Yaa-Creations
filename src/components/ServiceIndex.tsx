'use client';
// The services index: one row per service. With a mouse, the service's photo hangs under the row being pointed at
// and trails the pointer sideways; on touch screens, and when motion is reduced, each row carries its own photo.
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'motion/react';
import { Reveal } from './motion';
import { serviceImageAlt, services } from '@/data/services';
import { wide } from '@/lib/utils';

// Keep in step with the "mouse" variant in globals.css.
const MOUSE = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const two = (n: number) => String(n).padStart(2, '0');

export default function ServiceIndex() {
  const [mouse, setMouse] = useState(false);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);
  const [shown, setShown] = useState({ now: 0, prev: -1 });
  const list = useRef<HTMLUListElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, live: false });
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 240, damping: 26, mass: 0.6 });
  // The photo leans into the direction of travel.
  const rotate = useTransform(useSpring(useVelocity(sx), { stiffness: 220, damping: 28 }), [-1800, 1800], [-10, 10]);

  useEffect(() => {
    const mq = matchMedia(MOUSE);
    const set = () => setMouse(mq.matches);
    set();
    mq.addEventListener('change', set);
    // Fetch the nine photos for the pointer only once the list is close. They are then fetched together, so none is missing on first hover.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '50% 0px' });
    io.observe(list.current!);
    return () => { mq.removeEventListener('change', set); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!mouse) return;
    const ul = list.current!;
    // Finds the row under the pointer and hangs the photo below it, or above when there is no room below, so the row itself stays readable.
    const track = () => {
      const p = pointer.current;
      const row = document.elementFromPoint(p.x, p.y)?.closest<HTMLElement>('.svc-row');
      if (!row || !ul.contains(row)) { p.live = false; setOn(false); return; }
      const r = row.getBoundingClientRect();
      const w = card.current?.offsetWidth ?? 320;
      const h = card.current?.offsetHeight ?? 240;
      const below = r.bottom + 14;
      const above = r.top - 14 - h;
      const top = below + h <= window.innerHeight - 12 || above < 88 ? Math.min(below, window.innerHeight - h - 12) : above;
      x.set(Math.max(16, Math.min(p.x - w / 2, window.innerWidth - w - 16)));
      y.set(top + (p.y - r.top - r.height / 2) * 0.12);
      if (!p.live) { p.live = true; sx.jump(x.get()); sy.jump(y.get()); }
      const i = Number(row.dataset.i);
      setShown((s) => (s.now === i ? s : { now: i, prev: s.now }));
      setOn(true);
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; pointer.current.x = e.clientX; pointer.current.y = e.clientY; track(); };
    const leave = () => { pointer.current.live = false; setOn(false); };
    // Rows also pass under a pointer that is not moving.
    const scroll = () => { if (pointer.current.live) track(); };
    ul.addEventListener('pointermove', move);
    ul.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => { ul.removeEventListener('pointermove', move); ul.removeEventListener('pointerleave', leave); window.removeEventListener('scroll', scroll); };
  }, [mouse, x, y, sx, sy]);

  return (
    <>
      <ul ref={list} className="svc-list">
        {services.map((s, i) => (
          <li key={s.slug} data-i={i} className="svc-row group relative border-t border-(--line) last:border-b">
            <Reveal>
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-4 py-6 min-[25rem]:gap-x-4 sm:gap-x-6 md:py-8 lg:grid-cols-[auto_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:gap-x-10">
                <span className="relative col-start-1 row-start-1 block mouse:w-10">
                  <span className="relative block aspect-[4/3] w-16 overflow-hidden rounded-2xl min-[25rem]:w-20 sm:w-28 mouse:hidden">
                    <Image src={`/images/services/${s.slug}.webp`} alt={serviceImageAlt[s.slug]} fill sizes="112px" className="object-cover" />
                  </span>
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-[#080131]/75 px-2 py-0.5 font-display text-xs font-bold text-[#fff] mouse:static mouse:bg-transparent mouse:p-0 mouse:text-sm mouse:text-brand">{two(i + 1)}</span>
                </span>
                {/* The link covers the whole row. Only the inner text moves on hover: moving the heading or the link itself would shrink that area to them. */}
                <h3 className="col-start-2 row-start-1 fs-statement font-bold leading-[1.1] tracking-[-0.03em]">
                  <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand">
                    <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] mouse:group-hover:translate-x-3">{s.name}</span>
                  </Link>
                </h3>
                <div className="col-span-3 col-start-1 row-start-2 lg:col-span-1 lg:col-start-3 lg:row-start-1">
                  <p className="text-(--muted)">{s.short}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5 text-sm">
                    {s.offers.map(([t]) => <li key={t} className="rounded-full border border-(--line) bg-white px-3 py-1 text-(--muted)">{t}</li>)}
                  </ul>
                </div>
                <span aria-hidden className="pointer-events-none col-start-3 row-start-1 grid size-9 place-items-center max-[22rem]:hidden min-[25rem]:size-11 rounded-full border border-current/20 transition duration-500 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-[#fff] lg:col-start-4"><ArrowUpRight className="size-5" /></span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {mouse && near && (
        <motion.div aria-hidden style={{ x: sx, y: sy, rotate }} className="pointer-events-none fixed left-0 top-0 z-40">
          <div ref={card} data-on={on} className="svc-card relative aspect-[4/3] w-[clamp(15rem,24vw,22rem)] overflow-hidden rounded-[24px] bg-ink shadow-[0_30px_70px_-25px_rgb(8_1_49/0.75)]">
            {services.map((s, i) => (
              <Image key={s.slug} src={`/images/services/${s.slug}.webp`} alt="" fill sizes={`${wide(22)}, 352px`} loading="eager" data-state={i === shown.now ? 'on' : i === shown.prev ? 'under' : 'off'} className="svc-photo object-cover" />
            ))}
            <span className="absolute left-3 top-3 z-10 rounded-full bg-[#080131]/75 px-3 py-1 font-display text-xs font-bold text-[#fff] backdrop-blur">{two(shown.now + 1)} / {two(services.length)}</span>
          </div>
        </motion.div>
      )}
    </>
  );
}
