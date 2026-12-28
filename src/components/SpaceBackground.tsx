import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function createStarTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.15, 'rgba(255, 255, 255, 0.7)');
    grad.addColorStop(0.35, 'rgba(200, 215, 255, 0.2)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, Math.PI * 2);
    ctx.fill();
  }
  return new THREE.CanvasTexture(canvas);
}

function Starfield({ count = 4000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const texture = useMemo(() => createStarTexture(), []);

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const color = new THREE.Color();
    const palette = ['#ffffff', '#d6e4ff', '#fff8e0', '#e8eeff', '#ffe8c8'];

    for (let i = 0; i < count; i++) {
      const r = 120 + Math.random() * 280;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      color.set(palette[Math.floor(Math.random() * palette.length)]);
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
      sz[i] = Math.random() * 0.8 + 0.2;
    }
    return [pos, col, sz];
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.position.y = window.scrollY * 0.15;
      if (!prefersReducedMotion) {
        const t = state.clock.getElapsedTime();
        ref.current.rotation.y += delta * 0.08;
        ref.current.rotation.x += delta * 0.05;
        ref.current.position.z = Math.sin(t * 0.2) * 2;
      }
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1.8}
        sizeAttenuation
        map={texture}
        alphaTest={0.01}
        transparent
        vertexColors
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function DistantStars({ count = 3000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 400 + Math.random() * 600;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame(() => {
    if (ref.current) {
      ref.current.position.y = window.scrollY * 0.05;
      if (!prefersReducedMotion) {
        ref.current.rotation.y += 1e-4;
      }
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.5} color="#444466" transparent opacity={0.5} />
    </points>
  );
}

export function SpaceBackground() {
  return (
    <div className="fixed inset-0 z-[-1] bg-[#050508]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,12,0)_0%,rgba(0,0,0,0.7)_100%)] z-[2] pointer-events-none" />
      <div className="absolute top-[-10%] left-1/4 w-[700px] h-[700px] bg-sky-200/25 blur-[140px] rounded-full mix-blend-screen pointer-events-none z-0" />
      <div className="absolute top-[-5%] left-[28%] w-[300px] h-[300px] bg-white/30 blur-[100px] rounded-full mix-blend-screen pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vh] bg-[#d4a853]/10 blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-[60vw] h-[60vh] bg-blue-800/15 blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vh] bg-indigo-800/15 blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute inset-0 z-5 opacity-90">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 1], fov: 75 }}
          gl={{
            antialias: false,
            alpha: true,
            stencil: false,
            depth: false,
            powerPreference: 'high-performance',
          }}
        >
          <fog attach="fog" args={['#050508', 160, 500]} />
          <Starfield count={3000} />
          <DistantStars count={2000} />
        </Canvas>
      </div>
    </div>
  );
}
