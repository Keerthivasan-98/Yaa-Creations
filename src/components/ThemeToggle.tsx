'use client';
import { Moon, Sun } from 'lucide-react';

/** Dark is the default; the choice is remembered on this device. Icons are swapped by CSS, so no state is needed. */
export default function ThemeToggle() {
  const flip = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* storage blocked: the choice lasts for this visit */ }
  };
  return (
    <button type="button" onClick={flip} aria-label="Switch between dark and light theme" title="Dark / light theme" className="grid size-11 shrink-0 place-items-center rounded-full bg-current/10 transition hover:bg-current/20">
      <Sun aria-hidden className="dark-only size-5" />
      <Moon aria-hidden className="light-only size-5" />
    </button>
  );
}
