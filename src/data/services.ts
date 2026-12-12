import type { Faq } from './site';

export type IconName = 'ai' | 'code' | 'web' | 'mobile' | 'design' | 'automation' | 'cloud' | 'support' | 'team';
export type Service = {
  slug: string; name: string; metaTitle: string; icon: IconName; short: string; answer: string; intro: string;
  offers: [string, string][]; tech: string[]; related: string[]; faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'ai-machine-learning', name: 'AI & Machine Learning Development', icon: 'ai',
    metaTitle: 'AI & Machine Learning Development Company in India',
    short: 'Generative AI, chatbots, predictive models and AI integration built around your data.',
    answer: 'AI and machine learning development means building software that learns from data or uses large language models to understand text, answer questions, predict outcomes or automate decisions. YAA Creations designs, builds and integrates these systems into your existing products and workflows.',
    intro: 'We start with the business decision you want to improve, check whether your data can support it, prove the idea on a small scope and then engineer it for production.',
    offers: [
      ['Generative AI and RAG', 'Assistants that answer from your own documents and systems, with sources.'],
      ['Machine learning models', 'Custom models for classification, forecasting and recommendations.'],
      ['NLP and computer vision', 'Extract meaning from text, documents and images.'],
      ['AI integration', 'Connect AI capabilities to the CRM, ERP and apps you already run.'],
    ],
    tech: ['Python', 'LLM APIs', 'LangChain', 'Node.js', 'AWS', 'Azure', 'Google Cloud'],
    related: ['docmotez', 'yaaconnect'],
    faqs: [
      { q: 'Do we need a lot of data to start with AI?', a: 'Not always. Generative AI and retrieval-based assistants can work from your existing documents. Predictive models need enough relevant historical data, which we assess during discovery.' },
      { q: 'What is the difference between a chatbot and a RAG assistant?', a: 'A scripted chatbot follows predefined paths. A retrieval-augmented generation (RAG) assistant searches your content first and then writes an answer based on what it found.' },
    ],
  },
  {
    slug: 'custom-software-development', name: 'Custom Software Development', icon: 'code',
    metaTitle: 'Custom Software Development Company in India',
    short: 'Bespoke enterprise applications, ERP and CRM systems and legacy modernisation.',
    answer: 'Custom software development is designing and building an application specifically for one organisation’s processes, instead of adapting the business to off-the-shelf software. YAA Creations has delivered custom software since 2019.',
    intro: 'Bespoke systems that fit how your teams actually work, integrate with what you have and can grow without a rewrite.',
    offers: [
      ['Enterprise applications', 'Process optimisation, integrations and custom ERP and CRM.'],
      ['Legacy modernisation', 'Move ageing systems to a maintainable stack in safe stages.'],
    ],
    tech: ['Java', 'Python', '.NET', 'Node.js', 'React', 'Angular', 'PostgreSQL', 'Docker'],
    related: ['yaaconnect', 'docmotez'],
    faqs: [
      { q: 'When is custom software better than off-the-shelf?', a: 'When your process is a competitive advantage, when licences and workarounds cost more than building, or when several tools must behave as one system.' },
      { q: 'Can you modernise an existing system without downtime?', a: 'We plan modernisation in stages, running old and new components side by side to reduce disruption. The achievable downtime depends on the system.' },
    ],
  },
  {
    slug: 'web-application-development', name: 'Web Application Development', icon: 'web',
    metaTitle: 'Enterprise Web Application Development Services',
    short: 'Enterprise web platforms, SaaS products and e-commerce applications.',
    answer: 'A web application is interactive software that runs in the browser, such as a portal, SaaS product or online store. YAA Creations builds these from architecture through deployment.',
    intro: 'Fast, accessible web platforms with the security and structure enterprise use demands.',
    offers: [
      ['Web applications', 'Portals, dashboards and line-of-business tools.'],
      ['Enterprise web platforms', 'Multi-role systems with integrations and audit trails.'],
      ['E-commerce', 'Catalogues, checkout, payments and order management.'],
      ['SaaS development', 'Multi-tenant products with subscriptions and administration.'],
    ],
    tech: ['React', 'Angular', 'JavaScript', 'Node.js', '.NET', 'PHP', 'MySQL', 'MongoDB'],
    related: ['yaaconnect', 'docmotez'],
    faqs: [{ q: 'Which framework do you use for web applications?', a: 'We choose per project: React or Angular on the front end, with Node.js, .NET, Java, PHP or Python on the back end.' }],
  },
  {
    slug: 'mobile-app-development', name: 'Mobile App Development', icon: 'mobile',
    metaTitle: 'Mobile App Development Company for iOS & Android',
    short: 'Native and cross-platform apps for iOS and Android.',
    answer: 'Mobile app development covers designing, building and releasing apps for iOS and Android, either natively or from one cross-platform codebase. YAA Creations offers both.',
    intro: 'Apps people keep using: quick, clear and dependable on real devices and real networks.',
    offers: [
      ['Native apps', 'Swift for iOS and Kotlin for Android.'],
      ['Cross-platform apps', 'React Native or Flutter from a shared codebase.'],
      ['Enterprise mobility', 'Attendance, field service and approval apps tied to your systems.'],
    ],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    related: ['yaaconnect', 'docmotez'],
    faqs: [{ q: 'Should we build native or cross-platform?', a: 'Cross-platform suits most business apps and shortens delivery. Native suits apps that depend heavily on device hardware or platform-specific behaviour.' }],
  },
  {
    slug: 'ui-ux-design', name: 'UI/UX Design', icon: 'design',
    metaTitle: 'UI/UX Design Services for Web & Mobile Products',
    short: 'Research, product strategy and interfaces that make complex tasks simple.',
    answer: 'UX design shapes how a product works for its users; UI design shapes how it looks and responds. YAA Creations covers research, product design strategy and interface design.',
    intro: 'Design decisions tested with prototypes before engineering time is spent.',
    offers: [
      ['UX research', 'Interviews, journey mapping and usability review.'],
      ['UI design', 'Accessible, consistent interfaces and design systems.'],
      ['Product design strategy', 'Prioritise features around user and business value.'],
    ],
    tech: ['Wireframes', 'Interactive prototypes', 'Design systems'],
    related: ['yaaconnect'],
    faqs: [{ q: 'Can you redesign an existing product?', a: 'Yes. We review current flows, identify friction and redesign in an order your development team can release incrementally.' }],
  },
  {
    slug: 'business-process-automation', name: 'Business Process Automation', icon: 'automation',
    metaTitle: 'Business Process Automation Services',
    short: 'Replace manual, repetitive work with connected, auditable workflows.',
    answer: 'Business process automation uses software to carry out repeatable tasks such as approvals, data entry, reconciliation and notifications, with people handling the exceptions.',
    intro: 'We map the current process, remove the steps that add nothing, and automate the rest with clear ownership and logs.',
    offers: [
      ['Workflow automation', 'Approvals, routing and reminders without spreadsheets.'],
      ['Document processing', 'Capture and validate data from forms and invoices.'],
      ['System integration', 'Move data between tools once, automatically.'],
    ],
    tech: ['Python', 'Node.js', '.NET', 'REST APIs', 'Cloud functions'],
    related: ['yaaconnect'],
    faqs: [{ q: 'Which process should we automate first?', a: 'Pick one that is frequent, rule-based, error-prone and easy to measure, such as attendance reconciliation or invoice entry.' }],
  },
  {
    slug: 'cloud-solutions-integration', name: 'Cloud Solutions & Integration', icon: 'cloud',
    metaTitle: 'Cloud Solutions & Integration Services (AWS, Azure, GCP)',
    short: 'Cloud architecture, migration, DevOps and API integrations.',
    answer: 'Cloud solutions and integration means running software on platforms such as AWS, Azure or Google Cloud and connecting it with other systems through APIs.',
    intro: 'Right-sized cloud foundations with repeatable deployments and predictable operations.',
    offers: [
      ['Architecture and migration', 'Plan and move workloads in controlled stages.'],
      ['DevOps', 'Containers and automated build and release pipelines.'],
      ['API integration', 'Payments, messaging, ERP, CRM and partner systems.'],
    ],
    tech: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins'],
    related: ['yaaconnect', 'docmotez'],
    faqs: [{ q: 'Which cloud provider do you recommend?', a: 'It depends on your existing licences, team skills, data location needs and the services required. We work with AWS, Azure and Google Cloud.' }],
  },
  {
    slug: 'maintenance-support', name: 'Maintenance & Support', icon: 'support',
    metaTitle: 'Software Maintenance & Support Services',
    short: 'Monitoring, patching, security upkeep and technical support.',
    answer: 'Software maintenance and support keeps a live application secure, fast and useful through monitoring, fixes, updates and user assistance.',
    intro: 'A team that knows your system and acts before users notice.',
    offers: [
      ['Proactive monitoring', 'Detect and resolve issues early.'],
      ['Patch management', 'Keep dependencies and platforms current.'],
      ['Security maintenance', 'Review access, vulnerabilities and backups.'],
      ['Technical support', 'Phone, email and live chat support.'],
    ],
    tech: ['Monitoring', 'CI/CD', 'Cloud platforms'],
    related: ['yaaconnect'],
    faqs: [{ q: 'Can you maintain software built by another team?', a: 'Yes, after a handover review of the code, infrastructure and documentation.' }],
  },
  {
    slug: 'staff-augmentation', name: 'Staff Augmentation', icon: 'team',
    metaTitle: 'Staff Augmentation & Dedicated Development Teams',
    short: 'Dedicated developers, designers and QA who join your team.',
    answer: 'Staff augmentation adds external specialists to your in-house team for as long as you need them, without permanent hiring. YAA Creations provides individuals and dedicated development teams.',
    intro: 'Scale capacity while keeping control of your roadmap and processes.',
    offers: [
      ['Software development', 'Front-end, back-end and mobile engineers.'],
      ['Design and QA', 'UI/UX designers and test engineers.'],
      ['Cloud and data', 'Infrastructure, data and analytics specialists.'],
    ],
    tech: ['React', 'Angular', 'Node.js', '.NET', 'Java', 'Python', 'Flutter'],
    related: [],
    faqs: [{ q: 'Who manages augmented staff?', a: 'Usually your team lead manages daily priorities; we handle employment, continuity and escalation. A fully managed dedicated team is also possible.' }],
  },
];

export const aiCapabilities: [string, string][] = [
  ['Generative AI Applications', 'Draft, summarise and transform content inside your product.'],
  ['AI Chatbots & Virtual Assistants', 'Answer customers and staff, and hand over to people when needed.'],
  ['Retrieval-Augmented Generation', 'Ground answers in your own documents, with citations.'],
  ['Intelligent Document Processing', 'Turn invoices, forms and records into structured data.'],
  ['Predictive Analytics', 'Forecast demand, risk and churn from historical data.'],
  ['Workflow Automation', 'Let software route, check and follow up.'],
  ['Machine Learning Solutions', 'Models trained for your specific problem.'],
  ['AI Integration', 'Add intelligence to the systems you already use.'],
];

// Card photos live in public/images/services/<slug>.webp. Stock photos from unsplash.com (Unsplash License), not of YAA staff or offices.
export const serviceImageAlt: Record<string, string> = {
  'ai-machine-learning': 'The letters AI surrounded by a network of flowing lines',
  'custom-software-development': 'Laptop showing source code in an editor',
  'web-application-development': 'Laptop showing a web analytics dashboard',
  'mobile-app-development': 'Hand holding a smartphone running an app',
  'ui-ux-design': 'Designer drawing app wireframes on a tablet',
  'business-process-automation': 'Hand arranging a process flow diagram on a wall',
  'cloud-solutions-integration': 'Server racks with network cabling',
  'maintenance-support': 'Support headset on a desk',
  'staff-augmentation': 'Team working on laptops around a shared table',
};
