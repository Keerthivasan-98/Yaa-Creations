'use client';
// The gallery: two film strips that travel with the scroll, a wall of tilted prints and a full-screen viewer.
import { useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useStill } from './motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { photos, src, type Photo } from '@/data/gallery';
import { cn, wide } from '@/lib/utils';

/** Decorative: the same photos appear, captioned, on the wall below. */
export function FilmStrips() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const right = useTransform(scrollYProgress, [0, 1], ['-35%', '0%']);
  const half = Math.ceil(photos.length / 2);
  return (
    <div ref={ref} aria-hidden className="themed overflow-hidden bg-ink py-8 md:py-14">
      <div className="-rotate-3 space-y-3 md:space-y-5">
        {[photos.slice(0, half), photos.slice(half)].map((row, r) => (
          <motion.div key={r} style={{ x: still ? '0%' : r ? right : left }} className="flex w-max gap-3 border-y-[0.625rem] border-dashed border-black/40 bg-black/40 py-3 md:gap-5">
            {row.map((p) => (
              <div key={p.file} className="relative h-28 w-44 shrink-0 overflow-hidden rounded-lg sm:h-40 sm:w-60 lg:h-56 lg:w-80">
                <Image src={src(p)} alt="" fill sizes={`${wide(20)}, 320px`} className="object-cover" />
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const tilt = [-4, 2.5, -1.5, 3.5, -3, 1.5];
const filters = ['All', ...new Set(photos.map((p) => p.category))];

export function PhotoWall() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<number | null>(null);
  const [way, setWay] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = photos.filter((p) => filter === 'All' || p.category === filter);
  const current: Photo | undefined = open === null ? undefined : list[open];

  const show = (i: number) => { setOpen(i); dialog.current?.showModal(); };
  const step = (by: number) => { setWay(by); setOpen((i) => (i === null ? i : (i + by + list.length) % list.length)); };

  return (
    <>
      <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
            className={cn('relative min-h-11 rounded-full border border-(--line) px-5 text-sm font-semibold', filter === f && 'border-transparent text-white')}>
            {filter === f && <motion.span layoutId="photo-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-plum" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
            <span className="relative">{f}</span>
          </button>
        ))}
      </div>

      <ul className="columns-2 gap-4 md:columns-3 md:gap-7 xl:columns-4">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li key={p.file} layout="position" className="mb-4 break-inside-avoid md:mb-7"
              initial={{ opacity: 0, y: 60, rotate: tilt[i % tilt.length] * 3, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, rotate: tilt[i % tilt.length], scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              exit={{ opacity: 0, scale: 0.85 }}
              whileHover={{ rotate: 0, scale: 1.05, zIndex: 10 }} whileTap={{ rotate: 0, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}>
              <button type="button" onClick={() => show(i)} data-cursor="View" aria-label={`Open photo: ${p.caption}`}
                className="relative block w-full rounded-md bg-white p-2 pb-3 text-center shadow-[0_18px_40px_-18px_rgba(8,1,49,.45)] md:p-3 md:pb-4">
                {/* a strip of tape holding the print */}
                <span aria-hidden className={cn('absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 backdrop-blur-sm', i % 2 ? 'rotate-3 bg-ember/45' : '-rotate-3 bg-pink/40')} />
                <Image src={src(p)} alt={p.caption} width={p.width} height={p.height} sizes={`(max-width: 768px) 46vw, (max-width: 1280px) 30vw, ${wide(17)}, 320px`} className="h-auto w-full rounded-sm" />
                <span className="mt-2 block font-display text-xs font-semibold text-ink sm:text-sm">{p.caption}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <dialog ref={dialog} aria-label="Photo viewer" data-lenis-prevent onClose={() => setOpen(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-ink/95 p-0 text-white backdrop:bg-black/80">
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 p-3">
              <p className="pl-2 text-sm text-white/65">{open! + 1} / {list.length}</p>
              <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-full bg-white/10"><X aria-hidden /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              <AnimatePresence initial={false} custom={way} mode="popLayout">
                <motion.div key={current.file} custom={way} className="absolute inset-0 touch-pan-y"
                  variants={{ in: (d: number) => ({ x: d * 300, opacity: 0, rotate: d * 5 }), on: { x: 0, opacity: 1, rotate: 0 }, out: (d: number) => ({ x: d * -300, opacity: 0, rotate: d * -5 }) }}
                  initial="in" animate="on" exit="out" transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
                  onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) step(info.offset.x < 0 ? 1 : -1); }}>
                  <Image src={src(current)} alt={current.caption} fill sizes="100vw" draggable={false} className="object-contain px-3" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-brand"><ChevronLeft aria-hidden /></button>
              <p className="text-center font-display font-semibold">{current.caption}<span className="block text-xs font-normal text-white/55">{current.category}</span></p>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-brand"><ChevronRight aria-hidden /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
