import Image from 'next/image';
import Hero from '@/components/home/Hero';
import ServicesRail from '@/components/home/ServicesRail';
import AiLab from '@/components/home/AiLab';
import { PostCard, ProductTeasers, Testimonials, WhyChoose } from '@/components/blocks';
import { ProcessTimeline, TechTabs } from '@/components/interactive';
import { Counter, Parallax, Reveal, ScrollText } from '@/components/motion';
import { Chips, CtaBand, Heading, Section, TextLink } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { industries, stats, testimonials } from '@/data/site';
import { posts } from '@/data/posts';
import { meta } from '@/lib/seo';
import { press } from '@/data/press';
import Link from 'next/link';

export const metadata = {
  ...meta('YAA Creations | AI & Custom Software Development Company', 'AI, custom software, web and mobile app development and automation from YAA Creations, an engineering partner in Tamil Nadu serving India, Singapore and Canada.', '/'),
  title: { absolute: 'YAA Creations | AI & Custom Software Development Company' },
};

const photo = 'h-auto w-full rounded-[28px] object-cover shadow-2xl shadow-indigo-950/20';

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-label="Company figures" className="themed bg-ink py-14 text-white">
        <dl className="wrap grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="flex flex-col-reverse items-center text-center">
                <dt className="mt-2 text-sm font-semibold uppercase tracking-widest text-white/55">{s.label}</dt>
                <dd className="text-gradient font-display text-5xl font-bold tracking-tight md:text-7xl"><Counter value={s.value} suffix={s.suffix} /></dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <Link href="/achievements" className="themed group block border-t border-white/10 bg-ink py-6 text-white">
        <span className="wrap flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-ember">Featured in</span>
          {press.map((p) => <span key={p.url} className="font-display text-lg font-bold text-white/80 transition group-hover:text-white">{p.publication}</span>)}
          <span className="text-sm font-semibold text-white/60 underline-offset-4 group-hover:underline">See achievements</span>
        </span>
      </Link>

      <Section tone="paper" id="about">
        <div className="wrap">
          <p className="eyebrow text-(--accent)">About YAA Creations</p>
          <h2 className="h-section max-w-4xl">Technology That Turns Possibilities Into Reality.</h2>
          <ScrollText className="mt-12 max-w-5xl font-display text-[clamp(1.25rem,min(3.2vw,6vh),2.75rem)] font-semibold leading-[1.3] tracking-tight"
            text="YAA Creations partners with businesses to design, develop and deliver intelligent digital solutions. We combine technical expertise, creative thinking and industry understanding to solve complex business challenges." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
            <Parallax amount={30} className="lg:col-span-5">
              <Image src="/images/team-selfie.webp" alt="YAA Creations team members in the office" width={1400} height={1050} sizes="(max-width: 768px) 100vw, 520px" className={photo} />
            </Parallax>
            <Parallax amount={80} className="sm:pt-10 lg:col-span-4 lg:pt-24">
              <Image src="/images/team-celebration.webp" alt="Celebration at the YAA Creations office" width={1280} height={960} sizes="(max-width: 768px) 100vw, 420px" className={photo} />
            </Parallax>
            <div className="grid content-start gap-6 sm:col-span-2 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
              {[
                ['Who we are', 'A software engineering company founded in 2019, with offices in Chennai and Rasipuram.'],
                ['Our approach', 'Understand the business first, design with the people who will use it, then build and keep improving.'],
              ].map(([t, d], i) => (
                <Reveal key={t} fx="right" delay={i * 120}>
                  <div className="border-t-2 border-brand pt-4">
                    <h3 className="text-lg font-bold">{t}</h3>
                    <p className="mt-1 text-(--muted)">{d}</p>
                  </div>
                </Reveal>
              ))}
              <TextLink href="/about" className="justify-self-start sm:col-span-2 lg:col-span-1">More about us</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <section id="services" className="bg-[#f5ebf4] text-ink [--accent:#c01a55]">
        <ServicesRail />
      </section>

      <Section tone="ink" id="ai" className="overflow-hidden">
        <div aria-hidden className="grid-lines absolute inset-0" />
        <div className="wrap relative">
          <Heading center eyebrow="AI & digital transformation" title={<>Make Your Business <span className="text-gradient">Smarter With AI.</span></>} intro="Practical AI that works with your data, your systems and your people." />
          <AiLab />
          <div className="mt-12 text-center"><ButtonLink href="/services/ai-machine-learning" size="lg" arrow>Explore AI development</ButtonLink></div>
        </div>
      </Section>

      <Section id="industries" className="!py-16 md:!py-24">
        <div className="wrap text-center">
          <Heading center eyebrow="Industries we work with" title="Deep Technology Expertise Across Industries." className="mb-8 md:mb-10" />
          <Chips items={industries} className="justify-center" />
        </div>
      </Section>

      <Section tone="paper" id="products">
        <div className="wrap">
          <Heading eyebrow="Our products" title="Technology Products Designed to Simplify Business." />
          <ProductTeasers />
          <div className="mt-8"><TextLink href="/products">Compare all products</TextLink></div>
        </div>
      </Section>

      <Section id="technology">
        <div className="wrap"><Heading center eyebrow="Technology stack" title="Powered by Modern Technologies." /></div>
        <div className="wrap flex flex-col items-center [&>ul]:w-full"><TechTabs /></div>
      </Section>

      <Section tone="paper" id="process">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <p className="eyebrow text-(--accent)">Our development process</p>
            <h2 className="h-section">From Vision to Launch. We Make It Happen.</h2>
            <p className="mt-6 text-lg text-(--muted)">Seven clear stages, with demos and decisions along the way.</p>
            <ButtonLink href="/contact#enquiry" variant="dark" size="lg" className="mt-8" arrow>Start with discovery</ButtonLink>
          </div>
          <ProcessTimeline />
        </div>
      </Section>

      <Section id="why">
        <div className="wrap">
          <Heading eyebrow="Why choose YAA Creations?" title="More Than a Development Company. Your Technology Partner." />
          <WhyChoose />
        </div>
      </Section>

      {testimonials.length > 0 && (
        <Section tone="paper" id="testimonials">
          <div className="wrap">
            <Heading center eyebrow="Testimonials" title="What clients say" />
            <Testimonials />
          </div>
        </Section>
      )}

      <Section id="insights">
        <div className="wrap">
          <Heading eyebrow="Insights" title="Explore Ideas. Discover Innovation." intro="Articles on AI, software development, technology, healthcare and business automation." />
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
            {posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 120} className="h-full"><PostCard post={p} featured={i === 0} /></Reveal>)}
          </div>
          <div className="mt-8"><TextLink href="/insights">All articles and categories</TextLink></div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
