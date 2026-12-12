'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { aiCapabilities } from '@/data/services';
import { cn } from '@/lib/utils';

const AiScene = dynamic(() => import('./AiScene'), { ssr: false });

export default function AiLab() {
  const [on, setOn] = useState(0);
  const [load, setLoad] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  // Fetch the 3D code only when the section is close.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div ref={stage} className="relative aspect-square w-full overflow-hidden rounded-[40px] border border-white/10 bg-[radial-gradient(circle,rgb(246_68_126/0.28),transparent_65%)]">
        {load && <AiScene focus={on} />}
        <div aria-hidden className="glass pointer-events-none absolute inset-x-4 bottom-4 rounded-2xl p-4">
          <p className="text-xs font-bold uppercase tracking-widest text-ember">Active capability</p>
          <motion.p key={on} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-1 font-display text-xl font-bold">{aiCapabilities[on][0]}</motion.p>
        </div>
      </div>
      <ul>
        {aiCapabilities.map(([title, text], i) => (
          <li key={title} className="border-b border-white/10">
            <button type="button" onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} aria-expanded={i === on} className="relative flex w-full gap-4 py-4 text-left">
              <span className={cn('pt-1 text-xs font-bold transition', i === on ? 'text-ember' : 'text-white/35')}>{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1">
                <span className={cn('block font-display text-xl font-semibold transition md:text-2xl', i === on ? 'translate-x-1 text-white' : 'text-white/55')}>{title}</span>
                <span className={cn('grid transition-all duration-500', i === on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <span className="overflow-hidden text-white/65">{text}</span>
                </span>
              </span>
              {i === on && <motion.span layoutId="ai-line" className="absolute -bottom-px left-0 h-0.5 w-full bg-gradient-to-r from-brand to-ember" />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
