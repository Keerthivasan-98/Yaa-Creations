import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { Reveal } from '@/components/motion';
import { Heading, PageHero, Section, TextLink } from '@/components/site';
import { site, tel } from '@/data/site';
import { meta } from '@/lib/seo';

export const metadata = meta('Contact Us – Start Your Software Project', 'Contact YAA Creations: offices in Chennai and Rasipuram, India, with sales contacts in Canada and Singapore. Send your project enquiry.', '/contact');

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you *want to build*" crumbs={[['Contact', '/contact']]}
        intro="Share a few details and our team will get back to you." />
      <Section tone="paper" id="enquiry" arc>
        <div className="wrap grid items-start gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div className="rounded-[36px] border border-(--line) bg-white p-6 shadow-2xl shadow-indigo-950/5 md:p-12">
            <h2 className="mb-6 fs-card font-bold">Project enquiry</h2>
            <ContactForm />
          </div>
          <div className="space-y-5 self-start lg:top-28 lg:[@media(min-height:700px)]:sticky">
            <Reveal fx="right">
              <div className="themed rounded-[32px] border border-white/10 bg-ink p-8 text-white">
                <h2 className="text-2xl font-bold">Talk to us</h2>
                <ul className="mt-5 space-y-4">
                  {[['General', site.email], ['Careers', site.hrEmail]].map(([l, e]) => (
                    <li key={e} className="flex gap-3"><Mail aria-hidden className="size-5 shrink-0 text-ember" /><span><span className="block text-xs uppercase tracking-widest text-white/50">{l}</span><a href={`mailto:${e}`} className="inline-block break-all py-1 hover:text-ember">{e}</a></span></li>
                  ))}
                  <li className="flex gap-3"><Phone aria-hidden className="size-5 shrink-0 text-ember" /><a href={tel(site.phone)} className="hover:text-ember">{site.phone}</a></li>
                </ul>
              </div>
            </Reveal>
            <Reveal fx="right" delay={150}>
              <div className="rounded-[32px] bg-gradient-to-br from-brand to-plum p-8 text-white">
                <h2 className="text-2xl font-bold">International sales</h2>
                <p className="mt-4 leading-8">{site.sales.map((s) => <span key={s.country} className="block">{s.country}: <a href={tel(s.phone)} className="font-semibold">{s.phone}</a></span>)}<a href={`mailto:${site.salesEmail}`} className="underline">{site.salesEmail}</a></p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
      <Section id="offices">
        <div className="wrap">
          <Heading title="Office *locations*" />
          <div className="grid gap-5 md:grid-cols-2">
            {site.offices.map((o, i) => (
              <Reveal key={o.label} delay={i * 120} className="h-full">
                <div className="h-full rounded-[32px] border border-(--line) p-8">
                  <MapPin aria-hidden className="size-8 text-ember" />
                  <h3 className="mt-4 text-2xl font-bold">{o.label}</h3>
                  <address className="my-3 not-italic text-(--muted)">{o.street}, {o.city} – {o.postal}, {o.region}, India</address>
                  <TextLink href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.street}, ${o.city} ${o.postal}`)}`}>Open in Google Maps</TextLink>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
