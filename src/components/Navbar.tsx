'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ButtonLink } from './ui/button';
import ThemeToggle from './ThemeToggle';
import { Roll } from './type';
import { services } from '@/data/services';
import { cn } from '@/lib/utils';

type Item = { label: string; href: string; children?: [string, string][] };
const links: Item[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', children: services.map((s) => [s.name, `/services/${s.slug}`]) },
  { label: 'Products', href: '/products' },
  { label: 'Insights', href: '/insights' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Gallery', href: '/gallery' },
];

export default function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { scrollY } = useScroll();
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href));

  // The bar stays on screen: clear over the hero, solid white with the full-colour logo once scrolled.
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 20));
  useEffect(() => { dialog.current?.close(); setMenu(null); setScrolled(window.scrollY > 20); }, [path]);

  return (
    <header className="themed fixed inset-x-0 top-0 z-50 px-3 pt-3 lg:px-[calc(clamp(2rem,3.5vw,5rem)-1.25rem)]">
      <div className={cn('mx-auto flex h-16 max-w-[130.5rem] items-center justify-between gap-3 rounded-full border px-3 pl-5 transition duration-300 max-[19rem]:gap-1.5 max-[19rem]:pl-3',
        scrolled ? 'solid border-ink/10 bg-white text-ink shadow-xl shadow-ink/15' : 'border-transparent text-white')}>
        <Link href="/" aria-label="YAA Creations home" className="relative shrink-0">
          <Image src="/images/logo-light.png" alt="YAA Creations" width={141} height={44} priority className={cn('dark-only h-11 w-[8.8125rem] max-[19rem]:h-9 max-[19rem]:w-[7.25rem] transition-opacity', scrolled && 'opacity-0')} />
          <Image src="/images/logo.png" alt="" width={141} height={44} priority className={cn('dark-only absolute inset-0 h-11 w-[8.8125rem] max-[19rem]:h-9 max-[19rem]:w-[7.25rem] transition-opacity', !scrolled && 'opacity-0')} />
          <Image src="/images/logo.png" alt="YAA Creations" width={141} height={44} priority className="light-only h-11 w-[8.8125rem] max-[19rem]:h-9 max-[19rem]:w-[7.25rem]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex" onMouseLeave={() => { setHover(null); setMenu(null); }} onKeyDown={(e) => e.key === 'Escape' && setMenu(null)}>
          {links.map((l) => (
            <div key={l.href} className={cn('relative items-center rounded-full', 'flex')}
              onMouseEnter={() => { setHover(l.label); setMenu(l.children ? l.label : null); }}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
              {hover === l.label && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-current/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <Link href={l.href} aria-label={l.label} aria-current={active(l.href) ? 'page' : undefined} onClick={() => setMenu(null)}
                className={cn('relative py-2.5 pl-2 text-[13px] font-semibold xl:pl-3.5 xl:text-sm', l.children ? 'pr-1' : 'pr-2 xl:pr-3.5', scrolled ? '[--roll:var(--color-brand)]' : '[--roll:var(--color-ember)]', active(l.href) ? (scrolled ? 'text-brand' : 'text-ember') : 'opacity-85 hover:opacity-100')}>
                <Roll text={l.label} />
              </Link>
              {l.children && (
                <button type="button" aria-label={`Show ${l.label} menu`} aria-expanded={menu === l.label} onClick={() => setMenu(menu === l.label ? null : l.label)} className="relative grid size-6 place-items-center opacity-70 xl:mr-1.5">
                  <ChevronDown aria-hidden className={cn('size-3.5 transition', menu === l.label && 'rotate-180')} />
                </button>
              )}
              <AnimatePresence>
                {l.children && menu === l.label && (
                  <motion.div initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }} className="absolute left-1/2 top-full -translate-x-1/2 pt-5">
                    <ul className="solid grid w-[35rem] grid-cols-2 gap-1 rounded-3xl border border-ink/10 bg-white p-3 text-ink shadow-2xl shadow-ink/30">
                      {l.children.map(([name, href], i) => (
                        <motion.li key={href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.025 }}>
                          <Link href={href} onClick={() => setMenu(null)} className={cn('block rounded-2xl px-4 py-3 text-sm transition hover:bg-brand/10 hover:text-brand', path === href ? 'bg-brand/10 text-brand' : 'text-ink/80')}>{name}</Link>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link href="/contact" aria-label="Contact Us" className={cn('hidden whitespace-nowrap px-3 py-2 text-sm font-semibold opacity-85 hover:opacity-100 sm:block lg:hidden xl:block', scrolled ? '[--roll:var(--color-brand)]' : '[--roll:var(--color-ember)]')}><Roll text="Contact Us" /></Link>
          <ButtonLink href="/contact#enquiry" className="hidden sm:inline-flex" arrow>Let’s Talk</ButtonLink>
          <button type="button" aria-label="Open menu" onClick={() => dialog.current?.showModal()} className="grid size-11 place-items-center rounded-full bg-current/10 lg:hidden"><Menu aria-hidden /></button>
        </div>
      </div>

      {/* Native modal dialog: focus trapping and Escape for free. */}
      <dialog ref={dialog} aria-label="Menu" data-lenis-prevent className="themed m-0 ml-auto h-dvh max-h-dvh w-full max-w-sm overflow-y-auto bg-navy p-5 text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-in open:slide-in-from-right">
        <div className="flex justify-end">
          <button type="button" aria-label="Close menu" onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-full bg-white/10"><X aria-hidden /></button>
        </div>
        <nav aria-label="Mobile">
          {links.map((l, i) => (
            <div key={l.href} className="animate-in fade-in slide-in-from-right-4 border-b border-white/10 fill-mode-both" style={{ animationDelay: `${i * 45}ms` }}>
              <div className="flex items-center justify-between">
                <Link href={l.href} onClick={() => dialog.current?.close()} className={cn('flex-1 py-4 font-display text-2xl font-bold', active(l.href) && 'text-ember')}>{l.label}</Link>
                {l.children && (
                  <button type="button" aria-label={`Show ${l.label} menu`} aria-expanded={sub === l.label} onClick={() => setSub(sub === l.label ? null : l.label)} className="grid size-11 place-items-center">
                    <ChevronDown aria-hidden className={cn('transition', sub === l.label && 'rotate-180')} />
                  </button>
                )}
              </div>
              {sub === l.label && l.children?.map(([name, href]) => (
                <Link key={href} href={href} onClick={() => dialog.current?.close()} className="block py-2.5 pl-3 text-white/75">{name}</Link>
              ))}
            </div>
          ))}
        </nav>
        <ButtonLink href="/contact#enquiry" size="lg" className="mt-6 w-full" onClick={() => dialog.current?.close()}>Let’s Talk</ButtonLink>
        <ButtonLink href="/contact" variant="outline" size="lg" className="mt-3 w-full" onClick={() => dialog.current?.close()}>Contact Us</ButtonLink>
      </dialog>
    </header>
  );
}
