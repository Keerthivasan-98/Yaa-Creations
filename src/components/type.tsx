// Typography pieces that need no client code: the serif accent, the hover letter roll and the logo's spark.
import { Fragment, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

export type AccentWord = { word: string; accent: boolean; k: number; n: number };

/** Splits "Plain words *accent words*" into words. Marked words take the italic serif accent; k of n places each on one shared gradient. */
export function accentWords(text: string): AccentWord[] {
  let on = false;
  const words = text.split(' ').filter(Boolean).map((raw) => {
    if (raw.startsWith('*')) on = true;
    const out = { word: raw.replaceAll('*', ''), accent: on, k: 0, n: 1 };
    if (raw.endsWith('*')) on = false;
    return out;
  });
  for (let i = 0; i < words.length; i++) {
    if (!words[i].accent) continue;
    let end = i;
    while (end + 1 < words.length && words[end + 1].accent) end++;
    for (let j = i; j <= end; j++) { words[j].k = j - i; words[j].n = end - i + 1; }
    i = end;
  }
  return words;
}

export const accentStyle = (w: AccentWord) => (w.accent ? ({ '--k': w.k, '--n': w.n } as CSSProperties) : undefined);

/** The same text without the accent markers, for labels and metadata. */
export const plain = (text: string) => text.replaceAll('*', '');

/** Marks the last word of a title for the accent. */
export const accentLast = (text: string) => text.replace(/(\S+)\s*$/, '*$1*');

/** Static heading text with `*marked*` words in the accent. */
export function Accented({ text }: { text: string }) {
  return (
    <>
      {accentWords(text).map((w, i, all) => (
        <Fragment key={i}>
          {w.accent ? <em className="accent" style={accentStyle(w)}>{w.word}</em> : w.word}
          {i < all.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Letters that roll over when the link or button around them is hovered.
 * It is hidden from assistive technology, so the link or button must carry the same text as its aria-label.
 */
export function Roll({ text, className }: { text: string; className?: string }) {
  let n = 0;
  return (
    <span aria-hidden className={cn('roll', className)}>
      {text.split(' ').map((word, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className="roll-w">
            {Array.from(word).map((ch, k) => (
              <span key={k} className="roll-c" style={{ '--i': n++ } as CSSProperties}><span data-c={ch}>{ch}</span></span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

/** The logo's orbit: tilted rings with two comets running round them. Colour comes from the text colour. */
export function Orbits({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 600" fill="none" className={className}>
      <g transform="rotate(-24 300 300)">
        {[1, 0.74, 0.5].map((k, i) => <ellipse key={k} cx="300" cy="300" rx={290 * k} ry={120 * k} stroke="currentColor" strokeOpacity={0.2 - i * 0.05} vectorEffect="non-scaling-stroke" />)}
        <ellipse className="hero-comet" cx="300" cy="300" rx="290" ry="120" pathLength={100} stroke="#ff8e01" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <ellipse className="hero-comet [animation-direction:reverse] [animation-duration:14s]" cx="300" cy="300" rx={290 * 0.74} ry={120 * 0.74} pathLength={100} stroke="#f6447e" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

/** The four-point star from the logo. */
export function Spark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C12.6 7 17 11.4 24 12 17 12.6 12.6 17 12 24 11.4 17 7 12.6 0 12 7 11.4 11.4 7 12 0Z" />
    </svg>
  );
}
