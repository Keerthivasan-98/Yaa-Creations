'use client';
// One product's 8-second demonstration. Mount it to start the story from zero; unmount it to stop it.
// The parent supplies `paused` (hover, focus, off-screen, the pause button), and this pauses the whole timeline with it.
import { useEffect, useId, useRef } from 'react';
import { heroDemos, type DemoConfig } from '@/data/heroDemos';
import { scenes } from './scenes';
import { useTimeline } from './timeline';

export default function ProductDemo({ slug, paused, getTime }: { slug: DemoConfig['slug']; paused: boolean; getTime?: () => number }) {
  const cfg = heroDemos[slug];
  const Scene = scenes[slug];
  const svg = useRef<SVGSVGElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const uid = useId().replace(/[^a-z0-9]/gi, '');
  useTimeline(svg, paused, getTime);

  // Real footage, when the config has it, plays only while this card is the active one and nothing is holding it.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (paused) v.pause(); else v.play().catch(() => {});
  }, [paused]);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {cfg.video && (
        <video ref={video} className="absolute inset-0 size-full object-cover" muted loop playsInline preload="metadata" poster={cfg.video.poster}>
          <source src={cfg.video.webm} type="video/webm" />
          <source src={cfg.video.mp4} type="video/mp4" />
        </video>
      )}
      <svg ref={svg} viewBox="0 0 300 320" preserveAspectRatio="xMidYMid slice" className="demo-svg absolute inset-0 size-full">
        <Scene cfg={cfg} uid={uid} plain={!!cfg.video} />
      </svg>
    </div>
  );
}
