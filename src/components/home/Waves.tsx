'use client';
import dynamic from 'next/dynamic';

// React Bits GradientWaves (WebGL2). The CSS gradient underneath is the fallback.
const GradientWaves = dynamic(() => import('../GradientWaves'), { ssr: false });

export default function Waves() {
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-[57.5rem] bg-[radial-gradient(90%_60%_at_50%_70%,rgb(140_30_160/0.35),transparent_70%)]">
      <GradientWaves horizonColor="#6a1478" waveColor="#d6245f" crestColor="#ff8e01" speed={0.3} amplitude={2.4} brightness={0.95} quality="low" dpr={1.25} mouseInteraction />
    </div>
  );
}
