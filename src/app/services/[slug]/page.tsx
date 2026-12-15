import { notFound } from 'next/navigation';
import { serviceIcons } from '@/components/art';
import { Reveal, Spotlight } from '@/components/motion';
import { Chips, CtaBand, FaqSection, Heading, JsonLd, PageHero, Section, TextLink } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { services } from '@/data/services';
import { products } from '@/data/products';
import { accentLast } from '@/components/type';
import { meta, serviceLd } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? meta(s.metaTitle, `${s.short} Consult YAA Creations, serving India, Singapore and Canada.`, `/services/${slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const Icon = serviceIcons[s.icon];
  const related = products.filter((p) => s.related.includes(p.slug));
  return (
    <>
      <JsonLd data={serviceLd(s.name, s.answer, `/services/${s.slug}`)} />
      <PageHero eyebrow="Service" title={accentLast(s.name)} intro={s.short} crumbs={[['Services', '/services'], [s.name, `/services/${s.slug}`]]}>
        <ButtonLink href={`/contact?service=${s.slug}#enquiry`} size="lg" arrow>Request a consultation</ButtonLink>
      </PageHero>

      <Section arc>
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal fx="left">
            <h2 className="h-section">What is {s.name.replace(/ Development$/, ' development')}?</h2>
            <p className="mt-6 text-xl leading-relaxed">{s.answer}</p>
            <p className="mt-4 text-(--muted)">{s.intro}</p>
          </Reveal>
          <div aria-hidden className="relative mx-auto grid aspect-square w-full max-w-80 place-items-center">
            {[0, 1, 2].map((i) => <span key={i} className="animate-spin-slow absolute rounded-full border-2 border-dashed border-brand/35" style={{ inset: i * 36, animationDirection: i % 2 ? 'reverse' : 'normal' }} />)}
            <span className="animate-float grid size-36 place-items-center rounded-[40px] bg-gradient-to-br from-brand to-plum text-white shadow-2xl shadow-brand/50"><Icon className="size-16" strokeWidth={1.3} /></span>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="wrap">
          <Heading title="What we *deliver*" />
          <div className="grid gap-5 sm:grid-cols-2">
            {s.offers.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} className="h-full">
                <Spotlight className="h-full rounded-[32px] border border-(--line) p-8">
                  <span className="font-display text-sm font-bold text-ember">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-6 text-2xl font-bold">{t}</h3>
                  <p className="mt-2 text-(--muted)">{d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          <h2 className="mb-4 mt-14 text-xl font-bold">Technologies used</h2>
          <Chips items={s.tech} />
          {related.length > 0 && (
            <>
              <h2 className="mb-3 mt-10 text-xl font-bold">Related products</h2>
              <div className="flex flex-wrap gap-8">{related.map((p) => <TextLink key={p.slug} href={`/products#${p.slug}`}>{p.name}</TextLink>)}</div>
            </>
          )}
        </div>
      </Section>

      <FaqSection faqs={s.faqs} />
      <CtaBand />
    </>
  );
}
