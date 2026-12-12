'use client';
import { useEffect, useRef, useState } from 'react';
import { products } from '@/data/products';
import { cn } from '@/lib/utils';

/** Stays under the navbar and marks the product currently on screen. */
export default function ProductNav() {
  const [on, setOn] = useState(products[0].slug);
  const list = useRef<HTMLUListElement>(null);
  // On narrow screens the bar scrolls sideways: keep the current product in its middle without moving the page.
  useEffect(() => {
    const ul = list.current;
    const tab = ul?.querySelector<HTMLElement>('[aria-current]')?.parentElement;
    if (ul && tab) ul.scrollTo({ left: tab.offsetLeft - (ul.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
  }, [on]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-35% 0px -55% 0px' });
    products.forEach((p) => { const el = document.getElementById(p.slug); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Products on this page" className="sticky top-[5.25rem] z-30 mb-8 md:mb-12">
      <ul ref={list} className="relative mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-(--line) bg-white/90 p-1.5 shadow-xl shadow-indigo-950/10 backdrop-blur-md [scrollbar-width:none]">
        {products.map((p) => (
          <li key={p.slug} className="shrink-0">
            <a href={`#${p.slug}`} aria-current={on === p.slug ? 'true' : undefined} className={cn('flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition', on === p.slug ? 'bg-gradient-to-r from-brand to-plum text-[#fff]' : 'text-[#4f466b] hover:bg-brand/10')}>{p.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
