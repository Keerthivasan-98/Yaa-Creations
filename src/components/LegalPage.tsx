import type { ReactNode } from 'react';
import { PageHero } from './site';
import { accentLast } from './type';

export default function LegalPage({ title, path, blocks, updated }: { title: string; path: string; blocks: string[][]; updated?: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`l${out.length}`} className="mb-4 list-disc space-y-1 pl-6">{list.map((t) => <li key={t}>{t}</li>)}</ul>);
    list = [];
  };
  blocks.forEach(([tag, text], i) => {
    if (tag === 'li') { list.push(text); return; }
    flush();
    if (tag === 'h3') out.push(<h2 key={i} className="mb-3 mt-10 text-2xl font-bold">{text}</h2>);
    else if (tag === 'h4') out.push(<h3 key={i} className="mb-2 mt-6 text-lg font-bold">{text}</h3>);
    else out.push(<p key={i} className="mb-4 leading-7">{text}</p>);
  });
  flush();
  return (
    <>
      <PageHero eyebrow="Legal" title={accentLast(title)} intro={updated ? `Last updated: ${updated}` : 'YAA Creations'} crumbs={[[title, path]]} />
      <div className="bg-white py-16 md:py-24"><div className="wrap max-w-3xl">{out}</div></div>
    </>
  );
}
