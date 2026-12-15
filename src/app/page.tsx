import Image from 'next/image';
import Hero from '@/components/home/Hero';
import ServicesRail from '@/components/home/ServicesRail';
import AiLab from '@/components/home/AiLab';
import { PostCard, ProductTeasers, Testimonials, WhyChoose } from '@/components/blocks';
import { ProcessTimeline, TechTabs } from '@/components/interactive';
import { Counter, Parallax, Reveal, Ribbon, Rise, ScrollText } from '@/components/motion';
import { Spark } from '@/components/type';
import { CtaBand, Heading, Section, TextLink } from '@/components/site';
import { ButtonLink } from '@/components/ui/button';
import { industries, stats, testimonials } from '@/data/site';
import { services } from '@/data/services';
import { posts } from '@/data/posts';
import { meta } from '@/lib/seo';
import { wide } from '@/lib/utils';
import { press } from '@/data/press';
import Link from 'next/link';

export const metadata = {
  ...meta('YAA Creations | AI & Custom Software Development Company', 'AI, custom software, web and mobile app development and automation from YAA Creations, an engineering partner in Tamil Nadu serving India, Singapore and Canada.', '/'),
  title: { absolute: 'YAA Creations | AI & Custom Software Development Company' },
};

const photo = 'h-auto w-full rounded-[28px] object-cover shadow-2xl shadow-indigo-950/20';
const band = 'gap-[0.55em] pr-[0.55em] font-display fs-ribbon font-bold uppercase tracking-tight';
const giant = 'font-display fs-giant font-bold leading-[1.15] tracking-[-0.03em]';
const tagline = Array<string>(8).fill('We Make IT Happen');

export default function Home() {
  return (
    <>
      <Hero />

      {/* Two crossing ribbons that run with the scroll: the logo's tagline and the nine services. Decoration only. */}
      <div aria-hidden className="themed relative overflow-x-clip bg-ink py-8 md:py-12">
        <Ribbon items={tagline} speed={55} sep={<Spark className="size-[0.5em] shrink-0 text-ember" />} itemClass={band}
          className="solid relative z-10 -mx-[3vw] -rotate-2 bg-gradient-to-r from-brand via-plum to-brand py-2.5 text-white shadow-[0_20px_50px_-20px_rgb(214_36_95/0.8)] md:py-3.5" />
        <Ribbon items={services.map((s) => s.name)} speed={-40} sep={<Spark className="size-[0.5em] shrink-0 text-brand" />} itemClass={band}
          className="-mx-[3vw] -mt-2 rotate-[1.4deg] bg-white py-2.5 text-ink md:-mt-3 md:py-3.5" />
      </div>

      <section aria-label="Company figures" className="themed bg-ink py-14 text-white">
        <dl className="wrap grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="flex flex-col-reverse items-center text-center">
                <dt className="mt-2 text-sm font-semibold uppercase tracking-widest text-white/55">{s.label}</dt>
                <dd className="text-gradient font-display fs-figure font-bold tracking-tight"><Counter value={s.value} suffix={s.suffix} /></dd>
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

      <Section tone="paper" id="about" arc>
        <div className="wrap">
          <p className="eyebrow text-(--accent)">About YAA Creations</p>
          <h2 className="h-section max-w-4xl"><Rise text="Technology That Turns Possibilities Into *Reality.*" /></h2>
          <ScrollText className="mt-12 max-w-5xl font-display fs-statement font-semibold leading-[1.3] tracking-tight"
            text="YAA Creations partners with businesses to design, develop and deliver intelligent digital solutions. We combine technical expertise, creative thinking and industry understanding to solve complex business challenges." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12">
            <Parallax amount={30} className="lg:col-span-5">
              <Reveal fx="slant"><Image src="/images/team-selfie.webp" alt="YAA Creations team members in the office" width={1400} height={1050} sizes={`(max-width: 768px) 100vw, ${wide(31)}, 520px`} className={photo} /></Reveal>
            </Parallax>
            <Parallax amount={80} className="sm:pt-10 lg:col-span-4 lg:pt-24">
              <Reveal fx="slant" delay={150}><Image src="/images/team-celebration.webp" alt="Celebration at the YAA Creations office" width={1280} height={960} sizes={`(max-width: 768px) 100vw, ${wide(24.5)}, 420px`} className={photo} /></Reveal>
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
          <Heading center eyebrow="AI & digital transformation" title="Make Your Business *Smarter With AI.*" intro="Practical AI that works with your data, your systems and your people." />
          <AiLab />
          <div className="mt-12 text-center"><ButtonLink href="/services/ai-machine-learning" size="lg" arrow>Explore AI development</ButtonLink></div>
        </div>
      </Section>

      <Section id="industries" className="!py-16 md:!py-24">
        <div className="wrap text-center">
          <Heading center eyebrow="Industries we work with" title="Deep Technology Expertise Across *Industries.*" className="mb-8 md:mb-10" />
        </div>
        {/* The seven sectors as two bands of giant type. The first band is the page text; the second is its outline. */}
        <Ribbon real items={industries} speed={36} sep={<Spark className="mx-[0.4em] size-[0.4em] shrink-0 text-brand" />} itemClass={giant} />
        <div aria-hidden className="motion-reduce:hidden"><Ribbon items={[...industries].reverse()} speed={-28} sep={<Spark className="mx-[0.4em] size-[0.4em] shrink-0 text-ember" />} itemClass={`outline-text ${giant}`} /></div>
      </Section>

      <Section tone="paper" id="products">
        <div className="wrap">
          <Heading eyebrow="Our products" title="Technology Products Designed to *Simplify Business.*" />
          <ProductTeasers />
          <div className="mt-8"><TextLink href="/products">Compare all products</TextLink></div>
        </div>
      </Section>

      <Section id="technology">
        <div className="wrap"><Heading center eyebrow="Technology stack" title="Powered by *Modern Technologies.*" /></div>
        <div className="wrap flex flex-col items-center [&>ul]:w-full"><TechTabs /></div>
      </Section>

      <Section tone="paper" id="process">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <p className="eyebrow text-(--accent)">Our development process</p>
            <h2 className="h-section"><Rise text="From Vision to Launch. *We Make It Happen.*" /></h2>
            <p className="mt-6 text-lg text-(--muted)">Seven clear stages, with demos and decisions along the way.</p>
            <ButtonLink href="/contact#enquiry" variant="dark" size="lg" className="mt-8" arrow>Start with discovery</ButtonLink>
          </div>
          <ProcessTimeline />
        </div>
      </Section>

      <Section id="why">
        <div className="wrap">
          <Heading eyebrow="Why choose YAA Creations?" title="More Than a Development Company. *Your Technology Partner.*" />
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
          <Heading eyebrow="Insights" title="Explore Ideas. *Discover Innovation.*" intro="Articles on AI, software development, technology, healthcare and business automation." />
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
