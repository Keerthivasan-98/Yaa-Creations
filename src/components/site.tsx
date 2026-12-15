// Shared server-rendered building blocks.
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { Arc, Magnetic, Reveal, Rise, Words } from './motion';
import { Orbits, Roll } from './type';
import { ButtonLink } from './ui/button';
import type { Faq } from '@/data/site';
import { breadcrumbLd, faqLd } from '@/lib/seo';
import { cn } from '@/lib/utils';

const tones = {
  ink: 'themed bg-ink text-white [--muted:#bfb4da] [--line:rgb(255_255_255/0.12)] [--accent:#ffab45]',
  paper: 'bg-paper text-ink [--muted:#4f466b] [--line:#e8deea] [--accent:#c01a55]',
  white: 'bg-white text-ink [--muted:#4f466b] [--line:#ede5ef] [--accent:#c01a55]',
};
export type Tone = keyof typeof tones;
const fills: Record<Tone, string> = { ink: 'bg-ink', paper: 'bg-paper', white: 'bg-white' };

/** `arc` gives the section a curved top edge that flattens as it scrolls up over the section before it. */
export function Section({ children, tone = 'white', id, className, arc }: { children: ReactNode; tone?: Tone; id?: string; className?: string; arc?: boolean }) {
  return <section id={id} className={cn('relative overflow-x-clip py-20 md:py-32', tones[tone], className)}>{arc && <Arc className={fills[tone]} />}{children}</section>;
}

export function Heading({ eyebrow, title, intro, center, className }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={cn('mb-12 max-w-4xl md:mb-16', center && 'mx-auto text-center', className)}>
      {eyebrow && <Reveal><p className="eyebrow text-(--accent)">{eyebrow}</p></Reveal>}
      {/* A text title rises word by word; `*marked*` words take the serif accent. */}
      {typeof title === 'string' ? <h2 className="h-section"><Rise text={title} /></h2> : <Reveal><h2 className="h-section">{title}</h2></Reveal>}
      {intro && <Reveal delay={160}><p className={cn('mt-6 max-w-2xl text-lg text-(--muted)', center && 'mx-auto')}>{intro}</p></Reveal>}
    </div>
  );
}

export function TextLink({ href, children, label, className }: { href: string; children: ReactNode; label?: string; className?: string }) {
  const external = href.startsWith('http');
  const text = typeof children === 'string' ? children : null;
  return (
    <Link href={href} aria-label={label ?? text ?? undefined} {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className={cn('group inline-flex min-h-8 items-center gap-1.5 font-semibold text-(--accent)', className)}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-bottom-left bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">{text ? <Roll text={text} /> : children}</span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
    </Link>
  );
}

export function Chips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((t) => <li key={t} className="rounded-full border border-(--line) px-4 py-1.5 text-sm font-medium">{t}</li>)}
    </ul>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** `article` sets the headline in the smaller size kept for long titles. */
export function PageHero({ eyebrow, title, intro, crumbs, article, children }: { eyebrow: string; title: string; intro: string; crumbs: [string, string][]; article?: boolean; children?: ReactNode }) {
  const trail: [string, string][] = [['Home', '/'], ...crumbs];
  return (
    <section className="themed relative overflow-hidden bg-ink pb-16 pt-32 text-white md:pb-24 md:pt-48 [@media(max-height:700px)]:pt-28 [@media(max-height:700px)]:pb-12">
      <JsonLd data={breadcrumbLd(trail)} />
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="animate-float absolute -right-40 -top-52 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(246_68_126/0.5),transparent_65%)]" />
      <div aria-hidden className="animate-float absolute -bottom-72 -left-40 size-[35rem] rounded-full bg-[radial-gradient(circle,rgb(140_30_160/0.35),transparent_65%)] [animation-delay:-3s]" />
      <Orbits className="pointer-events-none absolute -right-[18%] top-1/2 w-[min(52rem,95vw)] -translate-y-1/2 text-white max-md:opacity-50" />
      <div aria-hidden className="grain" />
      <div className="wrap intro-settle relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-white/60">
          {trail.map(([name, path], i) => i < trail.length - 1
            ? <span key={path}><Link href={path} className="inline-block py-1 hover:text-white">{name}</Link> <span aria-hidden>/</span></span>
            : <span key={path} aria-current="page" className="text-white/90">{name}</span>)}
        </nav>
        <p className="eyebrow fade-in text-ember">{eyebrow}</p>
        <h1 className={cn('max-w-5xl font-bold tracking-[-0.04em]', article ? 'fs-article leading-[1.08]' : 'fs-page leading-[1.02]')}><Words text={title} /></h1>
        <p className="fade-in mt-7 max-w-2xl text-lg text-white/70 [--d:350ms]">{intro}</p>
        {children && <div className="fade-in mt-10 flex flex-wrap gap-3 [--d:500ms]">{children}</div>}
      </div>
    </section>
  );
}

// Native <details> keeps every answer in the HTML for search and answer engines.
export function FaqSection({ faqs, title = 'Frequently asked *questions*', tone = 'white' }: { faqs: Faq[]; title?: string; tone?: Tone }) {
  return (
    <Section tone={tone} id="faq">
      <JsonLd data={faqLd(faqs)} />
      <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Heading eyebrow="FAQs" title={title} className="lg:mb-0" />
        <div>
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group border-b border-(--line)">
                <summary className="flex list-none items-center justify-between gap-4 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-semibold">{f.q}</h3>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-(--line) transition group-open:rotate-45 group-open:bg-brand group-open:text-white"><Plus aria-hidden className="size-4" /></span>
                </summary>
                <p className="animate-in fade-in slide-in-from-top-2 pb-6 text-(--muted)">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band relative bg-ink text-center text-white">
      <Arc className="bg-ink" />
      <div className="relative overflow-hidden py-24 md:py-36">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(75%_95%_at_50%_118%,#d6245f_0%,rgb(91_18_128/0.9)_36%,transparent_72%)]" />
        <div aria-hidden className="grid-lines absolute inset-0" />
        <Orbits className="pointer-events-none absolute left-1/2 top-1/2 w-[min(70rem,170vw)] -translate-x-1/2 -translate-y-1/2 text-white" />
        <div aria-hidden className="grain" />
        <div className="wrap relative">
          <h2 className="mx-auto max-w-5xl fs-cta font-bold leading-none tracking-[-0.045em]"><Rise text="Have an Idea? Let’s *Engineer What’s Next.*" /></h2>
          <Reveal delay={150}><p className="mx-auto mt-7 max-w-2xl text-lg text-white/85">Whether you’re building a new digital product or transforming an existing business, our team is ready to help you move forward.</p></Reveal>
          <Reveal fx="scale" delay={250} className="mt-10 flex flex-col items-center gap-6 md:mt-12">
            <Magnetic>
              <Link href="/contact#enquiry" aria-label="Start Your Project" className="group relative grid size-44 place-items-center rounded-full md:size-52">
                <svg aria-hidden viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 size-full">
                  <defs><path id="orb-ring" d="M100 100m-88 0a88 88 0 1 1 176 0a88 88 0 1 1-176 0" /></defs>
                  <text className="fill-white/80 text-[12.5px] font-bold uppercase tracking-[0.3em]"><textPath href="#orb-ring" textLength="546">We Make IT Happen ✦ We Make IT Happen ✦</textPath></text>
                </svg>
                <span className="solid grid size-[66%] place-items-center rounded-full bg-white text-ink shadow-[0_20px_60px_-15px_rgb(246_68_126/0.9)] transition duration-500 group-hover:scale-105 group-hover:bg-ember">
                  <span className="flex flex-col items-center font-display text-base font-bold leading-tight md:text-lg">
                    <span>Start Your</span><span>Project</span>
                    <ArrowUpRight aria-hidden className="mt-1 size-6 transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </span>
              </Link>
            </Magnetic>
            <ButtonLink href="/contact#offices" variant="outline" size="lg">Contact Our Team</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
