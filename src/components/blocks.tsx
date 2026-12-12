// Sections shared by the homepage and inner pages.
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Cover } from './art';
import { Reveal, Spotlight } from './motion';
import { TextLink } from './site';
import { ButtonLink } from './ui/button';
import { products } from '@/data/products';
import { reasons, testimonials } from '@/data/site';
import { formatDate, type Post } from '@/data/posts';
import { highlights, press, publicProjects } from '@/data/press';
import { cn } from '@/lib/utils';

const productSkins = ['from-[#fdedf3] to-[#f9c6d8]', 'from-[#fff4e2] to-[#ffd699]'];

/** Short cards that stick and stack over one another while scrolling. Full detail stays on /products. */
export function ProductTeasers() {
  return (
    <ul className="space-y-8">
      {products.map((p, i) => (
        <li key={p.slug} className="top-[calc(5.25rem+var(--i)*0.75rem)] [@media(min-height:600px)]:sticky lg:top-[calc(6.5rem+var(--i)*1.25rem)]" style={{ '--i': i } as CSSProperties}>
          <article className="grid overflow-hidden rounded-[36px] border border-(--line) bg-white text-ink shadow-[0_-10px_60px_-30px_rgba(30,20,100,.45)] [@media(min-height:600px)]:flex [@media(min-height:600px)]:h-[min(34rem,calc(100svh-9.5rem))] [@media(min-height:600px)]:flex-col lg:!grid lg:!h-[min(27.5rem,calc(100svh-12.5rem))] lg:grid-cols-2">
            <div className={cn('relative flex h-60 min-h-0 items-center justify-center overflow-hidden bg-gradient-to-br [@media(min-height:600px)]:h-auto [@media(min-height:600px)]:flex-1', productSkins[i % 2], i % 2 && 'lg:order-last')}>
              <Reveal fx="scale" className="flex size-full items-center justify-center">
                <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes="(max-width: 1024px) 90vw, 600px"
                  className={cn('drop-shadow-2xl transition duration-700 hover:-translate-y-2', p.frame === 'phone' ? 'h-full w-auto max-w-full self-end object-contain object-bottom pt-4 lg:pt-8' : 'h-full w-full object-contain p-3 md:p-8')} />
              </Reveal>
            </div>
            <div className="flex flex-col justify-center gap-2 p-5 md:gap-4 md:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{p.category}</p>
              <h3 className="text-3xl font-bold tracking-tight md:text-5xl">{p.name}</h3>
              <p className="text-base text-[#4f466b] md:text-lg">{p.tagline}</p>
              <div className="flex flex-wrap gap-2 pt-1 md:gap-3 md:pt-2">
                <ButtonLink href={`/products#${p.slug}`} aria-label={`Product details: ${p.name}`}>Product details</ButtonLink>
                <ButtonLink href={p.url} variant="outline" aria-label={`${p.cta}: ${p.name} official website`} arrow>{p.cta}</ButtonLink>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}

const bento = ['md:col-span-2 lg:row-span-2', '', '', '', '', 'lg:col-span-2', 'lg:col-span-2'];
export function WhyChoose() {
  return (
    <ul className="grid auto-rows-[minmax(13rem,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
      {reasons.map((r, i) => (
        <li key={r.title} className={bento[i]}>
          <Reveal fx="scale" delay={(i % 4) * 80} className="h-full">
            {i === 0 ? (
              <div className="group relative flex h-full min-h-[26.25rem] flex-col justify-end overflow-hidden rounded-[32px] p-8 text-white">
                <Image src="/images/team-office.webp" alt="The YAA Creations team together at the office" fill sizes="(max-width: 900px) 100vw, 640px" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <h3 className="relative text-3xl font-bold">{r.title}</h3>
                <p className="relative mt-2 text-white/80">{r.text}</p>
              </div>
            ) : (
              <Spotlight className="flex h-full flex-col rounded-[32px] border border-(--line) bg-white p-7 text-ink transition duration-300 hover:-translate-y-1.5 hover:border-brand">
                <span className="font-display text-sm font-bold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-auto pt-6 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{r.text}</p>
              </Spotlight>
            )}
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {testimonials.map((t) => (
        <figure key={t.name} className="rounded-[32px] border border-(--line) p-8">
          <blockquote className="font-display text-2xl">“{t.quote}”</blockquote>
          <figcaption className="mt-6"><b>{t.name}</b>, {t.role}, {t.company}<p className="text-sm text-(--muted)">{t.context}</p></figcaption>
        </figure>
      ))}
    </div>
  );
}

export function PostCard({ post, featured }: { post: Post; featured?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-(--line) bg-white text-ink transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-950/20">
      <div className={cn('overflow-hidden', featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[20rem] lg:flex-1' : 'aspect-[400/220]')}>
        <div className="size-full transition duration-700 group-hover:scale-110"><Cover seed={post.art} label={post.category} /></div>
      </div>
      <div className={cn('flex flex-col p-6', !featured && 'flex-1', featured && 'md:p-8')}>
        <p className="text-sm text-slate-500"><b className="text-brand">{post.category}</b> · <time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <h3 className={cn('mt-2 font-bold tracking-tight', featured ? 'text-3xl' : 'text-xl')}>
          <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
        </h3>
        <p className="mb-4 mt-2 text-slate-600">{post.excerpt}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 font-semibold text-brand">Read Article<ArrowUpRight className="size-4 transition group-hover:rotate-45" /></span>
      </div>
    </article>
  );
}

export { TextLink };

const pressSkins = [
  'bg-gradient-to-br from-[#3b0a63] to-ink text-white',
  'bg-gradient-to-br from-brand to-plum text-white',
  'bg-white text-ink',
];

/** Press figures, article cards that stack while scrolling, and the public-sector work they report. */
export function Achievements() {
  return (
    <>
      <dl className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.label} fx="scale" delay={i * 90} className="h-full">
            <div className="flex h-full flex-col-reverse justify-end rounded-[28px] border border-(--line) bg-white p-6 md:p-8">
              <dt className="mt-2 text-sm text-(--muted)">{h.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight text-brand md:text-5xl">{h.value}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <ul className="space-y-8">
        {press.map((p, i) => (
          <li key={p.url} className="top-[calc(5.25rem+var(--i)*0.75rem)] [@media(min-height:600px)]:sticky lg:top-[calc(6.5rem+var(--i)*1.25rem)]" style={{ '--i': i } as CSSProperties}>
            <a href={p.url} target="_blank" rel="noopener" aria-label={`Read the article in ${p.publication}: ${p.title}`}
              className={cn('group grid gap-3 overflow-hidden rounded-[28px] border border-white/10 p-6 md:gap-6 shadow-[0_-10px_60px_-30px_rgba(30,20,100,.55)] md:p-12 lg:min-h-[20rem] lg:grid-cols-[1fr_1.3fr] lg:gap-12', pressSkins[i % 3])}>
              <Reveal fx="left">
                <p className="font-display text-3xl font-bold leading-none tracking-tight md:text-6xl">{p.publication}</p>
                <time dateTime={p.date} className="mt-4 block text-sm opacity-70">{formatDate(p.date)}</time>
              </Reveal>
              <div className="flex flex-col justify-center gap-4">
                <h3 className="text-xl font-bold leading-snug md:text-3xl">{p.title}</h3>
                <p className="text-base opacity-80 md:text-lg">{p.note}</p>
                <span className="inline-flex items-center gap-2 font-semibold">Read article<span className="grid size-10 place-items-center rounded-full border border-current/30 transition group-hover:rotate-45"><ArrowUpRight aria-hidden className="size-4" /></span></span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <h3 className="mb-5 mt-16 text-2xl font-bold">Public-sector work</h3>
      <ul className="grid gap-5 md:grid-cols-2">
        {publicProjects.map(([t, d], i) => (
          <li key={t}>
            <Reveal delay={i * 120}>
              <div className="border-t-2 border-brand pt-5">
                <h4 className="text-lg font-bold">{t}</h4>
                <p className="mt-1 text-(--muted)">{d}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
