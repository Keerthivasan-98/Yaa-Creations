import type { Metadata } from 'next';
import { founder, press } from '@/data/press';
import { site, type Faq } from '@/data/site';

export const abs = (path = '/') => new URL(path, site.url).toString();

export function meta(title: string, description: string, path: string, type: 'website' | 'article' = 'website'): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: site.name, locale: 'en_IN', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
  };
}

const orgId = abs('/#organization');

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': orgId,
      name: site.name,
      url: abs(),
      logo: abs('/images/logo.png'),
      image: abs('/images/team-office.webp'),
      slogan: site.tagline,
      description: site.description,
      foundingDate: site.founded,
      email: site.email,
      telephone: site.phone,
      address: site.offices.map((o) => ({ '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.city, addressRegion: o.region, postalCode: o.postal, addressCountry: 'IN' })),
      areaServed: ['India', 'Singapore', 'Canada'],
      contactPoint: site.sales.map((s) => ({ '@type': 'ContactPoint', contactType: 'sales', telephone: s.phone, email: site.salesEmail, areaServed: s.country })),
      knowsAbout: ['Artificial intelligence', 'Machine learning', 'Custom software development', 'Web applications', 'Mobile applications', 'UI/UX design', 'Business process automation', 'Cloud integration'],
      sameAs: Object.values(site.social),
      founder: { '@type': 'Person', name: founder },
      subjectOf: press.map((p) => ({ '@type': 'NewsArticle', headline: p.title, url: p.url, datePublished: p.date, publisher: { '@type': 'Organization', name: p.publication } })),
    },
    { '@type': 'WebSite', '@id': abs('/#website'), url: abs(), name: site.name, publisher: { '@id': orgId }, inLanguage: 'en' },
  ],
});

export const breadcrumbLd = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const faqLd = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceLd = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name, description, url: abs(path), provider: { '@id': orgId }, areaServed: ['India', 'Singapore', 'Canada'],
});
