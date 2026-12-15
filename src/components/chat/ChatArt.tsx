import { useId } from 'react';

/** The star from the logo, as a path in a 24 x 24 box. */
const STAR = 'M12 0C12.6 7 17 11.4 24 12 17 12.6 12.6 17 12 24 11.4 17 7 12.6 0 12 7 11.4 11.4 7 12 0Z';
const stars: [number, number, number, number][] = [
  [30, 22, 5, 0], [96, 14, 3.5, 0.8], [150, 30, 3, 1.6], [250, 20, 4, 0.4], [318, 14, 3, 2], [372, 32, 5, 1.2],
  [64, 70, 3, 2.4], [352, 84, 3.5, 0.6], [128, 58, 2.5, 1.4], [276, 62, 2.5, 2.2],
];

/**
 * The assistant's scene: an astronaut on a floating rock under a field of stars, drawn in the logo's colours.
 * Pure decoration, so it is hidden from screen readers. Motion is CSS only and stops when the visitor has asked for less motion.
 */
export function Scene({ className }: { className?: string }) {
  const k = useId().replace(/:/g, '');
  const g = (n: string) => `${k}-${n}`;
  const u = (n: string) => `url(#${g(n)})`;
  return (
    <svg aria-hidden viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" className={className}>
      <defs>
        <linearGradient id={g('sky')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080131" /><stop offset="1" stopColor="#2a0a5e" /></linearGradient>
        <radialGradient id={g('glow')} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#f6447e" stopOpacity="0.55" /><stop offset="1" stopColor="#f6447e" stopOpacity="0" /></radialGradient>
        <linearGradient id={g('suit')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf7fc" /><stop offset="1" stopColor="#b9a4e6" /></linearGradient>
        <linearGradient id={g('visor')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d0f66" /><stop offset="1" stopColor="#080131" /></linearGradient>
        <linearGradient id={g('legs')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6447e" /><stop offset="1" stopColor="#c81e58" /></linearGradient>
        <linearGradient id={g('rock')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a2a9c" /><stop offset="1" stopColor="#2a0a5e" /></linearGradient>
        <linearGradient id={g('shard')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a5be0" /><stop offset="1" stopColor="#3b1180" /></linearGradient>
      </defs>

      <rect width="400" height="160" fill={u('sky')} />
      <ellipse cx="200" cy="140" rx="150" ry="70" fill={u('glow')} />

      {stars.map(([x, y, s, d], i) => (
        <path key={i} d={STAR} className="chat-star" style={{ animationDelay: `${d}s` }} fill={i % 3 === 0 ? '#ff8e01' : '#fff'} opacity={i % 3 === 0 ? 0.95 : 0.7} transform={`translate(${x - s} ${y - s}) scale(${(s * 2) / 24})`} />
      ))}

      {/* A thin light line from each small island to the middle rock. */}
      <path d="M118 128 Q146 146 168 144" fill="none" stroke="#f6447e" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M282 126 Q254 146 232 144" fill="none" stroke="#ff8e01" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />

      {/* Floating shards, left and right. */}
      <g className="chat-bob" style={{ animationDelay: '-1s' }}>
        <polygon points="34,14 66,6 80,40 56,84 36,58" fill={u('shard')} />
        <polygon points="66,6 80,40 56,84" fill="#b78af0" fillOpacity="0.45" />
        <polygon points="34,14 66,6 52,34" fill="#fff" fillOpacity="0.18" />
      </g>
      <g className="chat-bob" style={{ animationDelay: '-3s' }}>
        <polygon points="344,12 372,22 366,58 344,92 330,50" fill={u('shard')} />
        <polygon points="344,12 372,22 358,40" fill="#fff" fillOpacity="0.2" />
        <polygon points="372,22 366,58 344,92 358,40" fill="#b78af0" fillOpacity="0.4" />
      </g>

      {/* Small islands. */}
      <g className="chat-bob" style={{ animationDelay: '-2s' }}>
        <path d="M76 124 Q100 118 122 124 L112 140 Q100 150 90 140 Z" fill={u('rock')} />
        <ellipse cx="99" cy="124" rx="23" ry="4.5" fill="#ff8e01" fillOpacity="0.9" />
        <path d="M90 121 l2 -7 l2 7 M100 121 l2 -9 l2 9 M109 121 l2 -6 l2 6" stroke="#f6447e" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>
      <g className="chat-bob" style={{ animationDelay: '-4s' }}>
        <path d="M278 122 Q302 116 326 122 L316 138 Q302 148 288 138 Z" fill={u('rock')} />
        <ellipse cx="302" cy="122" rx="24" ry="4.5" fill="#ff8e01" fillOpacity="0.9" />
        <path d="M292 119 l2 -7 l2 7 M302 119 l2 -9 l2 9 M312 119 l2 -6 l2 6" stroke="#f6447e" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>

      {/* The middle rock and the astronaut. */}
      <path d="M140 132 Q152 156 178 160 L222 160 Q248 156 260 132 Z" fill={u('rock')} />
      <ellipse cx="200" cy="132" rx="62" ry="9" fill="#9a3fc0" />
      <ellipse cx="200" cy="131" rx="62" ry="8" fill="none" stroke="#ff8e01" strokeWidth="2" strokeOpacity="0.9" />
      <ellipse cx="200" cy="130" rx="22" ry="3.5" fill="#080131" fillOpacity="0.45" />

      <g className="chat-bob-s">
        <rect x="186" y="98" width="11" height="30" rx="5.5" fill={u('legs')} />
        <rect x="203" y="98" width="11" height="30" rx="5.5" fill={u('legs')} />
        <ellipse cx="191" cy="128" rx="9" ry="4.2" fill="#fbf7fc" />
        <ellipse cx="209" cy="128" rx="9" ry="4.2" fill="#fbf7fc" />
        <rect x="171" y="66" width="9" height="20" rx="4.5" fill="#5b1280" />
        <rect x="220" y="66" width="9" height="20" rx="4.5" fill="#5b1280" />
        <rect x="171" y="70" width="11" height="32" rx="5.5" fill={u('suit')} />
        <rect x="218" y="70" width="11" height="32" rx="5.5" fill={u('suit')} />
        <rect x="177" y="62" width="46" height="44" rx="17" fill={u('suit')} />
        <path d={STAR} fill="#ff8e01" transform="translate(192.5 76.5) scale(0.62)" />
        <circle cx="200" cy="48" r="23" fill={u('suit')} />
        <ellipse cx="200" cy="49" rx="16" ry="14" fill={u('visor')} />
        <ellipse cx="193" cy="43" rx="5" ry="3" fill="#fff" fillOpacity="0.55" transform="rotate(-25 193 43)" />
        <path d="M205 56 Q212 54 214 47" stroke="#f6447e" strokeWidth="2" strokeLinecap="round" fill="none" />
        <ellipse cx="177" cy="50" rx="3.6" ry="7.5" fill="#f6447e" />
        <ellipse cx="223" cy="50" rx="3.6" ry="7.5" fill="#f6447e" />
        <path d="M200 25 L200 16" stroke="#fbf7fc" strokeWidth="2" strokeLinecap="round" />
        <circle cx="200" cy="14.5" r="3" fill="#ff8e01" />
      </g>
    </svg>
  );
}

/** A small helmet for the launcher button. */
export function Helmet({ className }: { className?: string }) {
  const k = useId().replace(/:/g, '');
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={className}>
      <defs>
        <linearGradient id={`${k}-s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#cdbff0" /></linearGradient>
        <linearGradient id={`${k}-v`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d0f66" /><stop offset="1" stopColor="#080131" /></linearGradient>
      </defs>
      <path d="M20 3 L20 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="3" r="2.2" fill="#ff8e01" />
      <circle cx="20" cy="22" r="14" fill={`url(#${k}-s)`} />
      <ellipse cx="20" cy="22.5" rx="9.5" ry="8.5" fill={`url(#${k}-v)`} />
      <ellipse cx="16.5" cy="19" rx="3.2" ry="1.9" fill="#fff" fillOpacity="0.55" transform="rotate(-25 16.5 19)" />
      <ellipse cx="6" cy="23" rx="2.4" ry="4.6" fill="#f6447e" />
      <ellipse cx="34" cy="23" rx="2.4" ry="4.6" fill="#f6447e" />
    </svg>
  );
}
