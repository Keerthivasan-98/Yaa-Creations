import { CtaBand, FaqSection, PageHero } from '@/components/site';
import { faqs } from '@/data/site';
import { meta } from '@/lib/seo';

export const metadata = meta('Frequently Asked Questions', 'Answers about YAA Creations: services, locations, industries, products, costs, code ownership and support.', '/faqs');

export default function Faqs() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Answers *before you ask*" intro="The essentials about our company, services and how we work." crumbs={[['FAQs', '/faqs']]} />
      <FaqSection faqs={faqs} />
      <CtaBand />
    </>
  );
}
