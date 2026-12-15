import Image from 'next/image';
import { Reveal } from '@/components/motion';
import { Chips, Heading, PageHero, Section } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import { wide } from '@/lib/utils';

export const metadata = meta('Careers', 'Careers at YAA Creations in Tamil Nadu: send your profile to our HR team.', '/careers');

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Build *with us*" intro="We are always glad to hear from engineers, designers, testers, analysts and project managers." crumbs={[['Careers', '/careers']]}>
        <ButtonLink href={`mailto:${site.hrEmail}?subject=Job%20application`} size="lg" arrow>Email your resume</ButtonLink>
      </PageHero>
      <Section arc>
        <div className="wrap">
          <Heading title="How to *apply*" className="mb-6 md:mb-6" />
          <p className="mb-6 text-lg">Send your resume, the role you are interested in and links to your work to <a className="font-semibold text-brand underline" href={`mailto:${site.hrEmail}`}>{site.hrEmail}</a>.</p>
          <Chips items={['Software development', 'UI/UX design', 'Quality assurance', 'Cloud & infrastructure', 'Business analysis', 'Project management']} />
          <Reveal fx="slant" className="mt-14">
            <Image src="/images/team-office.webp" alt="The YAA Creations team at the office" width={1400} height={1050} sizes={`(max-width: 1280px) 100vw, (min-width: 1600px) 94vw, 1216px`} className="aspect-[16/9] max-h-[80svh] w-full rounded-[28px] object-cover" />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
