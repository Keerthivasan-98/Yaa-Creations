import type { Faq } from './site';

export const categories = ['AI', 'Software Development', 'Technology', 'Healthcare', 'Business Automation'] as const;
export type Post = {
  slug: string; title: string; category: (typeof categories)[number]; date: string; updated?: string; art: number;
  excerpt: string; answer: string; sections: { h: string; p: string; list?: string[] }[]; faqs?: Faq[];
};

const updated = '2026-12-07';
export const posts: Post[] = ([
  {
    slug: 'what-is-retrieval-augmented-generation', title: 'What Is Retrieval-Augmented Generation (RAG)?', category: 'AI', date: updated, art: 0,
    excerpt: 'How businesses get AI assistants to answer from their own documents.',
    answer: 'Retrieval-augmented generation (RAG) is a technique where an AI system first retrieves relevant passages from your own content and then asks a language model to answer using those passages. It keeps answers current and traceable without retraining the model.',
    sections: [
      { h: 'How does RAG work?', p: 'A RAG system has a short pipeline:', list: ['Split documents into passages and index them', 'Find the passages most relevant to a question', 'Give those passages to the language model', 'Return the answer with links to its sources'] },
      { h: 'When should you use it?', p: 'Use RAG when answers live in policies, manuals, contracts or knowledge bases that change often. It is not a substitute for a database query when you need exact totals.' },
      { h: 'What should you check before launch?', p: 'Quality depends on the content and the retrieval step.', list: ['Remove outdated and duplicate documents', 'Enforce the same access permissions as the source', 'Test with real questions and review wrong answers', 'Let the assistant say when it does not know'] },
    ],
    faqs: [{ q: 'Does RAG stop AI hallucinations?', a: 'It reduces them by grounding answers in retrieved text, but does not eliminate them. Citations and testing are still needed.' }],
  },
  {
    slug: 'how-to-choose-a-process-to-automate', title: 'How to Choose Your First Business Process to Automate', category: 'Business Automation', date: updated, art: 1,
    excerpt: 'A practical filter for picking an automation project that pays off.',
    answer: 'Automate first a process that is frequent, follows clear rules, causes visible errors or delays, and has an owner who can measure the improvement.',
    sections: [
      { h: 'How do you score candidates?', p: 'List repetitive tasks and rate each one.', list: ['How often it happens', 'How many people touch it', 'How rule-based it is', 'What a mistake costs'] },
      { h: 'Fix the process before automating it', p: 'Remove unnecessary approvals and duplicate entry first. Automating a confused process only produces confusion faster.' },
      { h: 'Measure before and after', p: 'Record current turnaround time and error rate so the result can be judged on evidence.' },
    ],
  },
  {
    slug: 'how-custom-software-development-is-transforming-healthcare-in-2025', title: 'How Custom Software Is Transforming Healthcare', category: 'Healthcare', date: '2025-01-15', updated, art: 2,
    excerpt: 'Why providers are moving from one-size-fits-all systems to software shaped around care.',
    answer: 'Custom healthcare software improves care and efficiency by fitting clinical workflows: it connects patient records, communication, billing and patient portals instead of forcing staff to work around generic tools.',
    sections: [
      { h: 'Beyond one-size-fits-all', p: 'Healthcare providers increasingly choose systems that address their specific needs, from electronic health records that integrate with existing workflows to AI-assisted diagnostic tools. The aim is better care with less administrative burden.' },
      { h: 'Where do the benefits show?', p: 'Typical areas of improvement include:', list: ['Patient data management and accessibility', 'Communication between providers', 'Billing and insurance processes', 'Patient engagement through personalised portals'] },
      { h: 'What should you plan for?', p: 'Agree data access rules, integration points and staff training early. Applicable privacy regulation should shape the design, not be added afterwards.' },
    ],
  },
  {
    slug: 'maximizing-roi-through-strategic-ux-ui-design', title: 'Maximising ROI Through Strategic UX/UI Design', category: 'Technology', date: '2025-01-05', updated, art: 3,
    excerpt: 'Design is an investment that affects conversion, support load and retention.',
    answer: 'Good UX/UI design pays back by helping more users complete tasks, reducing support requests, improving retention and catching expensive mistakes before development.',
    sections: [
      { h: 'More than aesthetics', p: 'Thoughtful design can raise conversion rates, reduce customer support costs and improve user retention.' },
      { h: 'Which principles drive results?', p: 'Start from observed behaviour.', list: ['Research real users and their tasks', 'Shorten the path to the main action', 'Prototype and test before building', 'Design for accessibility and small screens'] },
      { h: 'How do you measure it?', p: 'Track task completion, drop-off points, support tickets and repeat use before and after a redesign.' },
    ],
  },
  {
    slug: 'the-rise-of-mobile-first-banking-trends-and-innovations', title: 'Mobile-First Banking: Trends and Innovations', category: 'Technology', date: '2025-01-10', updated, art: 4,
    excerpt: 'What financial institutions need to get right as banking moves to the phone.',
    answer: 'Mobile-first banking designs services for the phone before any other channel. Success depends on strong security that stays easy to use, real-time transactions, personalised insight and smooth integrations.',
    sections: [
      { h: 'From convenience to necessity', p: 'Mobile banking is now an expectation. Institutions are rethinking their digital presence around intuitive, secure and capable mobile experiences.' },
      { h: 'What are the critical success factors?', p: 'In fintech builds, these matter most:', list: ['Robust security without compromising usability', 'Real-time transaction processing and notifications', 'Personalised financial insights', 'Integration with other financial services'] },
    ],
  },
  {
    slug: 'the-future-of-retail-omnichannel-integration-strategies', title: 'Retail: Omnichannel Integration Strategies', category: 'Business Automation', date: '2024-12-28', updated, art: 5,
    excerpt: 'Connecting physical and digital shopping into one experience.',
    answer: 'Omnichannel retail connects stores, web and mobile so customers see the same stock, account, prices and loyalty benefits everywhere.',
    sections: [
      { h: 'One customer, many channels', p: 'Modern retail depends on connecting physical and digital shopping experiences.' },
      { h: 'What are the key components?', p: 'A successful implementation includes:', list: ['Real-time inventory synchronisation', 'Unified customer data', 'Consistent brand experience across platforms', 'Integrated loyalty programmes'] },
      { h: 'Where should you start?', p: 'Make inventory accurate first. Most other omnichannel features depend on it.' },
    ],
  },
  {
    slug: 'essential-considerations-for-application-maintenance-and-support', title: 'Essential Considerations for Application Maintenance and Support', category: 'Software Development', date: '2024-12-15', updated, art: 6,
    excerpt: 'Keeping applications secure, fast and improving after launch.',
    answer: 'Effective application maintenance combines proactive monitoring, regular security patching, performance tuning and a steady loop of user feedback.',
    sections: [
      { h: 'Why does maintenance matter?', p: 'Maintenance and support determine long-term reliability and user satisfaction.' },
      { h: 'Key practices', p: 'Cover at least these:', list: ['Proactive monitoring and issue prevention', 'Security updates and patch management', 'Performance optimisation', 'User feedback integration'] },
    ],
  },
  {
    slug: 'scaling-your-development-team-a-guide-to-effective-staff-augmentation', title: 'Scaling Your Development Team: Effective Staff Augmentation', category: 'Software Development', date: '2024-12-20', updated, art: 7,
    excerpt: 'Add capacity without the overhead of permanent hiring, and integrate people well.',
    answer: 'Staff augmentation works when external specialists get clear expectations, real integration into the team, structured knowledge transfer and regular feedback.',
    sections: [
      { h: 'Flexible capacity', p: 'Maintaining the right development capacity is challenging. Staff augmentation lets you scale a team without the overhead of full-time hiring.' },
      { h: 'Best practices', p: 'For successful integration:', list: ['Clear communication channels and expectations', 'Cultural alignment and team integration', 'Knowledge transfer protocols', 'Regular performance monitoring and feedback'] },
    ],
  },
] satisfies Post[]).sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
