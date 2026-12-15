import Image from 'next/image';
import { Reveal, ScrollText, Spotlight } from '@/components/motion';
import { CtaBand, Heading, PageHero, Section } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { meta } from '@/lib/seo';
import { wide } from '@/lib/utils';

export const metadata = meta('About Us – Software Company in Chennai & Rasipuram', 'Meet YAA Creations: a software engineering company founded in 2019 in Tamil Nadu. Our story, vision, mission, values, team and way of working.', '/about');

const values = [
  ['Strategic partnership', 'We act as a technology partner, not just a supplier.'],
  ['Industry understanding', 'Solutions start from how your sector really works.'],
  ['Innovative problem-solving', 'New technology where it earns its place.'],
  ['Business alignment', 'Technology decisions follow business objectives.'],
  ['Continuous evolution', 'We keep learning, and keep your systems current.'],
];
const timeline = [
  ['2019', 'YAA Creations is established and begins delivering custom software.'],
  ['Our products', 'Alongside client work, we build and run software under our own product names.'],
  ['Today', '100+ successful projects, with a development centre in Rasipuram and clients across India, Singapore and Canada.'],
];
const roles = [
  ['Software Engineers', 'Back-end, front-end and mobile development.'],
  ['UX/UI Designers', 'Research, prototypes and interface design.'],
  ['Cloud & Infrastructure Experts', 'Architecture, deployment and operations.'],
  ['Quality Assurance Specialists', 'Testing and release confidence.'],
  ['Project Managers', 'Planning, communication and delivery.'],
  ['Business Analysts', 'Turning goals into clear requirements.'],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Engineering intelligent digital experiences *since 2019*" crumbs={[['About', '/about']]}
        intro="YAA Creations is a software engineering company in Tamil Nadu, India. We design, build and support AI-powered and custom digital solutions for businesses in India, Singapore and Canada.">
        <ButtonLink href="/contact#enquiry" size="lg" arrow>Work with us</ButtonLink>
      </PageHero>

      <Section tone="paper" arc>
        <div className="wrap">
          <Heading title="A technology partner, *not only a software company*" />
          <ScrollText className="max-w-5xl font-display fs-statement font-semibold leading-[1.3] tracking-tight"
            text="We work with organisations in healthcare, finance, retail, education, logistics, hospitality and real estate. Our teams combine engineering, design and business analysis so that what we ship solves the problem you actually have." />
          <Reveal fx="slant" className="mt-14">
            <Image src="/images/team-outing.webp" alt="YAA Creations team group photo" width={1400} height={1050} sizes={`(max-width: 1280px) 100vw, (min-width: 1600px) 94vw, 1216px`} className="aspect-[16/8] max-h-[80svh] w-full rounded-[28px] object-cover" />
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="wrap">
          <Heading eyebrow="History" title="Our *journey*" />
          <ol className="grid gap-5 md:grid-cols-3">
            {timeline.map(([t, d], i) => (
              <li key={t}>
                <Reveal delay={i * 120} className="h-full">
                  <div className="h-full border-t-4 border-brand pt-6">
                    <h3 className="text-4xl font-bold">{t}</h3>
                    <p className="mt-3 text-(--muted)">{d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="ink">
        <div className="wrap">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['Vision', 'To be the premier technology partner that transforms businesses through intelligent, innovative, and strategic digital solutions.'],
              ['Mission', 'To deliver exceptional software development services that convert business challenges into seamless, efficient digital solutions.'],
            ].map(([t, d], i) => (
              <Reveal key={t} fx={i ? 'right' : 'left'} className="h-full">
                <Spotlight className="glass h-full rounded-[32px] p-8 md:p-12">
                  <h2 className="eyebrow text-ember">{t}</h2>
                  <p className="font-display fs-card font-semibold leading-snug">{d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          <Heading eyebrow="Values" title="What we *hold ourselves to*" className="mt-24" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {values.map(([t, d], i) => (
              <li key={t}>
                <Reveal fx="scale" delay={i * 80} className="h-full">
                  <Spotlight className="h-full rounded-3xl border border-(--line) p-6">
                    <h3 className="text-lg font-bold">{t}</h3>
                    <p className="mt-2 text-sm text-(--muted)">{d}</p>
                  </Spotlight>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="team">
        <div className="wrap">
          <Heading eyebrow="Our team" title="The people *behind the work*" intro="Multidisciplinary specialists who stay with your project from discovery to support." />
          <ul className="grid gap-x-10 md:grid-cols-2">
            {roles.map(([t, d], i) => (
              <li key={t}>
                <Reveal delay={(i % 2) * 100}>
                  <div className="group flex items-baseline gap-5 border-b border-(--line) py-6">
                    <span className="font-display text-sm font-bold text-brand">{String(i + 1).padStart(2, '0')}</span>
                    <div className="transition-transform group-hover:translate-x-2">
                      <h3 className="text-2xl font-bold">{t}</h3>
                      <p className="text-(--muted)">{d}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
