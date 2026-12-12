// Icons and article covers.
import { AppWindow, BrainCircuit, Cloud, Code2, LifeBuoy, PenTool, Smartphone, UsersRound, Workflow } from 'lucide-react';
import type { IconName } from '@/data/services';

export const serviceIcons: Record<IconName, typeof Code2> = { ai: BrainCircuit, code: Code2, web: AppWindow, mobile: Smartphone, design: PenTool, automation: Workflow, cloud: Cloud, support: LifeBuoy, team: UsersRound };

const hues = [['#f6447e', '#ff8e01'], ['#8a2f9e', '#f6447e'], ['#ff8e01', '#f6447e'], ['#5b1280', '#ff8e01']];
export function Cover({ seed, label }: { seed: number; label: string }) {
  const [a, b] = hues[seed % hues.length];
  const id = `cover-${seed}`;
  return (
    <svg viewBox="0 0 400 220" width="100%" height="100%" role="img" aria-label={`${label} illustration`} preserveAspectRatio="xMidYMid slice" className="block">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="400" height="220" fill="#15033f" />
      <circle cx={90 + ((seed * 47) % 220)} cy={60 + ((seed * 31) % 100)} r="130" fill={`url(#${id})`} opacity=".85" />
      <g stroke="#fff" strokeOpacity=".45" fill="none">
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx="260" cy="115" rx={30 + i * 22} ry={14 + i * (8 + (seed % 4) * 3)} transform={`rotate(${seed * 23} 260 115)`} />)}
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={40 + (((seed + 2) * (i + 3) * 29) % 330)} cy={25 + (((seed + 5) * (i + 1) * 37) % 175)} r="4" fill="#fff" />)}
    </svg>
  );
}
