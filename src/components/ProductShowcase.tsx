// The single place where each product is described in full.
import Image from 'next/image';
import { ArrowUpRight, Globe, Smartphone } from 'lucide-react';
import { Reveal, Spotlight } from './motion';
import { Chips } from './site';
import { ButtonLink } from './ui/button';
import { products } from '@/data/products';
import { cn, wide } from '@/lib/utils';

const skins = [
  'from-[#f6447e] via-[#b01d63] to-[#5b1280]',
  'from-[#ffab3d] via-[#f6447e] to-[#a01a6b]',
  'from-[#8b2fc4] via-[#5b1280] to-[#15033f]',
  'from-[#ff8e01] via-[#d6245f] to-[#5b1280]',
  'from-[#4527a0] via-[#2b0b6b] to-[#080131]',
];
const host = (url: string) => new URL(url).hostname;
const outside = { target: '_blank', rel: 'noopener' } as const;

export default function ProductShowcase() {
  return (
    <div className="space-y-10 md:space-y-16">
      {products.map((p, i) => (
        <article key={p.slug} id={p.slug} aria-labelledby={`${p.slug}-name`} className="!scroll-mt-40 overflow-hidden rounded-[36px] border border-(--line) bg-white text-ink shadow-[0_30px_70px_-40px_rgba(30,20,100,.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className={cn('relative flex min-h-[18rem] items-center justify-center overflow-hidden bg-gradient-to-br md:min-h-[26rem]', skins[i % skins.length], i % 2 && 'lg:order-last')}>
              <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full border-[2rem] border-white/10" />
              <div aria-hidden className="absolute -bottom-24 -left-20 size-72 rounded-full bg-white/10" />
              <Reveal fx="scale" className="relative flex w-full justify-center">
                {p.frame === 'phone' ? (
                  <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes={`(max-width: 1024px) 90vw, ${wide(35)}, 560px`} priority={i === 0} className="h-[18rem] w-auto max-w-full object-contain drop-shadow-2xl transition duration-700 hover:-translate-y-2 md:h-[28rem]" />
                ) : (
                  <a href={p.url} {...outside} tabIndex={-1} aria-hidden className="mx-5 block w-full overflow-hidden rounded-2xl bg-white shadow-[0_35px_60px_-20px_rgb(0_0_0/0.6)] transition duration-700 hover:-translate-y-2 md:mx-8">
                    <span className="flex items-center gap-1.5 px-3 py-2.5">
                      {['bg-pink', 'bg-ember', 'bg-ink/20'].map((c) => <span key={c} className={cn('size-2.5 rounded-full', c)} />)}
                      <span className="ml-2 truncate rounded-full bg-paper px-3 py-0.5 text-xs text-[#4f466b]">{host(p.url)}</span>
                    </span>
                    <Image src={p.image} alt={p.imageAlt} width={p.imageSize[0]} height={p.imageSize[1]} sizes={`(max-width: 1024px) 90vw, ${wide(35)}, 560px`} priority={i === 0} className="h-auto w-full" />
                  </a>
                )}
              </Reveal>
            </div>

            <div className="flex min-w-0 flex-col items-start justify-center gap-4 p-6 md:p-12">
              <p className="rounded-full bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">{p.industry}</p>
              <div>
                <h3 id={`${p.slug}-name`} className="fs-name font-bold tracking-tight">{p.name}</h3>
                <p className="mt-1 font-semibold text-[#4f466b]">{p.category}</p>
              </div>
              <p className="text-lg text-[#4f466b]">{p.summary}</p>
              <a href={p.url} {...outside} className="group inline-flex min-h-11 max-w-full items-center gap-2 rounded-2xl border border-dashed border-brand/50 px-4 font-semibold text-brand transition hover:bg-brand/10">
                <Globe aria-hidden className="size-4 shrink-0" /><span className="min-w-0 [overflow-wrap:anywhere]">{host(p.url)}</span><ArrowUpRight aria-hidden className="size-4 shrink-0 transition group-hover:rotate-45" />
                <span className="sr-only">(opens the {p.name} website)</span>
              </a>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={p.url} aria-label={`Visit website: ${p.name}`} arrow>Visit website</ButtonLink>
                <ButtonLink href={p.demo ?? `/contact?product=${p.slug}#enquiry`} variant="outline" aria-label={`Request a demo of ${p.name}`}>Request a demo</ButtonLink>
              </div>
              {p.stores && (
                <ul aria-label={`${p.name} mobile apps`} className="flex flex-wrap gap-2">
                  {p.stores.map(([label, url]) => <li key={url}><a href={url} {...outside} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#080131] px-3.5 text-xs font-semibold text-[#fff] transition hover:bg-brand"><Smartphone aria-hidden className="size-4" />{label}</a></li>)}
                </ul>
              )}
              <p className="text-sm text-[#4f466b]"><b>Available on:</b> {p.platforms.join(', ')}</p>
            </div>
          </div>

          <div className="border-t border-(--line) p-6 md:p-12">
            <h4 className="mb-6 text-2xl font-bold tracking-tight">Key features of {p.name}</h4>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {p.features.map(([t, d, Icon], n) => (
                <li key={t}>
                  <Reveal delay={(n % 3) * 80} className="h-full">
                    <Spotlight className="flex h-full gap-4 max-[22rem]:flex-col max-[22rem]:gap-3 rounded-3xl border border-(--line) p-5 transition duration-300 hover:-translate-y-1 hover:border-brand">
                      <span className={cn('grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-[#fff]', skins[i % skins.length])}><Icon aria-hidden className="size-5" /></span>
                      <span><b className="font-display text-base">{t}</b><span className="mt-1 block text-sm text-[#4f466b]">{d}</span></span>
                    </Spotlight>
                  </Reveal>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand">Benefits</h4>
              <Chips items={p.benefits} className="[--line:#ede5ef]" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
