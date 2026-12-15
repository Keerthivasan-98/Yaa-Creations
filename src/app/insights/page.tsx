import { BlogList } from '@/components/interactive';
import { CtaBand, Heading, PageHero, Section } from '@/components/site';
import { meta } from '@/lib/seo';

export const metadata = meta('Insights – AI & Software Development Blog', 'Articles from YAA Creations on AI, software development, technology, healthcare and business automation.', '/insights');

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Explore Ideas. *Discover Innovation.*" crumbs={[['Insights', '/insights']]}
        intro="Practical notes on AI, software engineering and automation." />
      <Section tone="paper" arc><div className="wrap"><Heading title="Latest *articles*" /><BlogList /></div></Section>
      <CtaBand />
    </>
  );
}
