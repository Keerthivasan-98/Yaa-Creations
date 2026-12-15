'use client';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { aiCapabilities } from '@/data/services';
import { Orbits, Spark } from '../type';
import { cn } from '@/lib/utils';

const AiScene = dynamic(() => import('./AiScene'), { ssr: false });

/** The still version of the scene, for browsers that cannot draw 3D. */
const Flat = () => (
  <div aria-hidden className="absolute inset-0 grid place-items-center">
    <Orbits className="absolute inset-0 m-auto size-[92%] text-white" />
    <Spark className="size-14 animate-twinkle text-ember" />
  </div>
);

/** If the 3D scene fails to start, the still version takes its place and the rest of the page carries on. */
class Safe extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Flat /> : this.props.children; }
}

const canDraw3d = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
};

export default function AiLab() {
  const [on, setOn] = useState(0);
  const [scene, setScene] = useState<'wait' | '3d' | 'flat'>('wait');
  const stage = useRef<HTMLDivElement>(null);
  // Fetch the 3D code only when the section is close, and only where it can run.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setScene(canDraw3d() ? '3d' : 'flat'); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div ref={stage} className="relative aspect-square w-full overflow-hidden rounded-[40px] border border-white/10 bg-[radial-gradient(circle,rgb(246_68_126/0.28),transparent_65%)]">
        {scene === '3d' && <Safe><AiScene focus={on} /></Safe>}
        {scene === 'flat' && <Flat />}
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
