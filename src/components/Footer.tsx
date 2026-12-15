import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone, Users } from 'lucide-react';
import { LocalTime } from './chrome';
import { Arc, Reveal, Rise } from './motion';
import { Roll, Spark } from './type';
import { products } from '@/data/products';
import { site, tel } from '@/data/site';

const columns: [string, [string, string][]][] = [
  ['Company', [['About Us', '/about'], ['Our Team', '/about#team'], ['Achievements', '/achievements'], ['Gallery', '/gallery'], ['Careers', '/careers']]],
  ['Services', [['AI & Machine Learning', '/services/ai-machine-learning'], ['Custom Software Development', '/services/custom-software-development'], ['Web Development', '/services/web-application-development'], ['Mobile App Development', '/services/mobile-app-development'], ['UI/UX Design', '/services/ui-ux-design']]],
  ['Products', [...products.map((p): [string, string] => [p.name, `/products#${p.slug}`]), ['All products', '/products']]],
  ['Learn', [['Blog', '/insights'], ['FAQs', '/faqs'], ['Contact Us', '/contact']]],
];
const link = 'inline-flex min-h-9 items-center py-1 text-sm text-white/70 transition hover:translate-x-1 hover:text-white [--roll:var(--color-ember)]';
const card = 'group/c flex min-h-[4.25rem] items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:-translate-y-0.5 hover:border-brand/60 hover:bg-white/[0.08]';
const tile = 'grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-plum text-[#fff] transition group-hover/c:scale-105';
const label = 'block text-xs font-semibold uppercase tracking-wider text-white/60';

export default function Footer() {
  const offices = site.offices.map((o) => o.city).join(' · ');
  return (
    <footer className="themed relative bg-ink text-white">
      <Arc className="bg-ink" />
      <div className="relative overflow-hidden pt-20">
        <div aria-hidden className="grain" />
        {/* A soft colour wash from the logo palette and a thin gradient edge, so the footer reads as the end of the page rather than a block of links. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute -left-32 top-24 size-[30rem] rounded-full bg-brand/15 blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-32 size-[28rem] rounded-full bg-plum/30 blur-[110px]" />

        <div className="wrap relative">
          <div className="grid gap-12 pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] lg:gap-16">
            <div className="flex flex-col gap-7">
              <div>
                <Image src="/images/logo-light.png" alt="YAA Creations" width={199} height={62} className="dark-only h-[3.875rem] w-[12.4375rem]" />
                <Image src="/images/logo.png" alt="YAA Creations" width={199} height={62} className="light-only h-[3.875rem] w-[12.4375rem]" />
                <p className="mt-5 max-w-[22ch] font-display text-2xl font-bold leading-tight tracking-tight text-balance sm:text-3xl">{site.tagline}</p>
              </div>

              <ul className="grid gap-3 sm:max-lg:grid-cols-2 xl:grid-cols-2">
                <li><a href={`mailto:${site.email}`} className={card}><span className={tile}><Mail aria-hidden className="size-[1.125rem]" /></span><span className="min-w-0"><span className={label}>Write to us</span><span className="block text-sm font-semibold [overflow-wrap:anywhere]">{site.email}</span></span></a></li>
                <li><a href={tel(site.phone)} className={card}><span className={tile}><Phone aria-hidden className="size-[1.125rem]" /></span><span className="min-w-0"><span className={label}>Call us</span><span className="block text-sm font-semibold [overflow-wrap:anywhere]">{site.phone}</span></span></a></li>
                <li><a href={`mailto:${site.hrEmail}`} className={card}><span className={tile}><Users aria-hidden className="size-[1.125rem]" /></span><span className="min-w-0"><span className={label}>Careers</span><span className="block text-sm font-semibold [overflow-wrap:anywhere]">{site.hrEmail}</span></span></a></li>
                <li><Link href="/contact#offices" className={card}><span className={tile}><MapPin aria-hidden className="size-[1.125rem]" /></span><span className="min-w-0"><span className={label}>Offices</span><span className="block text-sm font-semibold [overflow-wrap:anywhere]">{offices}</span></span></Link></li>
              </ul>

              <ul className="flex flex-wrap gap-2">
                {Object.entries(site.social).map(([n, url]) => (
                  <li key={n}>
                    <a href={url} target="_blank" rel="noopener" aria-label={n} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 pl-5 pr-4 text-sm font-semibold transition hover:border-brand hover:bg-brand hover:text-[#fff]">
                      <Roll text={n} /><ArrowUpRight aria-hidden className="size-3.5 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 self-start sm:gap-x-10 xl:grid-cols-[1fr_1.5fr_1fr_0.8fr]">
              {columns.map(([title, links]) => (
                <nav key={title} aria-label={title} className="min-w-0">
                  <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-ember"><Spark className="size-2.5 shrink-0" />{title}</h2>
                  <ul>{links.map(([n, href]) => <li key={href}><Link href={href} aria-label={n} className={link}><Roll text={n} /></Link></li>)}</ul>
                </nav>
              ))}
            </div>
          </div>

          {/* The wordmark rises letter by letter as the page ends. Sized from its own box so it always spans the columns exactly. */}
          <div className="@container">
            <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[13.4cqw] font-bold leading-none tracking-[-0.05em]">
              <Rise by="letter" text="YAA CREATIONS" letterClass="bg-gradient-to-b from-white/30 to-white/0 bg-clip-text text-transparent" />
            </p>
          </div>
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 py-6 pr-20 text-sm text-white/60 sm:pr-24">
              <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
              <span className="inline-flex items-center gap-2"><Spark className="size-3 animate-twinkle text-ember" />Tamil Nadu, India · <LocalTime /></span>
              <span className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link href="/privacy-policy" className="inline-block py-1 hover:text-white">Privacy Policy</Link>
                <Link href="/terms-and-conditions" className="inline-block py-1 hover:text-white">Terms &amp; Conditions</Link>
                <a href="#main" aria-label="Back to top" className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-[#fff]"><ArrowUp aria-hidden className="size-4" /></a>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
