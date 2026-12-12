import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from './motion';
import { site, tel } from '@/data/site';

const columns: [string, [string, string][]][] = [
  ['Company', [['About Us', '/about'], ['Achievements', '/achievements'], ['Gallery', '/gallery'], ['Our Team', '/about#team'], ['Careers', '/careers'], ['Contact Us', '/contact']]],
  ['Services', [['AI & Machine Learning', '/services/ai-machine-learning'], ['Custom Software Development', '/services/custom-software-development'], ['Web Development', '/services/web-application-development'], ['Mobile App Development', '/services/mobile-app-development'], ['UI/UX Design', '/services/ui-ux-design']]],
  ['Resources', [['Blog', '/insights'], ['FAQs', '/faqs'], ['Products', '/products']]],
];
const link = 'inline-block py-1 text-sm text-white/65 transition hover:translate-x-1 hover:text-white';

export default function Footer() {
  return (
    <footer className="themed overflow-hidden bg-ink pt-20 text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-10">
          <div>
            <Image src="/images/logo-light.png" alt="YAA Creations" width={199} height={62} className="dark-only h-[3.875rem] w-[12.4375rem]" />
            <Image src="/images/logo.png" alt="YAA Creations" width={199} height={62} className="light-only h-[3.875rem] w-[12.4375rem]" />
            <p className="mt-3 text-white/65">{site.tagline}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {Object.entries(site.social).map(([n, url]) => <li key={n}><a href={url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-semibold transition hover:border-brand hover:bg-brand hover:text-[#fff]">{n}</a></li>)}
          </ul>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[repeat(3,1fr)_1.3fr]">
          {columns.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-ember">{title}</h2>
              <ul>{links.map(([n, href]) => <li key={href}><Link href={href} className={link}>{n}</Link></li>)}</ul>
            </nav>
          ))}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-ember">Contact</h2>
            <ul className="space-y-1">
              {[site.email, site.hrEmail].map((e) => <li key={e}><a href={`mailto:${e}`} className={link}><Mail aria-hidden className="mr-2 inline size-4" />{e}</a></li>)}
              <li><a href={tel(site.phone)} className={link}><Phone aria-hidden className="mr-2 inline size-4" />{site.phone}</a></li>
              <li><Link href="/contact#offices" className={link}><MapPin aria-hidden className="mr-2 inline size-4" />Office locations</Link></li>
            </ul>
          </div>
        </div>

        <Reveal className="mt-16">
          <p aria-hidden className="select-none whitespace-nowrap bg-gradient-to-b from-white/25 to-white/0 bg-clip-text text-center font-display text-[clamp(2.5rem,12.4vw,10.5rem)] font-bold leading-none tracking-[-0.05em] text-transparent">YAA CREATIONS</p>
        </Reveal>
        <div className="flex flex-wrap justify-between gap-4 border-t border-white/10 py-6 text-sm text-white/50">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span className="flex gap-6">
            <Link href="/privacy-policy" className="inline-block py-1 hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="inline-block py-1 hover:text-white">Terms &amp; Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
