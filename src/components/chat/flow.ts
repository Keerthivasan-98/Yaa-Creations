import { products } from '@/data/products';
import { services } from '@/data/services';
import { faqs, processSteps, site, tel, whatsapp } from '@/data/site';

/**
 * The guided conversation. Every answer is built from the site's own data files (services, products, FAQs, contact details),
 * so nothing here can drift from the pages or say something the company has not published. There is no AI behind it.
 */
export type Link = { label: string; href: string; external?: boolean; primary?: boolean };
export type Chip = { label: string; go: string };
export type Reply = { text: string[]; list?: string[]; ordered?: boolean; links?: Link[]; chips?: Chip[] };

const talk = (about: string): Link => ({ label: 'Ask on WhatsApp', href: whatsapp(`Hi YAA Creations, I would like to know more about ${about}.`), external: true });
export const MENU: Chip[] = [
  { label: 'Our services', go: 'services' },
  { label: 'Our products', go: 'products' },
  { label: 'Start a project', go: 'project' },
  { label: 'Careers', go: 'careers' },
  { label: 'Contact and offices', go: 'contact' },
  { label: 'Common questions', go: 'faqs' },
];

export function reply(id: string): Reply {
  if (id === 'services') {
    return { text: [`We cover ${services.length} areas of software and AI work. Pick one and I will show what it includes.`], chips: services.map((s) => ({ label: s.name, go: `svc:${s.slug}` })) };
  }
  if (id.startsWith('svc:')) {
    const s = services.find((x) => x.slug === id.slice(4));
    if (s) {
      return {
        text: [s.short, 'What it includes:'],
        list: s.offers.map(([title]) => title),
        links: [{ label: 'See the full service', href: `/services/${s.slug}`, primary: true }, talk(s.name)],
        chips: [{ label: 'Other services', go: 'services' }, { label: 'Start a project', go: 'project' }],
      };
    }
  }
  if (id === 'products') {
    return { text: [`We build and run ${products.length} products of our own. Pick one for a short summary.`], chips: products.map((p) => ({ label: p.name, go: `prd:${p.slug}` })) };
  }
  if (id.startsWith('prd:')) {
    const p = products.find((x) => x.slug === id.slice(4));
    if (p) {
      return {
        text: [`${p.name} is our ${p.category}.`, p.summary, 'Key features:'],
        list: p.features.slice(0, 4).map(([name]) => name),
        links: [{ label: 'Product details', href: `/products#${p.slug}`, primary: true }, { label: p.cta, href: p.url, external: true }],
        chips: [{ label: 'Other products', go: 'products' }, { label: 'Start a project', go: 'project' }],
      };
    }
  }
  if (id === 'project') {
    return {
      text: ['Every project starts with a conversation about what you want to achieve. This is how we work:'],
      list: processSteps.map((s) => s.title),
      ordered: true,
      links: [{ label: 'Send an enquiry', href: '/contact', primary: true }, talk('starting a project')],
      chips: [{ label: 'How much does it cost?', go: 'faq:cost' }, { label: 'Our services', go: 'services' }],
    };
  }
  if (id === 'careers') {
    return {
      text: ['We welcome engineers, designers, QA specialists and analysts. See the Careers page, or email your resume, the role you are interested in and links to your work.'],
      links: [{ label: 'Careers page', href: '/careers', primary: true }, { label: 'Email your resume', href: `mailto:${site.hrEmail}?subject=Job%20application`, external: true }],
      chips: [{ label: 'About the company', go: 'faq:0' }],
    };
  }
  if (id === 'contact') {
    const [chennai, namakkal] = site.offices;
    return {
      text: [`Email: ${site.email}`, `Phone: ${site.phone}`, `Registered office: ${chennai.city}, ${chennai.region}. Development centre: ${namakkal.city}, ${namakkal.region}.`, `Sales: ${site.sales.map((s) => `${s.country} ${s.phone}`).join(', ')}.`],
      links: [{ label: 'Contact page', href: '/contact', primary: true }, { label: 'Call us', href: tel(site.phone), external: true }, { label: 'WhatsApp', href: whatsapp('Hi YAA Creations, I would like to get in touch.'), external: true }],
      chips: [{ label: 'Start a project', go: 'project' }],
    };
  }
  if (id === 'faqs') {
    return { text: ['Here are the questions people ask most. Pick one.'], chips: faqs.map((f, i) => ({ label: f.q, go: `faq:${i}` })) };
  }
  if (id.startsWith('faq:')) {
    const key = id.slice(4);
    const i = key === 'cost' ? faqs.findIndex((f) => /cost/i.test(f.q)) : Number(key);
    const f = faqs[i];
    if (f) {
      return {
        text: [f.a],
        links: [{ label: 'All FAQs', href: '/faqs' }, ...(key === 'cost' ? [{ label: 'Send an enquiry', href: '/contact', primary: true }] : [])],
        chips: [{ label: 'More questions', go: 'faqs' }, { label: 'Start a project', go: 'project' }],
      };
    }
  }
  if (id === 'hello') {
    return { text: ['Hi, I am the YAA guide. I can point you to the right service, product or person. What are you looking for?'], chips: MENU };
  }
  return {
    text: ['I am a simple guide, not an AI, so I did not catch that. Choose a topic below, or ask our team directly on WhatsApp.'],
    links: [{ label: 'Ask on WhatsApp', href: whatsapp('Hi YAA Creations, I have a question.'), external: true, primary: true }, { label: 'Contact page', href: '/contact' }],
    chips: MENU,
  };
}

// --- Typed questions: a plain keyword match against the same data. If it is not clear, it says so and offers choices. ---

const STOP = new Set(['the', 'and', 'for', 'you', 'your', 'are', 'can', 'what', 'how', 'who', 'does', 'with', 'this', 'that', 'have', 'from', 'about', 'please', 'tell', 'want', 'need', 'our', 'any', 'get', 'its', 'into', 'there', 'where', 'when', 'which', 'would', 'could', 'should', 'a', 'an', 'is', 'do', 'we', 'me', 'my', 'to', 'of', 'in', 'on', 'it']);
const SHORT = new Set(['ai', 'ui', 'ux', 'ml', 'hr', 'qa']);
const stem = (w: string) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').split(' ').filter((w) => (w.length > 2 || SHORT.has(w)) && !STOP.has(w)).map(stem);

type Entry = { id: string; label: string; keys: Set<string>; boost: Set<string> };
const entry = (id: string, label: string, body: string, boost: string[] = []): Entry => ({ id, label, keys: new Set(words(`${label} ${body}`)), boost: new Set(boost.map(stem)) });

const index: Entry[] = [
  entry('contact', 'Contact and offices', `${site.email} ${site.phone} ${site.offices.map((o) => `${o.city} ${o.region}`).join(' ')}`, ['contact', 'phone', 'call', 'email', 'mail', 'address', 'office', 'location', 'reach', 'number', 'whatsapp', 'canada', 'singapore', 'sales']),
  entry('careers', 'Careers', 'jobs hiring resume vacancy join team', ['career', 'careers', 'job', 'jobs', 'hiring', 'resume', 'vacancy', 'vacancies', 'intern', 'internship', 'join', 'recruit', 'cv']),
  entry('project', 'Start a project', processSteps.map((s) => s.title).join(' '), ['project', 'process', 'quote', 'estimate', 'proposal', 'start', 'begin', 'timeline']),
  entry('faq:cost', 'How much does a software project cost?', '', ['cost', 'price', 'pricing', 'budget', 'charge', 'charges', 'fee', 'fees', 'rate', 'rates', 'expensive', 'cheap', 'quote']),
  entry('services', 'Our services', '', ['services', 'service', 'offer', 'offers', 'expertise']),
  entry('products', 'Our products', '', ['products', 'product']),
  ...services.map((s) => entry(`svc:${s.slug}`, s.name, `${s.short} ${s.tech.join(' ')} ${s.offers.map(([t]) => t).join(' ')}`, words(s.name))),
  ...products.map((p) => entry(`prd:${p.slug}`, p.name, `${p.category} ${p.industry} ${p.tagline}`, [p.name.toLowerCase().replace(/\s+/g, '')])),
  ...faqs.map((f, i) => entry(`faq:${i}`, f.q, f.a)),
];

export function ask(text: string): Reply {
  const q = words(text);
  if (/^\s*(hi|hello|hey|hii|good (morning|afternoon|evening)|namaste|vanakkam)\b/i.test(text) && q.length < 2) return reply('hello');
  const joined = text.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const scored = index
    .map((e) => {
      let score = 0;
      for (const w of q) {
        if (e.boost.has(w)) score += 3;
        else if (e.keys.has(w)) score += 1;
      }
      for (const b of e.boost) if (b.length > 5 && joined.includes(b)) score += 3; // a product name typed without spaces
      return { e, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return reply('fallback');
  if (scored.length === 1 || scored[0].score > scored[1].score + 1) return reply(scored[0].e.id);
  return {
    text: ['I found a few things that might help. Pick the closest one.'],
    chips: scored.slice(0, 4).map(({ e }) => ({ label: e.label, go: e.id })),
  };
}
