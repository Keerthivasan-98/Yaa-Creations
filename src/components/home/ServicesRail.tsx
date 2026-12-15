'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { serviceIcons } from '../art';
import { serviceImageAlt, services } from '@/data/services';
import { Rise } from '../motion';
import { cn, wide } from '@/lib/utils';

gsap.registerPlugin(useGSAP, ScrollTrigger);
// Phone address bars resize the window while scrolling; do not re-measure the pin for that.
ScrollTrigger.config({ ignoreMobileResize: true });

const skins = [
  'bg-gradient-to-br from-[#3b0a63] to-[#15033f] text-white',
  'bg-white text-ink',
  'bg-gradient-to-br from-plum to-[#2c0752] text-white',
  'bg-[#fbd6e3] text-ink',
  'bg-ink text-white',
];

// The section pins and the cards travel sideways with the scroll, on phones too.
// While pinned it is exactly one screen tall: the heading keeps its size and the cards take the height that is left.
// Very short screens and reduced motion get a normal grid.
export default function ServicesRail() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  // Fetch all nine photos together as the section gets close: not on first load, and not one by one as cards slide in.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '100% 0px' });
    io.observe(root.current!);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!;
      el.classList.add('is-rail');
      root.current!.classList.add('is-pinned');
      const distance = () => {
        const box = el.parentElement!;
        const pad = getComputedStyle(box);
        return el.scrollWidth - (box.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight));
      };
      const tween = gsap.to(el, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      gsap.fromTo('.rail-bar', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } });
      // Keep keyboard focus visible inside the pinned track.
      const onFocus = (e: FocusEvent) => {
        const card = (e.target as HTMLElement).closest('li');
        const st = tween.scrollTrigger;
        if (!card || !st || !(e.target as HTMLElement).matches(':focus-visible')) return;
        window.scrollTo(0, st.start + Math.min(card.offsetLeft, distance()));
      };
      el.addEventListener('focusin', onFocus);
      // The pin position is measured once. Measure again if anything above changes height, or it pins over other sections.
      let timer = 0;
      const resized = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          const st = tween.scrollTrigger;
          const slot = st?.pin?.parentElement;
          if (st && slot && Math.abs(slot.getBoundingClientRect().top + window.scrollY - st.start) > 2) ScrollTrigger.refresh();
        }, 150);
      });
      resized.observe(document.body);
      return () => { window.clearTimeout(timer); resized.disconnect(); el.classList.remove('is-rail'); root.current?.classList.remove('is-pinned'); el.removeEventListener('focusin', onFocus); };
    });
  }, { scope: root });

  return (
    <div ref={root} className="group/rail overflow-hidden bg-[#f5ebf4] py-20 [&.is-pinned]:flex [&.is-pinned]:h-svh [&.is-pinned]:flex-col [&.is-pinned]:justify-center [&.is-pinned]:pb-5 [&.is-pinned]:pt-20 lg:[&.is-pinned]:pb-6 lg:[&.is-pinned]:pt-24">
      <div className="wrap shrink-0">
        <p className="eyebrow text-(--accent)">Services</p>
        <h2 className="rail-title h-section max-w-3xl"><Rise text="Technology Services Built Around *Your Business.*" /></h2>
      </div>
      <div className="wrap mt-12 group-[.is-pinned]/rail:mt-5 group-[.is-pinned]/rail:flex group-[.is-pinned]/rail:min-h-0 group-[.is-pinned]/rail:flex-col lg:group-[.is-pinned]/rail:mt-8">
        <ul ref={track} className="grid gap-5 sm:grid-cols-2 [&.is-rail]:flex [&.is-rail]:min-h-0 [&.is-rail]:w-max [&.is-rail]:shrink [&.is-rail]:basis-[26.875rem]">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            const skin = skins[i % skins.length];
            return (
              <li key={s.slug} className="[.is-rail>&]:w-[min(78vw,25rem)]">
                <Link href={`/services/${s.slug}`} aria-label={`Explore Service: ${s.name}`} data-cursor="Open"
                  className={cn('rail-card group relative flex h-full min-h-[21.25rem] flex-col overflow-hidden rounded-[28px] p-(--pad) [--pad:1.25rem] sm:[--pad:2rem] shadow-xl shadow-indigo-950/10 transition duration-500 hover:-translate-y-2 [.is-rail_&]:min-h-0', skin)}>
                  <span className="relative -mx-(--pad) -mt-(--pad) block min-h-36 flex-1 overflow-hidden [.is-rail_&]:min-h-[4.5rem]">
                    <Image src={`/images/services/${s.slug}.webp`} alt={serviceImageAlt[s.slug]} fill sizes={`${wide(25)}, (min-width: 640px) 400px, 78vw`} loading={near ? 'eager' : 'lazy'}
                      className="object-cover transition duration-700 [mask-image:linear-gradient(to_bottom,#000_60%,transparent)] group-hover:scale-105" />
                    <span className="absolute inset-x-(--pad) top-(--pad) flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-[#ffffff]/90 text-[#080131] shadow-lg"><Icon aria-hidden className="size-6" strokeWidth={1.7} /></span>
                      <span className="rounded-full bg-[#080131]/70 px-3 py-1 font-display text-sm font-bold text-[#ffffff] backdrop-blur">{String(i + 1).padStart(2, '0')}</span>
                    </span>
                  </span>
                  <h3 className="pt-3 fs-card font-bold tracking-tight">{s.name}</h3>
                  <p className="mt-2 text-sm opacity-75 sm:mt-3 sm:text-base [.is-rail_&]:line-clamp-4">{s.short}</p>
                  <span className="rail-more mt-3 inline-flex sm:mt-6 items-center gap-2 font-semibold">
                    Explore Service<span className="grid size-9 place-items-center rounded-full border border-current/30 transition group-hover:rotate-45 group-hover:bg-brand group-hover:text-white"><ArrowUpRight aria-hidden className="size-4" /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div aria-hidden className="mt-4 hidden h-1 shrink-0 overflow-hidden rounded-full bg-slate-900/10 group-[.is-pinned]/rail:block lg:mt-6"><div className="rail-bar h-full origin-left scale-x-0 bg-gradient-to-r from-brand to-ember" /></div>
      </div>
    </div>
  );
}
