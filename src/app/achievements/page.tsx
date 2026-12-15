import { Achievements } from '@/components/blocks';
import { PageHero, Section } from '@/components/site';
import { founder } from '@/data/press';
import { meta } from '@/lib/seo';

export const metadata = meta('Achievements & Press Coverage', 'YAA Creations in YourStory, The Times of India and The Economic Times, with reported figures and public-sector work.', '/achievements');

export default function AchievementsPage() {
  return (
    <>
      <PageHero eyebrow="Achievements" title="Recognised for building *from Namakkal*" crumbs={[['Achievements', '/achievements']]}
        intro={`National and business media have covered how founder ${founder} grew YAA Creations from Rasipuram. The figures below are as they reported them in 2026.`} />
      <Section tone="paper" arc><div className="wrap"><h2 className="sr-only">Press coverage and figures</h2><Achievements /></div></Section>
    </>
  );
}
