import ProductNav from '@/components/ProductNav';
import ProductShowcase from '@/components/ProductShowcase';
import { CtaBand, Heading, JsonLd, PageHero, Section } from '@/components/site';
import { products } from '@/data/products';
import { abs, meta } from '@/lib/seo';

export const metadata = meta('Products – HRMS, Clinic, Turf Booking & Astrology Apps', 'Products from YAA Creations: Yaa Connect HRMS, DocMotez, Doc DentQ dental clinic app, TurfyLock turf booking and AARUDAM AI.', '/products');

export default function Products() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': products.map((p) => ({ '@type': 'SoftwareApplication', name: p.name, applicationCategory: p.industry, operatingSystem: p.platforms.join(', '), description: p.summary, url: p.url, image: abs(p.image), featureList: p.features.map(([t]) => t), ...(p.stores && { downloadUrl: p.stores.map(([, url]) => url) }), publisher: { '@id': abs('/#organization') } })) }} />
      <PageHero eyebrow="Products" title="Technology Products Designed to *Simplify Business.*" crumbs={[['Products', '/products']]}
        intro="Software we build under our own names, for HR teams, clinics, sports venues and everyday users." />
      <Section tone="paper" arc><div className="wrap"><Heading title="Explore our *products*" /><ProductNav /><ProductShowcase /></div></Section>
      <CtaBand />
    </>
  );
}
