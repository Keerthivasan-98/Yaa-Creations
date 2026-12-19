// The five scenes of the day, flat and layered, on a 400 x 440 canvas anchored to the bottom.
// The first 110 units are sky only, so a shorter stage on phones crops nothing important.
// Base styles show each scene finished; the animations (globals.css, .d-*) only run while the scene has data-on.
import type { CSSProperties, ReactNode } from 'react';

const d = (s: number): CSSProperties => ({ '--d': `${s}s` } as CSSProperties);
const INK = '#080131';
const VIOLET = '#6c4bff';
const GOLD = '#ffb938';

const Person = ({ x, y, s = 1, skin = '#c98f66', hair = '#1b1613', shirt = VIOLET }: { x: number; y: number; s?: number; skin?: string; hair?: string; shirt?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 70 Q-22 28 0 28 Q22 28 22 70Z" fill={shirt} />
    <rect x="-5" y="18" width="10" height="14" rx="4" fill={skin} />
    <circle cy="6" r="14" fill={skin} />
    <path d="M-14 4 Q-13 -12 0 -12 Q14 -12 14 4 Q6 -4 -14 4Z" fill={hair} />
  </g>
);

const Card = ({ x, y, w, h, fill = '#fff', stroke, children, className = 'd-pop', delay = 0 }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; children?: ReactNode; className?: string; delay?: number }) => (
  <g className={className} style={d(delay)}>
    <rect x={x + 3} y={y + 6} width={w} height={h} rx="14" fill="#000" opacity="0.18" />
    <rect x={x} y={y} width={w} height={h} rx="14" fill={fill} stroke={stroke} strokeWidth={stroke ? 2 : 0} />
    {children}
  </g>
);

const Layer = ({ i, on, children }: { i: number; on: boolean; children: ReactNode }) => (
  <svg aria-hidden data-i={i} data-on={on} viewBox="0 0 400 440" preserveAspectRatio="xMidYMax slice" className="day-scene absolute inset-0 size-full transition-opacity duration-[1400ms]" style={{ opacity: on ? 1 : 0 }}>
    {children}
  </svg>
);

/* 9:00 AM, Yaa Connect: the office entrance and a face scan */
const Office = () => (
  <>
    <rect y="338" width="400" height="102" fill="#e8c88e" />
    <rect y="338" width="400" height="8" fill="#d8b377" />
    <rect x="196" y="150" width="176" height="190" rx="6" fill="#5b6fb0" />
    <rect x="196" y="150" width="176" height="14" rx="4" fill="#475a9c" />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={212 + c * 52} y={176 + r * 32} width="38" height="20" rx="3" fill="#ffeab8" />))}
    <rect x="262" y="262" width="48" height="76" rx="4" fill="#2a2f68" />
    <rect x="268" y="268" width="36" height="70" rx="3" fill="#ffd98a" opacity="0.45" />
    <circle cx="60" cy="318" r="30" fill="#6aa66b" /><circle cx="92" cy="326" r="22" fill="#7bb97c" />
    <rect x="58" y="330" width="6" height="12" fill="#6b4a2f" />
    <Person x={150} y={256} s={1.5} shirt={VIOLET} />
    {/* the scan: corners, a sweeping line and the check-in badge */}
    <g className="d-pop" style={d(0.4)} fill="none" stroke={VIOLET} strokeWidth="3.5" strokeLinecap="round">
      <path d="M116 236 v-14 h14 M184 236 v-14 h-14 M116 274 v14 h14 M184 274 v14 h-14" transform="translate(0 -22)" />
    </g>
    <g transform="translate(0 -22)"><rect className="d-scan" x="120" y="236" width="60" height="3" rx="1.5" fill={VIOLET} /></g>
    <Card x={36} y={168} w={138} h={36} className="d-pop" delay={1.4}>
      <circle cx={58} cy={186} r="9" fill="#22c55e" /><path d="M53 186 l4 4 l7 -8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x={74} y={191} fontSize="12" fontWeight="800" fill={INK}>9:00 · Checked in</text>
    </Card>
  </>
);

/* 12:00 PM, DocMotez: a patient books a slot, a doctor card appears */
const Clinic = () => (
  <>
    <rect y="338" width="400" height="102" fill="#bfe2c6" />
    <rect y="338" width="400" height="8" fill="#a6d0ae" />
    <rect x="214" y="156" width="156" height="184" rx="8" fill="#ffffff" />
    <rect x="214" y="156" width="156" height="16" rx="5" fill="#dbeafe" />
    <path d="M292 188 v36 M274 206 h36" stroke="#e11d48" strokeWidth="11" strokeLinecap="round" />
    {[0, 1].map((c) => <rect key={c} x={230 + c * 70} y={242} width="44" height="30" rx="3" fill="#a5d3ff" />)}
    <rect x="272" y="288" width="40" height="52" rx="3" fill="#2f6fd0" />
    <circle cx="40" cy="322" r="26" fill="#58a97a" /><circle cx="74" cy="330" r="18" fill="#6fbd8c" />
    <Person x={120} y={262} s={1.5} shirt="#0b63c5" skin="#d9a07a" />
    {/* the patient's phone */}
    <rect x="137" y="294" width="20" height="34" rx="4" fill="#0b1226" /><rect x="140" y="298" width="14" height="24" rx="2" fill="#7dd3fc" />
    <Card x={44} y={150} w={168} h={84} className="d-pop d-float" delay={0.5}>
      <circle cx={74} cy={180} r="17" fill="#f9a8d4" /><circle cx={74} cy={176} r="7" fill="#d9a07a" /><path d="M62 192 Q74 180 86 192" fill="#fff" />
      <text x={100} y={177} fontSize="13" fontWeight="800" fill={INK}>Dr. Meera Rao</text>
      <text x={100} y={193} fontSize="10.5" fontWeight="600" fill="#33557a">Cardiology · 12:30 PM</text>
      <rect x={60} y={208} width="136" height="18" rx="9" fill="#16a34a" />
      <text x={128} y={221} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fff">Slot booked ✓</text>
    </Card>
  </>
);

/* 3:00 PM, Doc DentQ: a dental chair, a tooth chart that updates, a bill that is sent */
const tooth = 'M-7 -9 C-7 -14 -2 -14 0 -11 C2 -14 7 -14 7 -9 C7 -3 5 1 4.5 7 C4 12 1.5 12 1 7 C0.6 4 -0.6 4 -1 7 C-1.5 12 -4 12 -4.5 7 C-5 1 -7 -3 -7 -9Z';
const Dental = () => (
  <>
    <rect y="0" width="400" height="440" fill="#fff4de" opacity="0.0" />
    <rect y="336" width="400" height="104" fill="#e9caa0" />
    <rect x="30" y="150" width="120" height="120" rx="8" fill="#ffffff" opacity="0.7" /><path d="M90 178 v64 M58 210 h64" stroke="#14b8a6" strokeWidth="9" strokeLinecap="round" />
    {/* chair */}
    <rect x="236" y="300" width="14" height="38" fill="#0f766e" /><rect x="212" y="334" width="62" height="8" rx="4" fill="#0f766e" />
    <rect x="150" y="286" width="118" height="22" rx="11" fill="#14b8a6" />
    <path d="M150 288 L108 232 Q104 222 116 220 Q130 218 136 228 L172 282Z" fill="#2dd4bf" />
    <rect x="96" y="212" width="34" height="14" rx="7" fill="#0d9488" transform="rotate(-24 113 219)" />
    <path d="M268 296 Q292 296 296 270 V216" fill="none" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="296" cy="208" rx="22" ry="10" fill="#e2e8f0" /><path d="M280 216 L254 280 H322 L312 216Z" fill="#fde68a" opacity="0.28" className="d-beam" />
    <Card x={34} y={92} w={188} h={104} className="d-pop" delay={0.3}>
      <text x={50} y={116} fontSize="12" fontWeight="800" fill={INK}>Tooth chart</text>
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={tooth} transform={`translate(${60 + i * 21} 152) scale(1.55)`} fill={i === 3 ? '#fca5a5' : '#f1f5f9'} stroke="#94a3b8" strokeWidth="0.9" />)}
      <path className="d-healed" d={tooth} transform="translate(123 152) scale(1.55)" fill="#4ade80" stroke="#16a34a" strokeWidth="0.9" />
      <g className="d-sparkle" style={d(1.5)}><path d="M141 126 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill={GOLD} /></g>
    </Card>
    <Card x={218} y={104} w={150} h={50} className="d-pop" delay={2.1}>
      <path className="d-fly" style={d(2.6)} d="M236 130 l22 -9 l-5 20 l-5 -7z" fill={VIOLET} />
      <text x={270} y={124} fontSize="12" fontWeight="800" fill={INK}>Bill sent</text>
      <text x={270} y={141} fontSize="10" fontWeight="600" fill="#475569">₹1,200 · WhatsApp</text>
    </Card>
  </>
);

/* 6:30 PM, TurfyLock: floodlit turf, a slot flips to Locked */
const Turf = () => (
  <>
    <path d="M-20 440 L70 312 H330 L420 440Z" fill="#1d9c52" />
    <path d="M70 312 H330 L420 440 H-20Z" fill="#0d5a30" opacity="0.35" />
    <path d="M200 312 V440 M24 378 H376 M96 312 L60 440 M304 312 L340 440" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" fill="none" />
    {[56, 344].map((x) => (
      <g key={x}>
        <polygon className="d-beam" points={`${x - 14},118 ${x + 14},118 ${x > 200 ? x - 150 : x + 150},330 ${x > 200 ? x - 40 : x + 40},330`} fill="#fff7c2" opacity="0.28" />
        <rect x={x - 3} y="124" width="6" height="190" fill="#2a2150" />
        <rect x={x - 24} y="96" width="48" height="26" rx="5" fill="#1b1340" />
        {[-14, 0, 14].map((o) => <circle key={o} cx={x + o} cy="109" r="5" fill="#fff7c2" />)}
      </g>
    ))}
    {/* a cricket bat and a bouncing ball */}
    <g transform="translate(92 392) rotate(-18)"><rect x="-6" y="-58" width="12" height="52" rx="4" fill="#d9a066" /><rect x="-2.5" y="-4" width="5" height="22" rx="2.5" fill="#3b2a1a" /></g>
    <circle className="d-bounce" cx="136" cy="404" r="7" fill="#ef4444" />
    <Card x={92} y={150} w={216} h={92} fill={INK} stroke="#a3e635" className="d-pop" delay={0.3}>
      <text x={110} y={176} fontSize="12" fontWeight="700" fill="#cbd5e1">Box Cricket Arena</text>
      <text x={110} y={200} fontSize="17" fontWeight="800" fill="#fff">7:00 – 8:00 PM</text>
      <g>
        <g className="d-was"><rect x={110} y={210} width="86" height="22" rx="11" fill="#22c55e" /><text x={153} y={225.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#052e16">Open</text></g>
        <g className="d-now"><rect x={110} y={210} width="86" height="22" rx="11" fill="#a3e635" /><text x={160} y={225.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#1a2e05">Locked</text>
          <rect x={120} y={220} width="9" height="7" rx="1.5" fill="#1a2e05" /><path d="M122 220 v-3 a2.5 2.5 0 0 1 5 0 v3" fill="none" stroke="#1a2e05" strokeWidth="1.6" /></g>
      </g>
    </Card>
  </>
);

/* 9:00 PM, AARUDAM AI: a family under the stars, a birth chart and the daily horoscope */
const stars: [number, number, number][] = Array.from({ length: 34 }, (_, i) => [(i * 97) % 390 + 6, (i * 53) % 230 + 6, 0.9 + (i % 3) * 0.55]);
const Night = () => (
  <>
    {stars.map(([x, y, r], i) => <circle key={i} className={i % 3 === 0 ? 'd-twinkle' : undefined} style={d((i % 7) * 0.3)} cx={x} cy={y} r={r} fill="#fde68a" opacity="0.9" />)}
    <rect y="346" width="400" height="94" fill="#0b0442" />
    {/* a gopuram silhouette */}
    <g fill="#120657">
      <rect x="296" y="318" width="86" height="30" /><path d="M302 318 L312 286 H368 L378 318Z" /><path d="M312 286 L322 258 H358 L368 286Z" /><path d="M322 258 L331 232 H349 L358 258Z" /><path d="M331 232 L340 206 L349 232Z" />
    </g>
    <rect x="337" y="198" width="6" height="10" fill={GOLD} /><circle cx="340" cy="196" r="3" fill={GOLD} />
    {[[318, 296], [340, 296], [362, 296], [334, 268], [346, 268]].map(([x, y], i) => <rect key={i} x={x - 3} y={y} width="6" height="9" rx="1" fill={GOLD} opacity="0.7" />)}
    {/* the family */}
    <g fill="#1a0e63">
      <Person x={60} y={290} s={1.25} shirt="#3a26a8" skin="#3a26a8" hair="#3a26a8" /><Person x={104} y={298} s={1.15} shirt="#3a26a8" skin="#3a26a8" hair="#3a26a8" />
      <Person x={140} y={316} s={0.8} shirt="#3a26a8" skin="#3a26a8" hair="#3a26a8" /><Person x={168} y={320} s={0.72} shirt="#3a26a8" skin="#3a26a8" hair="#3a26a8" />
    </g>
    <Card x={34} y={128} w={156} h={124} fill="#150a52" stroke={GOLD} className="d-pop" delay={0.3}>
      <text x={50} y={152} fontSize="11.5" fontWeight="800" fill={GOLD}>Birth chart · Simha</text>
      <g fill="none" stroke={GOLD} strokeOpacity="0.85" strokeWidth="1.2"><rect x="50" y="162" width="124" height="76" /><path d="M81 162 v76 M112 162 v76 M143 162 v76 M50 181 h124 M50 200 h124 M50 219 h124" /></g>
      {[[65, 172], [128, 191], [96, 210], [158, 229], [65, 229], [128, 172]].map(([x, y], i) => <circle key={i} className="d-pop" style={d(0.9 + i * 0.25)} cx={x} cy={y} r="4.2" fill={i % 2 ? '#a78bfa' : GOLD} />)}
    </Card>
    <Card x={140} y={222} w={204} h={72} fill="#ffffff" className="d-pop" delay={2.4}>
      <text x={156} y={246} fontSize="11" fontWeight="800" fill="#6b21a8">Today’s horoscope</text>
      <text x={156} y={264} fontSize="11.5" fontWeight="700" fill={INK}>A good day for new beginnings.</text>
      <text x={156} y={283} fontSize="13" fill={GOLD}>★★★★★</text>
    </Card>
  </>
);

export function Scenes({ active }: { active: number }) {
  const list = [Office, Clinic, Dental, Turf, Night];
  return <>{list.map((S, i) => <Layer key={i} i={i} on={i === active}><S /></Layer>)}</>;
}
