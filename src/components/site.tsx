// Shared server-rendered building blocks.
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { Magnetic, Reveal, Words } from './motion';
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

export function Section({ children, tone = 'white', id, className }: { children: ReactNode; tone?: Tone; id?: string; className?: string }) {
  return <section id={id} className={cn('relative overflow-x-clip py-20 md:py-32', tones[tone], className)}>{children}</section>;
}

export function Heading({ eyebrow, title, intro, center, className }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={cn('mb-12 max-w-4xl md:mb-16', center && 'mx-auto text-center', className)}>
      <Reveal>
        {eyebrow && <p className="eyebrow text-(--accent)">{eyebrow}</p>}
        <h2 className="h-section">{title}</h2>
        {intro && <p className={cn('mt-6 max-w-2xl text-lg text-(--muted)', center && 'mx-auto')}>{intro}</p>}
      </Reveal>
    </div>
  );
}

export function TextLink({ href, children, label, className }: { href: string; children: ReactNode; label?: string; className?: string }) {
  const external = href.startsWith('http');
  return (
    <Link href={href} aria-label={label} {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className={cn('group inline-flex min-h-8 items-center gap-1.5 font-semibold text-(--accent)', className)}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-bottom-left bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">{children}</span>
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

export function PageHero({ eyebrow, title, intro, crumbs, children }: { eyebrow: string; title: string; intro: string; crumbs: [string, string][]; children?: ReactNode }) {
  const trail: [string, string][] = [['Home', '/'], ...crumbs];
  return (
    <section className="themed relative overflow-hidden bg-ink pb-16 pt-32 text-white md:pb-24 md:pt-48 [@media(max-height:700px)]:pt-28 [@media(max-height:700px)]:pb-12">
      <JsonLd data={breadcrumbLd(trail)} />
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="animate-float absolute -right-40 -top-52 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(246_68_126/0.5),transparent_65%)]" />
      <div aria-hidden className="animate-float absolute -bottom-72 -left-40 size-[35rem] rounded-full bg-[radial-gradient(circle,rgb(140_30_160/0.35),transparent_65%)] [animation-delay:-3s]" />
      <div className="wrap relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-white/60">
          {trail.map(([name, path], i) => i < trail.length - 1
            ? <span key={path}><Link href={path} className="inline-block py-1 hover:text-white">{name}</Link> <span aria-hidden>/</span></span>
            : <span key={path} aria-current="page" className="text-white/90">{name}</span>)}
        </nav>
        <p className="eyebrow fade-in text-ember">{eyebrow}</p>
        <h1 className="max-w-5xl text-[clamp(2.1rem,min(6vw,11vh),5rem)] font-bold leading-[1.02] tracking-[-0.04em]"><Words text={title} /></h1>
        <p className="fade-in mt-7 max-w-2xl text-lg text-white/70 [--d:350ms]">{intro}</p>
        {children && <div className="fade-in mt-10 flex flex-wrap gap-3 [--d:500ms]">{children}</div>}
      </div>
    </section>
  );
}

// Native <details> keeps every answer in the HTML for search and answer engines.
export function FaqSection({ faqs, title = 'Frequently asked questions', tone = 'white' }: { faqs: Faq[]; title?: string; tone?: Tone }) {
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
    <section className="cta-band relative overflow-hidden bg-gradient-to-br from-ink via-plum to-brand py-24 text-center text-white md:py-36">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="animate-spin-slow absolute left-1/2 top-1/2 size-[56.25rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,transparent,rgb(255_142_1/0.28),transparent_35%,transparent_55%,rgb(255_138_42/0.22),transparent_80%)] blur-3xl" />
      <div className="wrap relative">
        <Reveal fx="scale">
          <h2 className="mx-auto max-w-4xl text-[clamp(2.1rem,min(6vw,11vh),5rem)] font-bold leading-[1.02] tracking-[-0.04em]">Have an Idea? Let’s Engineer What’s Next.</h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-white/85">Whether you’re building a new digital product or transforming an existing business, our team is ready to help you move forward.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Magnetic><ButtonLink href="/contact#enquiry" variant="light" size="lg" arrow>Start Your Project</ButtonLink></Magnetic>
            <Magnetic><ButtonLink href="/contact#offices" variant="outline" size="lg">Contact Our Team</ButtonLink></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
