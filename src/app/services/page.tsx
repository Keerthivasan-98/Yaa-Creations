import ServiceIndex from '@/components/ServiceIndex';
import { CtaBand, Heading, JsonLd, PageHero, Section } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { services } from '@/data/services';
import { abs, meta } from '@/lib/seo';

export const metadata = meta('Software Development & AI Services', 'AI and machine learning, custom software, web and mobile apps, UI/UX, automation, cloud, support and staff augmentation from YAA Creations.', '/services');

export default function Services() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: abs(`/services/${s.slug}`) })) }} />
      <PageHero eyebrow="Services" title="From AI prototype to *production platform*" crumbs={[['Services', '/services']]}
        intro="Nine connected services covering strategy, design, engineering and long-term support. Use one, or have a single team handle the whole journey.">
        <ButtonLink href="/contact#enquiry" size="lg" arrow>Book a consultation</ButtonLink>
      </PageHero>
      <Section tone="paper" arc>
        <div className="wrap">
          <Heading title="What each service *includes*" />
          <ServiceIndex />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
