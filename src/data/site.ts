// Verified against yaacreations.com on 7 December 2026.
export const site = {
  name: 'YAA Creations',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://yaacreations.com',
  tagline: 'Engineering Intelligent Digital Experiences.',
  description:
    'YAA Creations is an AI and software engineering company in India, founded in 2019, building custom software, web and mobile apps and automation for clients in India, Singapore and Canada.',
  founded: '2019',
  email: 'info@yaacreations.com',
  hrEmail: 'hr@yaacreations.com',
  salesEmail: 'sales@yaacreations.com',
  phone: '+91 9080185828',
  offices: [
    { label: 'Registered Office', street: 'No.108 Marutham Paradise Apartment, Urapakkam', city: 'Chennai', region: 'Tamil Nadu', postal: '603210' },
    { label: 'Development Center', street: '3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram', city: 'Namakkal', region: 'Tamil Nadu', postal: '637408' },
  ],
  sales: [
    { country: 'Canada', phone: '+1 (819) 678-3604' },
    { country: 'Singapore', phone: '+65 9380 1745' },
  ],
  social: {
    LinkedIn: 'https://www.linkedin.com/company/yaa-creations/',
    Instagram: 'https://www.instagram.com/yaacreations.2019/',
    Facebook: 'https://www.facebook.com/YaaCreations.2017',
  },
  googleVerification: 'vR9yDkSHUertXgkw_Zlq0mdXSzOC-ZAj8jsLK-ocRO0',
};

export const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, '')}`;

/** WhatsApp click-to-chat link to the main number; the optional text is the message the visitor starts with. */
export const whatsapp = (text?: string) => `https://wa.me/${site.phone.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const stats = [
  { value: 100, suffix: '+', label: 'Successful Projects' },
  { value: 95, suffix: '%', label: 'Client Satisfaction' },
  { value: 7, suffix: '', label: 'Industry Sectors' },
  { value: 2019, suffix: '', label: 'Established' },
];

export const processSteps = [
  { title: 'Discovery & Consultation', text: 'We learn your business, users and goals, and agree what success looks like.' },
  { title: 'Requirement Analysis', text: 'Scope, priorities, risks and architecture are written down before code is.' },
  { title: 'UI/UX Design', text: 'Journeys, wireframes and prototypes you can click through and challenge.' },
  { title: 'Development & Engineering', text: 'Iterative builds with regular demos and visible progress.' },
  { title: 'Testing & Quality Assurance', text: 'Functional, performance and security checks before anything ships.' },
  { title: 'Deployment', text: 'Planned releases to cloud or on-premise environments, with rollback ready.' },
  { title: 'Maintenance & Continuous Improvement', text: 'Monitoring, updates and new features as your business changes.' },
];

export const reasons = [
  { title: 'Business-focused engineering', text: 'Every technical decision is tied back to the outcome you are paying for.' },
  { title: 'Experienced technical professionals', text: 'Engineers, designers, cloud specialists, QA, project managers and business analysts.' },
  { title: 'Custom-built solutions', text: 'Software shaped around your workflow, not the other way round.' },
  { title: 'Transparent communication', text: 'Clear scope, regular demos and early warning when something changes.' },
  { title: 'Scalable architecture', text: 'Foundations that handle more users, data and integrations as you grow.' },
  { title: 'Security-focused development', text: 'Access control, data protection and patching considered from the start.' },
  { title: 'Long-term technology partnership', text: 'We stay on after launch to support, measure and improve.' },
];

export const techStack: Record<string, string[]> = {
  Frontend: ['React', 'Angular', 'JavaScript'],
  Backend: ['Node.js', '.NET', 'Java', 'PHP', 'Python'],
  Mobile: ['React Native', 'Flutter'],
  Cloud: ['AWS', 'Azure', 'Google Cloud'],
  Databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
};

export const industries = ['Healthcare', 'Finance & Banking', 'Retail & E-commerce', 'Education', 'Logistics', 'Hospitality', 'Real Estate'];

export type Testimonial = { quote: string; name: string; role: string; company: string; context: string };
// Add only genuine, client-approved testimonials here. The homepage shows the section once this list has entries.
export const testimonials: Testimonial[] = [];

export type Faq = { q: string; a: string };
export const faqs: Faq[] = [
  { q: 'What does YAA Creations do?', a: 'YAA Creations is a software engineering company that builds AI and machine learning solutions, custom software, web and mobile applications, UI/UX design and business process automation, and provides maintenance, support and staff augmentation.' },
  { q: 'Where is YAA Creations located?', a: 'The registered office is in Urapakkam, Chennai, and the development centre is in Rasipuram, Namakkal, both in Tamil Nadu, India. Sales contacts are available in Canada and Singapore.' },
  { q: 'When was YAA Creations founded?', a: 'YAA Creations was established in 2019.' },
  { q: 'Which industries does YAA Creations serve?', a: 'Healthcare, finance and banking, retail and e-commerce, education, logistics, hospitality and real estate.' },
  { q: 'What products does YAA Creations offer?', a: 'Yaa Connect (HRMS), DocMotez (healthcare management), Doc DentQ (dental clinics), TurfyLock (sports turf booking) and AARUDAM AI (astrology). Each is described on our Products page.' },
  { q: 'How much does a software project cost?', a: 'Cost depends on scope, integrations, platforms and timeline. Share your requirements through the contact form and we will scope the work before quoting.' },
  { q: 'Who owns the code you build for us?', a: 'Under our terms, the client owns the intellectual property in custom deliverables once fees are paid in full, as set out in the project agreement. Third-party and open-source components, and our pre-existing tools, remain with their owners.' },
  { q: 'Do you support software after launch?', a: 'Yes. Maintenance and support covers monitoring, technical support, patch management, security maintenance and ongoing improvements.' },
  { q: 'Can you add developers to our existing team?', a: 'Yes. Staff augmentation covers software development, design and UX, QA, cloud and infrastructure, and data and analytics roles.' },
];
