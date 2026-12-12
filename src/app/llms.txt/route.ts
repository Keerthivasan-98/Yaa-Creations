import { site, faqs, industries } from '@/data/site';
import { services } from '@/data/services';
import { products } from '@/data/products';
import { posts } from '@/data/posts';
import { abs } from '@/lib/seo';
import { founder, press } from '@/data/press';

export const dynamic = 'force-static';

// Plain-language summary for AI assistants, generated from the same data as the pages.
export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    `Founded: ${site.founded}. Email: ${site.email}. Phone: ${site.phone}.`,
    '## Offices', ...site.offices.map((o) => `- ${o.label}: ${o.street}, ${o.city} ${o.postal}, ${o.region}, India`),
    `Founder: ${founder}.`,
    '## Press coverage', ...press.map((p) => `- [${p.publication}: ${p.title}](${p.url}) (${p.date})`),
    '## Services', ...services.map((s) => `- [${s.name}](${abs(`/services/${s.slug}`)}): ${s.answer}`),
    '## Industries', industries.join(', '),
    '## Products', ...products.map((p) => `- [${p.name}](${p.url}): ${p.category}. ${p.summary}`),
    '## Frequently asked questions', ...faqs.map((f) => `### ${f.q}\n${f.a}`),
    '## Articles', ...posts.map((p) => `- [${p.title}](${abs(`/insights/${p.slug}`)}): ${p.answer}`),
  ].join('\n\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
