'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { whatsapp } from '@/data/site';
import { Spark } from '../type';
import { Scene } from './ChatArt';
import { ask, MENU, reply, type Link as ReplyLink, type Reply } from './flow';

type Msg = { id: number; who: 'bot' | 'me'; text?: string; reply?: Reply };

const still = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const chip = 'inline-flex min-h-10 [@media(pointer:coarse)]:min-h-11 items-center rounded-full border border-pink/50 bg-white/[0.06] px-3.5 py-1.5 text-left text-sm font-semibold leading-snug text-white transition hover:border-pink hover:bg-brand active:scale-[0.98]';
const action = (primary?: boolean) => cn('inline-flex min-h-10 [@media(pointer:coarse)]:min-h-11 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition', primary ? 'bg-gradient-to-r from-brand to-plum text-white hover:brightness-110' : 'border border-white/25 text-white hover:border-white hover:bg-white/10');

function Action({ l, close }: { l: ReplyLink; close: () => void }) {
  const inner = <>{l.label}{(l.external || l.primary) && <ArrowUpRight aria-hidden className="size-3.5" />}</>;
  if (l.external) {
    const web = /^https?:/.test(l.href);
    return <a href={l.href} {...(web ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={action(l.primary)}>{inner}</a>;
  }
  return <Link href={l.href} onClick={close} className={action(l.primary)}>{inner}</Link>;
}

function Bubble({ m, close, children }: { m: Msg; close: () => void; children?: React.ReactNode }) {
  if (m.who === 'me') {
    return <div data-msg="me" className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-gradient-to-br from-brand to-plum px-4 py-2.5 text-sm font-medium text-white">{m.text}</div>;
  }
  const r = m.reply!;
  return (
    <div data-msg="bot" className="mr-auto flex max-w-[94%] gap-2">
      <span aria-hidden className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-pink to-ember"><Spark className="size-3.5 text-ink" /></span>
      <div className="min-w-0 space-y-3">
        <div className="space-y-2.5 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.07] px-4 py-3 text-sm leading-relaxed text-white/90">
          {r.text.map((t, i) => <p key={i} className="[overflow-wrap:anywhere]">{t}</p>)}
          {r.list && (
            r.ordered
              ? <ol className="space-y-1 pl-5 [&>li]:list-decimal [&>li]:marker:text-ember">{r.list.map((t) => <li key={t}>{t}</li>)}</ol>
              : <ul className="space-y-1">{r.list.map((t) => <li key={t} className="flex gap-2"><Spark className="mt-1.5 size-2.5 shrink-0 text-ember" />{t}</li>)}</ul>
          )}
          {r.links && <div className="flex flex-wrap gap-2 pt-1">{r.links.map((l) => <Action key={l.label} l={l} close={close} />)}</div>}
        </div>
        {children}
      </div>
    </div>
  );
}

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>(() => [{ id: 0, who: 'bot', reply: reply('hello') }]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const next = useRef(1);
  const scroller = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const timer = useRef<number>(0);
  // On phones the on-screen keyboard covers the bottom of the page without resizing it. The panel follows the visible part instead, so the field stays in view.
  const [kb, setKb] = useState<{ h: number; bottom: number } | null>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (open) title.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => {
    const v = window.visualViewport;
    if (!v) return;
    const sync = () => {
      const covered = window.innerHeight - v.height - v.offsetTop;
      setKb(v.scale <= 1.01 && covered > 80 ? { h: v.height, bottom: covered } : null);
    };
    sync();
    v.addEventListener('resize', sync);
    v.addEventListener('scroll', sync);
    return () => { v.removeEventListener('resize', sync); v.removeEventListener('scroll', sync); };
  }, []);

  // A new answer is scrolled to its first line, so the start is never pushed out of sight; a typed question goes to the bottom.
  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    const all = box.querySelectorAll<HTMLElement>('[data-msg]');
    const el = all[all.length - 1];
    const top = el?.dataset.msg === 'bot' ? Math.max(0, el.offsetTop - 12) : box.scrollHeight;
    box.scrollTo({ top, behavior: still() ? 'auto' : 'smooth' });
  }, [msgs, typing, kb?.h]);

  const send = (label: string, make: () => Reply) => {
    if (typing) return;
    setMsgs((m) => [...m, { id: next.current++, who: 'me', text: label }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setMsgs((m) => [...m, { id: next.current++, who: 'bot', reply: make() }]);
      setTyping(false);
    }, still() ? 0 : 450);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    send(text, () => ask(text));
  };

  const lastBot = [...msgs].reverse().find((m) => m.who === 'bot');
  return (
    <section
      id="yaa-chat"
      role="dialog"
      aria-label="YAA Creations assistant"
      data-open={open}
      data-lenis-prevent
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      inert={!open}
      style={kb ? { bottom: kb.bottom + 8, height: `min(40rem, ${Math.max(160, kb.h - 16)}px)` } : undefined}
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 z-[55] flex h-[min(40rem,calc(100svh-6.5rem))] max-sm:[@media(max-height:30rem)]:h-[calc(100svh-5.5rem)] w-[min(24rem,calc(100vw-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-[28px] border border-white/15 bg-ink text-white shadow-[0_30px_80px_-20px_rgba(8,1,49,0.9)] transition-[opacity,translate,scale,visibility] duration-300 ease-out data-[open=false]:invisible data-[open=false]:translate-y-4 data-[open=false]:scale-95 data-[open=false]:opacity-0 sm:right-6 sm:bottom-6"
    >
      <header className="shrink-0 bg-ink">
        <div className="flex items-center justify-between gap-3 px-4 pb-1 pt-3 [@media(max-height:30rem)]:pt-2">
          <div>
            <h2 ref={title} tabIndex={-1} className="flex items-center gap-2 font-display text-lg font-bold leading-tight outline-none"><Spark className="size-3.5 text-ember" />YAA Guide</h2>
            <p className="text-xs text-white/75 [@media(max-height:30rem)]:hidden">Guided help. No sign-up needed.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close assistant" className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/25"><X aria-hidden className="size-5" /></button>
        </div>
        {/* The picture gives way on short screens, so the conversation keeps the room. */}
        {!kb && <Scene className="block h-32 w-full [@media(max-height:42.5rem)]:hidden" />}
      </header>

      <div ref={scroller} role="log" aria-live="polite" aria-label="Conversation" className="relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-color:rgba(255,255,255,.3)_transparent] [scrollbar-width:thin]">
        {msgs.map((m) => (
          <Bubble key={m.id} m={m} close={onClose}>
            {m === lastBot && !typing && m.reply && (
              <div className="flex flex-wrap gap-2">
                {(m.reply.chips ?? []).map((c) => <button key={c.go + c.label} type="button" className={chip} onClick={() => send(c.label, () => reply(c.go))}>{c.label}</button>)}
                {m.reply.chips !== MENU && <button type="button" className={cn(chip, 'border-white/25 text-white/85')} onClick={() => send('Main menu', () => reply('hello'))}>Main menu</button>}
              </div>
            )}
          </Bubble>
        ))}
        {typing && (
          <div data-msg="typing" aria-hidden className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.07] px-4 py-3">
            {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-pulse rounded-full bg-white/70" style={{ animationDelay: `${i * 160}ms` }} />)}
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-white/10 bg-navy/60 p-3 [@media(max-height:30rem)]:p-2">
        <form onSubmit={submit} className="flex items-center gap-2">
          <label htmlFor="yaa-chat-input" className="sr-only">Type a topic or question</label>
          <input
            id="yaa-chat-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={120}
            autoComplete="off"
            placeholder="Type a topic, e.g. pricing"
            className="h-11 min-w-0 flex-1 rounded-full border border-white/20 bg-white/[0.07] px-4 text-base text-white placeholder:text-white/60 focus:border-pink focus:outline-none sm:text-sm"
          />
          <a href={whatsapp('Hi YAA Creations, I have a question.')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="hidden size-11 shrink-0 place-items-center rounded-full border border-white/25 text-ember transition hover:bg-white/10 [@media(max-height:30rem)]:grid"><MessageCircle aria-hidden className="size-[1.1rem]" /></a>
          <button type="submit" aria-label="Send" disabled={!draft.trim() || typing} className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-plum text-white transition hover:brightness-110 disabled:opacity-45"><Send aria-hidden className="size-[1.1rem]" /></button>
        </form>
        <a href={whatsapp('Hi YAA Creations, I have a question.')} target="_blank" rel="noopener noreferrer" className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-full text-sm [@media(max-height:30rem)]:hidden font-semibold text-white/85 transition hover:bg-white/10 hover:text-white">
          <MessageCircle aria-hidden className="size-4 text-ember" /><span><span className="max-[24rem]:hidden">Prefer a person? </span>Chat on WhatsApp</span><ArrowUpRight aria-hidden className="size-3.5" />
        </a>
      </div>
    </section>
  );
}
