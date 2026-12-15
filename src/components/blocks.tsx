// Sections shared by the homepage and inner pages.
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Cover } from './art';
import { Reveal, Spotlight } from './motion';
import { TextLink } from './site';
import { Spark } from './type';
import { ButtonLink } from './ui/button';
import { products } from '@/data/products';
import { reasons, testimonials } from '@/data/site';
import { formatDate, type Post } from '@/data/posts';
import { highlights, press, publicProjects } from '@/data/press';
import { cn, wide } from '@/lib/utils';

// One deep tone of the logo palette per product, dark enough for white text. Neighbours differ, so every tab in the pile stands out.
const teaserSkins = [
  'from-[#c81e58] to-[#6d1157]',
  'from-[#b04a08] to-[#8c1746]',
  'from-[#64178c] to-[#2a0a5e]',
  'from-[#a8155a] to-[#4b0f63]',
  'from-[#1d0a52] to-[#080131]',
];

/**
 * Cards that stick and stack over one another while scrolling. The top bar of a covered card stays in view as a named tab,
 * so the pile ends up listing every product (sizes: .stack in globals.css). Full detail stays on /products.
 */
export function ProductTeasers() {
  return (
    <ul className="stack" style={{ '--count': products.length } as CSSProperties}>
      {products.map((p, i) => (
        <li key={p.slug} style={{ '--i': i } as CSSProperties}>
          <article className={cn('stack-card group relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br text-white shadow-[0_-14px_50px_-22px_rgba(8,1,49,.75)] ring-1 ring-inset ring-white/15 md:rounded-[36px] [&_:focus-visible]:outline-white', teaserSkins[i % teaserSkins.length])}>
            <header className="stack-tab flex items-center justify-between gap-4 px-5 md:px-8 lg:px-12">
              <h3 className="shrink-0 text-lg font-bold tracking-tight md:text-2xl">
                <Link href={`/products#${p.slug}`} className="inline-flex h-[calc(var(--tab)-1px)] items-center gap-2.5"><Spark className="size-3.5 transition duration-500 group-hover:rotate-90 md:size-4" />{p.name}</Link>
              </h3>
              <p className="truncate text-xs font-semibold text-white/90 sm:text-sm"><span className="max-[20rem]:hidden sm:hidden">{p.industry}</span><span className="max-sm:hidden">{p.category}</span></p>
            </header>

            <div className="stack-body">
              <div className={cn('relative min-h-0', i % 2 && 'lg:order-last')}>
                <span aria-hidden className="absolute left-1/2 top-1/2 size-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full md:size-[22rem] lg:size-[30rem] bg-[radial-gradient(circle,rgb(255_190_150/0.42),transparent_68%)]" />
                <Spark className="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 text-white/[0.07] transition duration-1000 group-hover:rotate-45" />
                {/* The picture runs off the bottom of the card; below lg, where the text follows it, it fades out instead. */}
                <div className="relative size-full overflow-hidden max-lg:[mask-image:linear-gradient(#000_84%,transparent)]">
                  <Reveal fx="scale" className="flex size-full justify-center">
                    {p.frame === 'phone' ? (
                      <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes={`(max-width: 1023px) 60vw, ${wide(28)}, 440px`}
                        className={cn('mt-4 h-auto self-start drop-shadow-2xl transition duration-700 group-hover:-translate-y-2 lg:mt-8', p.imageSize[1] / p.imageSize[0] > 1.5 ? 'w-[min(46%,18rem)]' : 'w-[min(78%,29rem)]')} />
                    ) : (
                      <div className="mt-5 w-[88%] self-start overflow-hidden rounded-xl bg-white shadow-[0_35px_60px_-20px_rgb(0_0_0/0.7)] transition duration-700 group-hover:-translate-y-2 md:w-[min(88%,34rem)] lg:mt-10 lg:rounded-2xl">
                        <div aria-hidden className="flex items-center gap-1.5 px-3 py-2">
                          {['bg-pink', 'bg-ember', 'bg-ink/20'].map((c) => <span key={c} className={cn('size-2 rounded-full', c)} />)}
                          <span className="ml-2 truncate rounded-full bg-paper px-2.5 py-0.5 text-xs text-[#4f466b]">{new URL(p.url).hostname}</span>
                        </div>
                        <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes={`(max-width: 1023px) 85vw, ${wide(34)}, 540px`} className="h-auto w-full" />
                      </div>
                    )}
                  </Reveal>
                </div>
              </div>

              <div className="stack-text relative flex flex-col justify-center gap-3 p-5 max-lg:pt-3 md:gap-5 md:p-8 lg:p-12">
                <p className="max-w-[17ch] font-display fs-statement sm:max-lg:max-w-none font-bold leading-[1.08] tracking-tight text-balance">{p.tagline}</p>
                {/* The home headline's product ring names the first two features; these are the next three. */}
                <ul className="flex flex-col gap-1.5 sm:max-lg:flex-row sm:max-lg:flex-wrap sm:max-lg:gap-x-6 lg:gap-2.5">
                  {p.features.slice(2, 5).map(([f, , Icon]) => (
                    <li key={f} className="flex items-center gap-3 text-sm font-medium text-white/90 md:text-base"><Icon aria-hidden className="size-4 shrink-0 text-[#ffc98a] md:size-5" />{f}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-1 md:gap-3 md:pt-2">
                  <ButtonLink href={`/products#${p.slug}`} variant="light" className="max-sm:px-3.5 max-[23.4rem]:px-3 max-[23.4rem]:[&>svg]:hidden" aria-label={`Product details: ${p.name}`}>Product details</ButtonLink>
                  <ButtonLink href={p.url} variant="outline" className="max-sm:px-3.5 max-[23.4rem]:px-3 max-[23.4rem]:[&>svg]:hidden" aria-label={`${p.cta}: ${p.name} official website`} arrow>{p.cta}</ButtonLink>
                </div>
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
                <Image src="/images/team-office.webp" alt="The YAA Creations team together at the office" fill sizes={`(max-width: 900px) 100vw, ${wide(38)}, 640px`} className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <h3 className="relative fs-card font-bold">{r.title}</h3>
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
    <article data-cursor="Read" className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-(--line) bg-white text-ink transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-950/20">
      <div className={cn('overflow-hidden', featured ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[20rem] lg:flex-1' : 'aspect-[400/220]')}>
        <div className="size-full transition duration-700 group-hover:scale-110"><Cover seed={post.art} label={post.category} /></div>
      </div>
      <div className={cn('flex flex-col p-6', !featured && 'flex-1', featured && 'md:p-8')}>
        <p className="text-sm text-slate-500"><b className="text-brand">{post.category}</b> · <time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <h3 className={cn('mt-2 font-bold tracking-tight', featured ? 'fs-title' : 'text-xl')}>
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
            <div className="flex h-full flex-col-reverse justify-end rounded-[28px] border border-(--line) bg-white p-5 md:p-8">
              <dt className="mt-2 text-sm text-(--muted)">{h.label}</dt>
              <dd className="whitespace-nowrap font-display fs-name font-bold tracking-tight text-brand max-[20rem]:text-2xl">{h.value}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      {/* The cards stack only on screens tall enough to show a stuck card whole. With the image on top (below lg) a card grows
          with the screen width, so each width range has the height its tallest stuck card needs. */}
      <ul className="space-y-8">
        {press.map((p, i) => (
          <li key={p.url} className="top-[calc(5.25rem+var(--i)*0.75rem)] max-[480px]:[@media(min-height:625px)]:sticky min-[480px]:max-md:[@media(min-height:740px)]:sticky md:max-lg:[@media(min-height:910px)]:sticky lg:top-[calc(6.5rem+var(--i)*1.25rem)] lg:[@media(min-height:600px)]:sticky" style={{ '--i': i } as CSSProperties}>
            <a href={p.url} target="_blank" rel="noopener" data-cursor="Read" aria-label={`Read the article in ${p.publication}: ${p.title}`}
              className={cn('group grid gap-4 overflow-hidden rounded-[28px] border border-white/10 p-6 shadow-[0_-10px_60px_-30px_rgba(30,20,100,.55)] md:gap-8 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12', pressSkins[i % 3])}>
              <Reveal fx="scale">
                <div className="overflow-hidden rounded-2xl ring-1 ring-current/15">
                  <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes={`(max-width: 1023px) 85vw, (max-width: 1279px) 36vw, ${wide(28)}, 450px`}
                    className="h-auto w-full transition duration-700 group-hover:scale-105" />
                </div>
              </Reveal>
              <div className="flex flex-col gap-3 md:gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <p className="font-display fs-name font-bold leading-none tracking-tight">{p.publication}</p>
                  <time dateTime={p.date} className="text-sm opacity-70">{formatDate(p.date)}</time>
                </div>
                <h3 className="fs-title font-bold leading-snug">{p.title}</h3>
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
