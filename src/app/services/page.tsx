import { serviceIcons } from '@/components/art';
import { Reveal, Spotlight } from '@/components/motion';
import { CtaBand, Heading, JsonLd, PageHero, Section, TextLink } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { services } from '@/data/services';
import { abs, meta } from '@/lib/seo';

export const metadata = meta('Software Development & AI Services', 'AI and machine learning, custom software, web and mobile apps, UI/UX, automation, cloud, support and staff augmentation from YAA Creations.', '/services');

export default function Services() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: abs(`/services/${s.slug}`) })) }} />
      <PageHero eyebrow="Services" title="From AI prototype to production platform" crumbs={[['Services', '/services']]}
        intro="Nine connected services covering strategy, design, engineering and long-term support. Use one, or have a single team handle the whole journey.">
        <ButtonLink href="/contact#enquiry" size="lg" arrow>Book a consultation</ButtonLink>
      </PageHero>
      <Section tone="paper">
        <div className="wrap">
          <Heading title="What each service includes" />
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon];
              return (
                <li key={s.slug}>
                  <Reveal delay={(i % 3) * 90} className="h-full">
                    <Spotlight className="flex h-full flex-col rounded-[28px] border border-(--line) bg-white p-8">
                      <Icon aria-hidden className="size-9 text-brand" strokeWidth={1.5} />
                      <h3 className="mt-5 text-2xl font-bold tracking-tight">{s.name}</h3>
                      <ul className="my-5 list-disc space-y-1 pl-5 text-(--muted)">{s.offers.map(([t]) => <li key={t}>{t}</li>)}</ul>
                      <TextLink href={`/services/${s.slug}`} label={`Explore Service: ${s.name}`} className="mt-auto">Explore Service</TextLink>
                    </Spotlight>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
