'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import type { Group } from 'three';

// Evenly spread points on a sphere (Fibonacci), linked to nearby neighbours.
function Neural({ focus, still }: { focus: number; still: boolean }) {
  const group = useRef<Group>(null);
  const { positions, nodes, links } = useMemo(() => {
    const point = (i: number, n: number, r: number): [number, number, number] => {
      const y = 1 - (i / (n - 1)) * 2;
      const ring = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(a) * ring * r, y * r, Math.sin(a) * ring * r];
    };
    const cloud = new Float32Array(1400 * 3);
    for (let i = 0; i < 1400; i++) cloud.set(point(i, 1400, 1.9), i * 3);
    const hubs = Array.from({ length: 48 }, (_, i) => point(i, 48, 2.35));
    const pairs: [number, number, number][] = [];
    for (let i = 0; i < hubs.length; i++)
      for (let j = i + 1; j < hubs.length; j++)
        if (Math.hypot(...hubs[i].map((v, k) => v - hubs[j][k])) < 1.45) pairs.push(hubs[i], hubs[j]);
    return { positions: cloud, nodes: hubs, links: pairs };
  }, []);

  useFrame(({ pointer }, dt) => {
    const g = group.current;
    if (!g || still) return;
    g.rotation.y += dt * 0.12;
    g.rotation.x += (pointer.y * -0.3 - g.rotation.x) * 0.04;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial size={0.025} color="#ff9dbb" transparent opacity={0.85} />
      </points>
      <Line points={links} segments color="#8a2f9e" transparent opacity={0.45} lineWidth={1} />
      {nodes.map((p, i) => {
        const on = i % 8 === focus;
        return (
          <mesh key={i} position={p} scale={on ? 2 : 1}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color={on ? '#ff8e01' : '#f6447e'} />
          </mesh>
        );
      })}
      <Float speed={still ? 0 : 2} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshBasicMaterial color="#f6447e" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

export default function AiScene({ focus }: { focus: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} aria-hidden className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 48 }} dpr={[1, 1.5]} frameloop={visible && !still ? 'always' : 'demand'} style={{ touchAction: 'pan-y' }}>
        <Neural focus={focus} still={still} />
      </Canvas>
    </div>
  );
}
