'use client';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { services } from '@/data/services';
import { products } from '@/data/products';
import { site } from '@/data/site';
import { budgets, emptyEnquiry, validate, type Enquiry } from '@/lib/enquiry';
import success from '@/data/success.json';
import { cn } from '@/lib/utils';

const LottieLight = dynamic(() => import('lottie-react').then((m) => m.LottieLight), { ssr: false });
const options = [...services.map((s) => s.name), ...products.map((p) => `${p.name} (product)`), 'Something else'];

export default function ContactForm() {
  const [v, setV] = useState<Enquiry>(emptyEnquiry);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [failure, setFailure] = useState('');
  const [trap, setTrap] = useState('');
  const done = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form it replaces: bring it into view and move focus to it, so it is seen and read out.
  useEffect(() => {
    if (state !== 'sent') return;
    done.current?.scrollIntoView({ block: 'nearest' });
    done.current?.focus({ preventScroll: true });
  }, [state]);

  // Preselect from links such as /contact?service=ui-ux-design or ?product=docmotez
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const s = services.find((x) => x.slug === q.get('service'))?.name;
    const p = products.find((x) => x.slug === q.get('product'));
    const service = s ?? (p && `${p.name} (product)`);
    if (service) setV((x) => ({ ...x, service }));
  }, []);

  const field = (name: keyof Enquiry, label: string, extra: { type?: string; autoComplete?: string; select?: string[]; area?: boolean; optional?: boolean } = {}) => {
    const props = {
      id: name, name, value: v[name], required: !extra.optional,
      'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined,
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setV({ ...v, [name]: e.target.value });
        if (errors[name]) setErrors({ ...errors, [name]: undefined });
      },
      className: cn('w-full rounded-2xl border bg-paper px-4 outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/15', extra.area ? 'py-3' : 'h-13', errors[name] ? 'border-red-600' : 'border-transparent'),
    };
    return (
      <div className={extra.area ? 'sm:col-span-2' : ''}>
        <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">{label}{extra.optional ? <span className="font-normal text-slate-500"> (optional)</span> : ''}</label>
        {extra.select ? (
          <select {...props}><option value="">Select…</option>{extra.select.map((o) => <option key={o}>{o}</option>)}</select>
        ) : extra.area ? (
          <textarea {...props} rows={5} />
        ) : (
          <input {...props} type={extra.type ?? 'text'} autoComplete={extra.autoComplete} />
        )}
        {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
      </div>
    );
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, website: trap }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      setState('sent');
      setV(emptyEnquiry);
    } catch (err) {
      setFailure((err as Error).message || 'We could not send your message.');
      setState('failed');
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry – ${v.company || v.name}`)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}\n${v.company}\n${v.phone}\nService: ${v.service}\nBudget: ${v.budget || '-'}`)}`;

  if (state === 'sent') {
    return (
      <div ref={done} role="status" tabIndex={-1} className="scroll-mt-24 scroll-mb-6 py-10 text-center outline-none">
        {/* The animation fills its box, so the box sets the size. */}
        <div aria-hidden className="mx-auto size-40"><LottieLight src={success} loop={false} autoplay /></div>
        <p className="mt-4 font-display text-2xl font-bold">Thank you. Your enquiry has been sent to our team.</p>
        <Button variant="outline" className="mt-6" onClick={() => setState('idle')}>Send another</Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {field('name', 'Name', { autoComplete: 'name' })}
      {field('email', 'Business email', { type: 'email', autoComplete: 'email' })}
      {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel' })}
      {field('company', 'Company', { autoComplete: 'organization' })}
      {field('service', 'Service interested in', { select: options })}
      {field('budget', 'Project budget', { select: budgets, optional: true })}
      {field('message', 'Project description', { area: true })}
      {/* Honeypot for bots */}
      <input type="text" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      {state === 'failed' && (
        <p role="alert" className="rounded-2xl bg-red-50 p-4 text-red-900 sm:col-span-2">
          {failure} You can <a href={mailto} className="font-semibold underline">email your enquiry to {site.email}</a> or call {site.phone}.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" disabled={state === 'sending'}>{state === 'sending' && <Loader2 aria-hidden className="size-4 animate-spin" />}Send enquiry</Button>
        <p className="text-sm text-slate-500">We use these details only to respond. See our <a href="/privacy-policy" className="underline">Privacy Policy</a>.</p>
      </div>
    </form>
  );
}
