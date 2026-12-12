'use client';
// Filtering, search and tabbed widgets.
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Search } from 'lucide-react';
import { PostCard } from './blocks';
import { Reveal } from './motion';
import { categories, posts } from '@/data/posts';
import { processSteps, techStack } from '@/data/site';
import { cn } from '@/lib/utils';

function Pills({ items, value, onChange, id, label }: { items: readonly string[]; value: string; onChange: (v: string) => void; id: string; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((t) => (
        <button key={t} type="button" aria-pressed={value === t} onClick={() => onChange(t)}
          className={cn('relative min-h-11 rounded-full border border-(--line) px-5 text-sm font-semibold transition', value === t && 'border-transparent text-white')}>
          {value === t && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-plum" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
          <span className="relative">{t}</span>
        </button>
      ))}
    </div>
  );
}

const pop = { layout: true, initial: { opacity: 0, scale: 0.94 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.94 }, transition: { duration: 0.3 } } as const;

export function BlogList() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const list = posts.filter((p) => (cat === 'All' || p.category === cat) && (!term || `${p.title} ${p.excerpt} ${p.answer}`.toLowerCase().includes(term)));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Pills id="blog-pill" label="Filter articles by category" items={['All', ...categories]} value={cat} onChange={setCat} />
        <label className="relative w-full lg:w-72">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="h-12 w-full rounded-full border border-(--line) bg-white pl-11 pr-4" />
        </label>
      </div>
      <p role="status" className="my-5 text-sm text-(--muted)">{list.length} article{list.length === 1 ? '' : 's'}</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => <motion.div key={p.slug} {...pop}><PostCard post={p} /></motion.div>)}
        </AnimatePresence>
      </div>
      {!list.length && <p>No articles match. Try another category or search term.</p>}
    </>
  );
}

const marks: Record<string, [string, string]> = {
  React: ['Re', '#0e7490'], Angular: ['Ng', '#c3002f'], JavaScript: ['JS', '#8a6d00'], 'Node.js': ['No', '#2f7d32'], '.NET': ['.N', '#512bd4'],
  Java: ['Jv', '#b45309'], PHP: ['PHP', '#4f5b93'], Python: ['Py', '#2b5b84'], 'React Native': ['RN', '#0e7490'], Flutter: ['Fl', '#0468d7'],
  AWS: ['AWS', '#b35900'], Azure: ['Az', '#0067b8'], 'Google Cloud': ['GC', '#1a73e8'], MySQL: ['My', '#00678c'], MongoDB: ['Mg', '#13803b'], PostgreSQL: ['Pg', '#336791'],
};

export function TechTabs() {
  const cats = Object.keys(techStack);
  const [tab, setTab] = useState(cats[0]);
  return (
    <>
      <Pills id="tech-pill" label="Technology categories" items={cats} value={tab} onChange={setTab} />
      {/* Every panel stays in the HTML so all technologies are crawlable. */}
      {cats.map((c) => (
        <ul key={c} hidden={tab !== c} aria-label={c} className={cn('mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5', tab !== c && 'hidden')}>
          {techStack[c].map((name, i) => (
            <li key={name} className="group animate-in fade-in zoom-in-90 rounded-[28px] border border-(--line) py-8 text-center font-semibold duration-500 fill-mode-both" style={{ animationDelay: `${i * 70}ms` }}>
              <span aria-hidden className="mx-auto mb-3 grid size-16 place-items-center rounded-2xl font-display font-bold text-white transition duration-300 group-hover:-translate-y-2 group-hover:-rotate-6" style={{ background: marks[name][1] }}>{marks[name][0]}</span>
              {name}
            </li>
          ))}
        </ul>
      ))}
    </>
  );
}

// Vertical timeline whose line draws as you scroll.
export function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <ol ref={ref} className="relative space-y-5">
      <li aria-hidden className="absolute bottom-6 left-6 top-6 w-0.5 bg-(--line)">
        <motion.div style={{ scaleY }} className="size-full origin-top bg-gradient-to-b from-brand via-plum to-ember" />
      </li>
      {processSteps.map((s, i) => (
        <li key={s.title} className="relative">
          <Reveal fx="right">
            <div className="flex gap-5">
              <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-white ring-4 ring-brand/30">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex-1 rounded-3xl border border-(--line) bg-white p-6 text-ink transition hover:border-brand">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-1.5 text-slate-600">{s.text}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
