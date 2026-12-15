import { notFound } from 'next/navigation';
import { Cover } from '@/components/art';
import { PostCard } from '@/components/blocks';
import { Reveal } from '@/components/motion';
import { CtaBand, FaqSection, Heading, JsonLd, PageHero, Section } from '@/components/site';
import { formatDate, posts } from '@/data/posts';
import { abs, meta } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? meta(p.title, p.excerpt, `/insights/${slug}`, 'article') : {};
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  const related = [...posts.filter((p) => p !== post && p.category === post.category), ...posts.filter((p) => p !== post && p.category !== post.category)].slice(0, 3);
  const org = { '@id': abs('/#organization') };
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, datePublished: post.date, dateModified: post.updated ?? post.date, articleSection: post.category, mainEntityOfPage: abs(`/insights/${post.slug}`), image: abs('/opengraph-image'), author: org, publisher: org }} />
      <PageHero article eyebrow={post.category} title={post.title} intro={post.excerpt} crumbs={[['Insights', '/insights'], [post.title, `/insights/${post.slug}`]]} />
      <div className="bg-white py-14 md:py-24">
        <article className="wrap max-w-3xl">
          <p className="mb-6 text-sm text-slate-500">
            Published <time dateTime={post.date}>{formatDate(post.date)}</time>
            {post.updated && post.updated !== post.date && <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>} · YAA Creations
          </p>
          <div className="mb-10 aspect-[400/220] overflow-hidden rounded-[32px]"><Cover seed={post.art} label={post.category} /></div>
          <div className="rounded-3xl border-l-4 border-brand bg-[#fdedf3] p-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand">Quick answer</h2>
            <p className="mt-2 text-lg">{post.answer}</p>
          </div>
          {post.sections.map((s) => (
            <Reveal key={s.h}>
              <section className="mt-12">
                <h2 className="mb-3 text-2xl font-bold">{s.h}</h2>
                <p className="leading-8">{s.p}</p>
                {s.list && <ul className="mt-3 list-disc space-y-2 pl-6">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            </Reveal>
          ))}
        </article>
      </div>
      {post.faqs && <FaqSection tone="paper" faqs={post.faqs} />}
      <Section tone="paper">
        <div className="wrap">
          <Heading title="Related *articles*" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
