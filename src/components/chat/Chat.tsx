'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Helmet } from './ChatArt';

// The conversation itself loads only when someone first opens it (or points at the button), so it costs the page nothing until then.
const load = () => import('./ChatPanel');
const ChatPanel = dynamic(load, { ssr: false });

const TEASED = 'yaa-chat-teased';

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [tease, setTease] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const wasOpen = useRef(false);

  // The panel gets out of the way when a link in it takes the visitor to another page.
  useEffect(() => { setOpen(false); }, [path]);

  // Give the focus back to the button when the panel closes.
  useEffect(() => {
    if (wasOpen.current && !open) button.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  // One quiet hello per visit, a few seconds in. It is never shown again once the visitor has seen it or opened the chat.
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(TEASED); } catch { /* storage blocked: skip the hello */ seen = true; }
    if (seen) return;
    const show = window.setTimeout(() => { setTease(true); try { sessionStorage.setItem(TEASED, '1'); } catch { /* ignore */ } }, 7000);
    const hide = window.setTimeout(() => setTease(false), 15000);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, []);

  const toggle = () => { setLoaded(true); setTease(false); setOpen((o) => !o); };

  return (
    <>
      {loaded && <ChatPanel open={open} onClose={() => setOpen(false)} />}
      <div inert={open} className={cn('chat-launcher fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 z-[55] transition duration-200 sm:bottom-6 sm:right-6 print:hidden', open && 'scale-75 opacity-0')}>
        {tease && !open && (
          <button type="button" tabIndex={-1} aria-hidden onClick={toggle} className="chat-hello absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-xl shadow-ink/30 max-[22rem]:hidden">
            Hi! Need a hand?
          </button>
        )}
        <button
          ref={button}
          type="button"
          onClick={toggle}
          onPointerEnter={() => void load()}
          onFocus={() => void load()}
          aria-label="Open the YAA Creations assistant"
          aria-expanded={open}
          aria-controls={loaded ? 'yaa-chat' : undefined}
          aria-haspopup="dialog"
          className="group relative grid size-14 place-items-center rounded-full bg-gradient-to-br from-brand via-[#a01a6a] to-plum shadow-[0_12px_30px_-8px_rgba(214,36,95,0.7)] ring-2 ring-white/40 transition duration-300 hover:scale-105 hover:ring-white/70 active:scale-95 sm:size-16"
        >
          <Helmet className="size-9 transition duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg] sm:size-10" />
          <span aria-hidden className="absolute -right-0.5 -top-0.5 size-4 bg-ember chat-star" style={{ clipPath: 'var(--star)' }} />
        </button>
      </div>
    </>
  );
}
