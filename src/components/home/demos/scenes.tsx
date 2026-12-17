// The five product stories, drawn in SVG on a 300 x 320 canvas. Timing and copy come from data/heroDemos.ts.
// Keep the important content inside x 20-280, because the canvas is cropped at the sides on narrow cards.
import type { ReactNode } from 'react';
import type { DemoConfig } from '@/data/heroDemos';

type Scene = (p: { cfg: DemoConfig; uid: string; plain: boolean }) => ReactNode;
const at = (c: [number, number], more: Record<string, string | number> = {}) => ({ 'data-t': `${c[0]}-${c[1]}`, ...more });
const W = '#ffffff';

function Backdrop({ cfg, uid, plain, children }: { cfg: DemoConfig; uid: string; plain: boolean; children?: ReactNode }) {
  const { from, to, accent } = cfg.palette;
  return (
    <>
      <defs>
        <linearGradient id={`${uid}bg`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        <radialGradient id={`${uid}glow`}><stop offset="0" stopColor={accent} stopOpacity="0.55" /><stop offset="1" stopColor={accent} stopOpacity="0" /></radialGradient>
      </defs>
      {!plain && <rect width="300" height="320" fill={`url(#${uid}bg)`} />}
      <circle cx="150" cy="150" r="150" fill={`url(#${uid}glow)`} opacity="0.5" />
      {children}
    </>
  );
}

/** A phone whose screen clips its children. */
function Phone({ uid, x = 90, y = 38, w = 120, h = 246, bg = '#0b1020', children }: { uid: string; x?: number; y?: number; w?: number; h?: number; bg?: string; children: ReactNode }) {
  return (
    <g>
      <clipPath id={`${uid}scr`}><rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx="15" /></clipPath>
      <rect x={x} y={y} width={w} height={h} rx="20" fill="#05060f" stroke={W} strokeOpacity="0.28" strokeWidth="1.5" />
      <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx="15" fill={bg} />
      <g clipPath={`url(#${uid}scr)`}>{children}</g>
      <rect x={x + w / 2 - 14} y={y + 8} width="28" height="5" rx="2.5" fill="#05060f" />
    </g>
  );
}

const Person = ({ x, y, s = 1, skin = '#d9a07a', hair = '#1b1613', shirt = '#3b82f6', smile = false }: { x: number; y: number; s?: number; skin?: string; hair?: string; shirt?: string; smile?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 96 Q-30 44 0 44 Q30 44 30 96Z" fill={shirt} />
    <rect x="-6" y="30" width="12" height="18" rx="5" fill={skin} />
    <circle cy="14" r="19" fill={skin} />
    <path d="M-20 12 Q-18 -10 0 -10 Q19 -10 20 12 Q10 0 -20 12Z" fill={hair} />
    {smile && <path d="M-8 20 Q0 29 8 20" fill="none" stroke="#6b2b2b" strokeWidth="2.4" strokeLinecap="round" />}
  </g>
);

const Check = ({ cx, cy, r, color, cue }: { cx: number; cy: number; r: number; color: string; cue: [number, number] }) => (
  <g {...at(cue, { 'data-fx': 'pop' })}>
    <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity="0.18" />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset="1" strokeLinecap="round" {...at(cue, { 'data-draw': 0.7, 'data-fx': 'none' })} />
    <path d={`M${cx - r * 0.42} ${cy + r * 0.02} L${cx - r * 0.1} ${cy + r * 0.34} L${cx + r * 0.46} ${cy - r * 0.32}`} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" {...at([cue[0] + 0.4, cue[1]], { 'data-draw': 0.5 })} />
  </g>
);

const Pill = ({ x, y, w, label, fill, color = '#06142b', cue, size = 8.5 }: { x: number; y: number; w: number; label: string; fill: string; color?: string; cue: [number, number]; size?: number }) => (
  <g {...at(cue, { 'data-fx': 'up' })}>
    <rect x={x} y={y} width={w} height="19" rx="9.5" fill={fill} />
    <text x={x + w / 2} y={y + 12.6} textAnchor="middle" fontSize={size} fontWeight="700" fill={color}>{label}</text>
  </g>
);

const Header = ({ x, y, w, label, color }: { x: number; y: number; w: number; label: string; color: string }) => (
  <g><rect x={x} y={y} width={w} height="26" fill={color} /><text x={x + w / 2} y={y + 17} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={W}>{label}</text></g>
);

/* ------------------------------------------------------------------ Yaa Connect */
const YaaConnect: Scene = ({ cfg, uid, plain }) => {
  const { cues: c, copy: t, palette: p } = cfg;
  return (
    <Backdrop cfg={cfg} uid={uid} plain={plain}>
      {/* the office, and the employee walking in */}
      <g {...at(c.office)} opacity="0.9">
        {[40, 118, 196].map((x) => <rect key={x} x={x} y="46" width="64" height="120" rx="4" fill={p.accent} fillOpacity="0.14" stroke={p.accent} strokeOpacity="0.35" />)}
        <rect x="0" y="236" width="300" height="84" fill="#020617" fillOpacity="0.5" />
        <g data-from="translateX(-70px)" data-to="translateX(0px)" {...at(c.office, { 'data-fx': 'none' })}>
          <Person x={150} y={134} s={1.25} shirt="#2563eb" />
        </g>
      </g>
      <g {...at([0.9, 8], { 'data-fx': 'up' })}><Phone uid={uid} bg="#07142e">
        <rect x="95" y="43" width="110" height="236" fill="#07142e" />
        <text x="150" y="68" textAnchor="middle" fontSize="9" fontWeight="800" fill={W}>{t.app}</text>
        <text x="150" y="80" textAnchor="middle" fontSize="7" fill={W} fillOpacity="0.65">{t.time}</text>
        {/* the face, until the tick replaces it */}
        <g {...at([1, 6])}>
          <ellipse cx="150" cy="145" rx="30" ry="38" fill="#d9a07a" />
          <path d="M119 140 Q118 106 150 106 Q182 106 181 140 Q168 122 119 140Z" fill="#1b1613" />
          <circle cx="139" cy="141" r="2.6" fill="#1b1613" /><circle cx="161" cy="141" r="2.6" fill="#1b1613" />
          <path d="M141 164 Q150 170 159 164" fill="none" stroke="#7a3b2e" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* detection boundary, mesh, scan line and biometric points */}
        <g {...at(c.scan)} fill="none" stroke={p.accent} strokeWidth="2.2" strokeLinecap="round">
          <path d="M114 98 V112 M114 98 H128 M186 98 V112 M186 98 H172 M114 194 V180 M114 194 H128 M186 194 V180 M186 194 H172" />
        </g>
        <g {...at(c.mesh, { 'data-fx': 'none' })} fill="none" stroke={p.accent} strokeOpacity="0.9" strokeWidth="0.9" pathLength="1">
          <path d="M122 132 H178 M124 148 H176 M130 164 H170 M150 108 V184 M136 112 L150 184 L164 112 M126 140 L150 120 L174 140 M130 160 L150 184 L170 160" pathLength="1" strokeDasharray="1" strokeDashoffset="1" {...at(c.mesh, { 'data-draw': 1 })} />
          {[[139, 141], [161, 141], [150, 153], [141, 165], [159, 165], [150, 184], [128, 130], [172, 130], [150, 108]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" fill={p.accent} stroke="none" />)}
        </g>
        <g {...at(c.scan, { 'data-fx': 'none' })}>
          <rect x="112" y="94" width="76" height="3" rx="1.5" fill={p.accent} {...at(c.scan, { 'data-fx': 'none', 'data-from': 'translateY(0px)', 'data-to': 'translateY(98px)', 'data-loop': 3 })} />
        </g>
        <Check cx={150} cy={142} r={30} color="#22c55e" cue={c.tick} />
        <Pill x={97} y={204} w={106} label={t.detected} fill={p.accent} cue={c.detected} />
        <Pill x={97} y={228} w={106} label={t.liveness} fill={p.accent2} color={W} cue={c.liveness} />
        <Pill x={97} y={252} w={106} label={t.marked} fill="#22c55e" size={6.2} cue={c.marked} />
      </Phone></g>
    </Backdrop>
  );
};

/* ------------------------------------------------------------------ DocMotez */
const DocMotez: Scene = ({ cfg, uid, plain }) => {
  const { cues: c, copy: t, palette: p } = cfg;
  const docs = [['Dr. Meera Rao', '#f9a8d4'], ['Dr. Karan Shah', '#93c5fd'], ['Dr. Anita Paul', '#fcd34d']];
  return (
    <Backdrop cfg={cfg} uid={uid} plain={plain}>
      <g {...at([0, 7.6], { 'data-fx': 'none' })} opacity="1">
        <Phone uid={uid} bg="#f4f9ff" y={40} h={242}>
          <Header x={95} y={43} w={110} label={t.app} color="#0b63c5" />
          {/* search */}
          <g {...at(c.search)}>
            <rect x="102" y="80" width="96" height="22" rx="11" fill={W} stroke="#bcd7f5" />
            <text x="114" y="94" fontSize="8" fill="#5b7390">{t.search}</text>
            <Pill x={102} y={112} w={58} label={t.special} fill="#0b63c5" color={W} cue={c.search} />
            <Pill x={166} y={112} w={32} label="ENT" fill="#dbeafe" color="#0b63c5" cue={c.search} />
          </g>
          {/* doctors */}
          <g {...at(c.doctors)}>
            {docs.map(([n, col], i) => (
              <g key={n} transform={`translate(0 ${i * 46})`}>
                <rect x="100" y="76" width="100" height="40" rx="9" fill={W} stroke="#d5e6f8" />
                <circle cx="118" cy="96" r="10" fill={col} />
                <rect x="134" y="86" width="52" height="5" rx="2.5" fill="#1e3a5f" />
                <rect x="134" y="97" width="34" height="4" rx="2" fill="#9db4cc" />
                <circle cx="190" cy="106" r="3" fill="#22c55e" />
              </g>
            ))}
          </g>
          {/* calendar and slots */}
          <g {...at(c.calendar)}>
            <text x="150" y="82" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e3a5f">{t.doctor}</text>
            {Array.from({ length: 21 }, (_, i) => <circle key={i} cx={108 + (i % 7) * 14} cy={98 + Math.floor(i / 7) * 16} r="4.5" fill={i === 11 ? 'none' : '#dbeafe'} />)}
            <circle cx={108 + 4 * 14} cy={98 + 16} r="6.5" fill={p.accent2} {...at(c.calendar, { 'data-fx': 'pop' })} />
          </g>
          <g {...at(c.slots)}>
            {['9:30', '10:30', '11:30'].map((s, i) => <g key={s}><rect x={104 + i * 32} y="160" width="29" height="18" rx="9" fill={i === 1 ? '#0b63c5' : '#e8f1fb'} /><text x={118.5 + i * 32} y="172" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={i === 1 ? W : '#33557a'}>{s}</text></g>)}
          </g>
          {/* confirmation */}
          <g {...at(c.booked)}>
            <rect x="95" y="43" width="110" height="236" fill="#f4f9ff" />
            <Check cx={150} cy={140} r={28} color="#16a34a" cue={c.booked} />
            <text x="150" y="196" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e3a5f">{t.booked}</text>
            <text x="150" y="210" textAnchor="middle" fontSize="7.5" fill="#5b7390">{t.slot}</text>
          </g>
        </Phone>
      </g>
      {/* consultation */}
      <g {...at(c.consult, { 'data-fx': 'none' })}>
        <rect width="300" height="320" fill="#eaf4ff" fillOpacity={plain ? 0 : 1} />
        <rect x="0" y="232" width="300" height="88" fill="#cfe3fa" />
        <rect x="116" y="196" width="68" height="8" rx="4" fill="#0b63c5" />
        <Person x={92} y={110} s={1.4} shirt="#ffffff" hair="#2a1d17" />
        <rect x="64" y="184" width="56" height="52" rx="8" fill="#ffffff" fillOpacity="0.0" />
        <Person x={210} y={118} s={1.35} shirt="#34d399" skin="#c68b63" hair="#111" smile />
        <path d="M137 40 h26 v26 h-26z" fill="none" />
        <path d="M150 38 v24 M138 50 h24" stroke={p.accent2} strokeWidth="7" strokeLinecap="round" />
        <text x="150" y="272" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0b3b73">{t.next}</text>
      </g>
    </Backdrop>
  );
};

/* ------------------------------------------------------------------ Doc DentQ */
const Tooth = () => (
  <g>
    <path d="M-22 -20 C-22 -36 -8 -38 0 -31 C8 -38 22 -36 22 -20 C22 -4 16 6 14 24 C12 35 4 35 3 22 C2 12 -2 12 -3 22 C-4 35 -12 35 -14 24 C-16 6 -22 -4 -22 -20Z" fill="#ffffff" stroke="#5eead4" strokeWidth="2.5" />
    <path d="M-12 -24 Q-8 -30 -2 -28" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
  </g>
);
const DocDentQ: Scene = ({ cfg, uid, plain }) => {
  const { cues: c, copy: t, palette: p } = cfg;
  const services = [t.s1, t.s2, t.s3, t.s4];
  return (
    <Backdrop cfg={cfg} uid={uid} plain={plain}>
      {/* discomfort */}
      <g {...at(c.pain, { 'data-fx': 'none' })}>
        <Person x={92} y={120} s={1.35} shirt="#f59e0b" />
        <circle cx="76" cy="152" r="9" fill="#d9a07a" />
        <path d="M122 140 l8 -6 l-4 10 l8 -4 M134 162 l9 2 l-6 6" fill="none" stroke="#f87171" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <Pill x={150} y={92} w={86} label={t.pain} fill="#fecaca" color="#7f1d1d" cue={c.pain} />
      </g>
      <g {...at([1.5, 7.4], { 'data-fx': 'up' })}><Phone uid={uid} x={86} w={128} bg="#f0fdfa">
        <Header x={91} y={43} w={118} label={t.app} color="#0f766e" />
        <g {...at(c.services)}>
          {services.map((s, i) => (
            <g key={s} transform={`translate(0 ${i * 34})`}>
              <rect x="98" y="78" width="104" height="28" rx="9" fill={i === 0 ? '#ccfbf1' : W} stroke={i === 0 ? '#14b8a6' : '#d1ece8'} {...(i === 0 ? at([2.2, 3.4], { 'data-fx': 'none', 'data-from': 'scale(1)', 'data-to': 'scale(1.04)', 'data-loop': 2 }) : {})} />
              <circle cx="114" cy="92" r="6" fill={i === 0 ? '#14b8a6' : '#99f6e4'} />
              <text x="127" y="95" fontSize="8.5" fontWeight="700" fill="#134e4a">{s}</text>
            </g>
          ))}
        </g>
        <g {...at(c.dentist)}>
          <rect x="98" y="80" width="104" height="52" rx="10" fill={W} stroke="#99f6e4" />
          <circle cx="120" cy="106" r="14" fill="#bae6fd" />
          <rect x="140" y="97" width="52" height="6" rx="3" fill="#134e4a" />
          <text x="140" y="116" fontSize="7" fill="#4b7a76">{t.dentist}</text>
        </g>
        <g {...at(c.slots)}>
          <text x="150" y="82" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#134e4a">{t.slot}</text>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => <g key={d}><rect x={98 + i * 21} y="96" width="19" height="26" rx="6" fill={i === 4 ? '#14b8a6' : '#e6f7f5'} /><text x={107.5 + i * 21} y="113" textAnchor="middle" fontSize="6.4" fontWeight="700" fill={i === 4 ? W : '#2f6b66'}>{d}</text></g>)}
          {['4:00', '5:00', '6:00'].map((s, i) => <g key={s}><rect x={100 + i * 34} y="136" width="31" height="18" rx="9" fill={i === 1 ? '#0e7490' : '#e0f2fe'} /><text x={115.5 + i * 34} y="148" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={i === 1 ? W : '#0c4a6e'}>{s}</text></g>)}
        </g>
        <g {...at(c.confirmed)}>
          <rect x="91" y="43" width="118" height="236" fill="#f0fdfa" />
          <Check cx={150} cy={134} r={28} color="#14b8a6" cue={c.confirmed} />
          <text x="150" y="190" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#134e4a">{t.confirmed}</text>
        </g>
      </Phone></g>
      {/* the animated tooth, turning as the booking is made */}
      <g transform="translate(254 92) scale(0.85)" {...at(c.tooth, { 'data-fx': 'pop' })}>
        <g {...at(c.tooth, { 'data-fx': 'none', 'data-from': 'scaleX(1)', 'data-to': 'scaleX(0.35)', 'data-loop': 6 })}><Tooth /></g>
      </g>
      {/* a smiling patient at the clinic */}
      <g {...at(c.smile, { 'data-fx': 'none' })}>
        <rect width="300" height="320" fill="#effcfa" fillOpacity={plain ? 0 : 1} />
        <rect x="0" y="236" width="300" height="84" fill="#c9f1ec" />
        <rect x="30" y="60" width="70" height="90" rx="6" fill="#ffffff" stroke="#99f6e4" />
        <path d="M65 78 v54 M44 105 h42" stroke={p.accent2} strokeWidth="6" strokeLinecap="round" />
        <Person x={170} y={104} s={1.6} shirt="#14b8a6" smile />
        <text x="150" y="274" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#134e4a">{t.confirmed}</text>
      </g>
    </Backdrop>
  );
};

/* ------------------------------------------------------------------ TurfyLock */
const TurfyLock: Scene = ({ cfg, uid, plain }) => {
  const { cues: c, copy: t, palette: p } = cfg;
  return (
    <Backdrop cfg={cfg} uid={uid} plain={plain}>
      {/* stadium lights, then the pitch */}
      <g data-t="0-8" data-in="1" data-fx="none">
        {[40, 110, 190, 260].map((x) => <g key={x}><polygon points={`${x},18 ${x - 34},230 ${x + 34},230`} fill={p.accent} fillOpacity="0.09" /><circle cx={x} cy="16" r="6" fill="#ecfccb" /></g>)}
      </g>
      <path d="M20 296 L70 206 H230 L280 296Z" fill="#14803c" /><path d="M70 206 H230 M150 206 V296 M45 251 H255" stroke={W} strokeOpacity="0.45" strokeWidth="1.4" />
      <rect x="146" y="214" width="8" height="34" fill="#0a3a1a" />
      <g {...at([0.8, 6.5], { 'data-fx': 'up' })}><Phone uid={uid} x={88} y={36} w={124} h={226} bg="#071a0e">
        <Header x={93} y={41} w={114} label={t.app} color="#15803d" />
        <g {...at(c.nearby)}>
          <text x="102" y="86" fontSize="8" fontWeight="800" fill={p.accent}>{t.nearby}</text>
          {[t.v1, t.v2].map((v, i) => <g key={v} transform={`translate(0 ${i * 40})`}><rect x="100" y="94" width="104" height="34" rx="9" fill="#0d2d17" stroke="#1f6b39" /><circle cx="116" cy="111" r="7" fill={p.accent2} /><text x="128" y="109" fontSize="7.5" fontWeight="700" fill={W}>{v}</text><text x="128" y="120" fontSize="6.4" fill="#86c99a">{i ? '2.1' : '0.8'} km</text></g>)}
        </g>
        <g {...at(c.live)}>
          <rect x="100" y="178" width="104" height="22" rx="11" fill="#0d2d17" stroke={p.accent} />
          <circle cx="114" cy="189" r="4" fill={p.accent} {...at(c.live, { 'data-fx': 'none', 'data-from': 'scale(1)', 'data-to': 'scale(1.7)', 'data-loop': 5 })} />
          <text x="124" y="192" fontSize="8" fontWeight="800" fill={p.accent}>{t.live}</text>
        </g>
        <g {...at(c.slot)}>
          <rect x="100" y="206" width="104" height="22" rx="11" fill={p.accent} />
          <text x="152" y="220" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#10260f">{t.slot}</text>
        </g>
        <g {...at(c.booked)}>
          <rect x="93" y="41" width="114" height="216" fill="#071a0e" />
          <Check cx={150} cy={128} r={28} color={p.accent} cue={c.booked} />
          <text x="150" y="182" textAnchor="middle" fontSize="10" fontWeight="800" fill={W}>{t.booked}</text>
        </g>
      </Phone></g>
      {/* a floating booking card */}
      <g {...at([3.8, 8], { 'data-fx': 'pop', 'data-from': 'translateY(0px)', 'data-to': 'translateY(-8px)', 'data-loop': 6 })}>
        <rect x="204" y="64" width="72" height="34" rx="9" fill="#0d2d17" stroke={p.accent} />
        <text x="240" y="78" textAnchor="middle" fontSize="6.8" fontWeight="800" fill={p.accent}>{t.booked}</text>
        <text x="240" y="90" textAnchor="middle" fontSize="6.2" fill={W}>{t.slot}</text>
      </g>
      {/* friends playing */}
      <g {...at(c.play, { 'data-fx': 'none' })}>
        <rect x="70" y="40" width="160" height="150" fill={plain ? 'none' : '#052e16'} fillOpacity="0.55" />
        <Person x={96} y={170} s={0.9} shirt="#3b82f6" />
        <Person x={154} y={156} s={0.9} shirt="#f97316" skin="#c68b63" />
        <Person x={210} y={170} s={0.9} shirt="#e11d48" skin="#e8b890" />
        <circle cx="110" cy="236" r="6" fill="#ef4444" {...at(c.play, { 'data-fx': 'none', 'data-from': 'translate(0px,0px)', 'data-to': 'translate(96px,-70px)', 'data-loop': 3 })} />
      </g>
    </Backdrop>
  );
};

/* ------------------------------------------------------------------ AARUDAM AI */
const Avatar = ({ x, y, hair, skin, bindi, label, on, cue }: { x: number; y: number; hair: string; skin: string; bindi?: boolean; label: string; on?: boolean; cue: [number, number] }) => (
  <g>
    {on && <circle cx={x} cy={y} r="19" fill="none" stroke="#fbbf24" strokeWidth="2.4" {...at([cue[0] + 1.4, 8], { 'data-fx': 'pop' })} />}
    <circle cx={x} cy={y} r="15" fill={skin} /><path d={`M${x - 15} ${y - 2} Q${x - 14} ${y - 17} ${x} ${y - 17} Q${x + 14} ${y - 17} ${x + 15} ${y - 2} Q${x} ${y - 10} ${x - 15} ${y - 2}Z`} fill={hair} />
    {bindi && <circle cx={x} cy={y - 5} r="1.8" fill="#dc2626" />}
    <text x={x} y={y + 29} textAnchor="middle" fontSize="7" fontWeight="700" fill={W}>{label}</text>
  </g>
);
const Aarudam: Scene = ({ cfg, uid, plain }) => {
  const { cues: c, copy: t, palette: p } = cfg;
  const stars = Array.from({ length: 26 }, (_, i) => [(i * 83) % 290 + 5, (i * 47) % 300 + 8, 0.8 + (i % 3) * 0.5, (i % 9) * 0.2] as const);
  return (
    <Backdrop cfg={cfg} uid={uid} plain={plain}>
      {stars.map(([x, y, r, d], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fde68a" {...at([d, 8], { 'data-in': 1, 'data-fx': 'none' })} />)}
      {/* the zodiac wheel and the planets' orbits, turning behind the phone */}
      <g data-spin="48"><g fill="none" stroke={p.accent} strokeOpacity="0.55">
        <circle cx="150" cy="160" r="128" /><circle cx="150" cy="160" r="104" strokeOpacity="0.35" />
        {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return <g key={i}><line x1={150 + 104 * Math.cos(a)} y1={160 + 104 * Math.sin(a)} x2={150 + 128 * Math.cos(a)} y2={160 + 128 * Math.sin(a)} /><circle cx={150 + 116 * Math.cos(a + 0.26)} cy={160 + 116 * Math.sin(a + 0.26)} r="2.4" fill={p.accent} stroke="none" /></g>; })}
      </g></g>
      <ellipse cx="150" cy="160" rx="96" ry="38" fill="none" stroke={p.accent2} strokeOpacity="0.4" transform="rotate(-24 150 160)" />
      <g data-spin="14"><g><circle cx="150" cy="160" r="70" fill="none" stroke={p.accent2} strokeOpacity="0.3" /><circle cx="220" cy="160" r="5" fill={p.accent} /></g></g>
      <g data-spin="22"><circle cx="150" cy="160" r="1" fill="none" /><g><circle cx="150" cy="160" r="90" fill="none" strokeOpacity="0" /><circle cx="60" cy="160" r="4" fill={p.accent2} /></g></g>
      <Phone uid={uid} bg="#150a3a">
        <Header x={95} y={43} w={110} label={t.app} color="#4c1d95" />
        <g {...at(c.family)}>
          <Avatar x={125} y={102} hair="#111" skin="#c68b63" label={t.f1} on cue={c.family} />
          <Avatar x={175} y={102} hair="#1b1010" skin="#d9a07a" bindi label={t.f2} cue={c.family} />
          <Avatar x={125} y={162} hair="#111" skin="#d9a07a" label={t.f3} cue={c.family} />
          <Avatar x={175} y={162} hair="#1b1010" skin="#e0b08a" bindi label={t.f4} cue={c.family} />
        </g>
        <g {...at(c.chart)}>
          <rect x="95" y="68" width="110" height="214" fill="#150a3a" opacity="0.0" />
          <g fill="none" stroke={p.accent} strokeWidth="1.1" pathLength="1" strokeDasharray="1" strokeDashoffset="1" {...at(c.chart, { 'data-draw': 1.2, 'data-fx': 'none' })}>
            <path pathLength="1" d="M108 130 h84 v96 h-84z M108 162 h84 M108 194 h84 M136 130 v96 M164 130 v96" />
          </g>
          {[[121, 210], [150, 178], [178, 210], [121, 146], [178, 146]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill={i % 2 ? p.accent2 : p.accent} />)}
        </g>
        <g {...at(c.details)}>
          <Pill x={102} y={236} w={96} label={t.raasi} fill={p.accent} color="#2a0a5e" cue={c.details} size={7.6} />
        </g>
        <g {...at([3.6, 8])}><Pill x={102} y={258} w={96} label={t.nakshatra} fill={p.accent2} color="#1b0a4a" cue={[3.6, 8]} size={7.6} /></g>
        <g {...at(c.insight, { 'data-fx': 'up' })}>
          <rect x="99" y="66" width="102" height="68" rx="10" fill="#2e1065" stroke={p.accent} strokeOpacity="0.7" />
          <text x="108" y="80" fontSize="7.2" fontWeight="800" fill={p.accent}>{t.ai}</text>
          {[0, 1, 2].map((i) => <rect key={i} x="108" y={88 + i * 10} width={84 - i * 14} height="4.5" rx="2.2" fill="#ddd6fe" fillOpacity="0.85" {...at([5.3 + i * 0.5, 8], { 'data-fx': 'none', 'data-from': 'scaleX(0.05)', 'data-to': 'scaleX(1)' })} style={{ transformOrigin: 'left center', transformBox: 'fill-box' }} />)}
        </g>
      </Phone>
    </Backdrop>
  );
};

export const scenes: Record<DemoConfig['slug'], Scene> = {
  yaaconnect: YaaConnect, docmotez: DocMotez, docdentq: DocDentQ, turfylock: TurfyLock, 'aarudam-ai': Aarudam,
};
