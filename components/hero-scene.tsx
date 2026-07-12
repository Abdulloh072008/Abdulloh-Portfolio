"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * "Interface Fragments" — the signature 3D layer (TZ §3.3), a faithful R3F
 * port of preview_v6.html's background scene (L617–675). A fixed WebGL layer
 * behind the whole page: 12 translucent, edge-lit panels cycling the 5 accent
 * colours. Scroll drives a three-act sequence:
 *   0%       scattered in 3D, drifting on sine waves, tilting toward the cursor
 *   0 → 32%  assemble into an ordered 4×3 grid (rotations straighten, positions snap)
 *   42 → 100% the grid recedes into depth and fades out
 *
 * Lazy-loaded via next/dynamic (ssr:false) from scene-mount.tsx so it never
 * blocks first paint. Frozen completely under prefers-reduced-motion.
 */

// The 5 accents, cycled per panel — matches preview COLS (L626) / §3.1 tokens.
const COLS = [0x7c9cff, 0x4fe3c1, 0xf2a65a, 0xb98cff, 0xff8fa3];

// cubic-bezier-ish ease used for the scatter→grid assembly (preview L641).
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Panel = {
  w: number; h: number;
  sx: number; sy: number; sz: number; // scattered start
  gx: number; gy: number; gz: number; // grid target
  sp: number; off: number;            // sine drift speed / phase
  srx: number; sry: number; srz: number; // scattered start rotation
  col: number;
};

// Build the 12 panels exactly as preview L628–640. Random values are drawn once
// on the client (this file only ever mounts client-side via ssr:false), so there
// is no hydration mismatch.
function makePanels(): Panel[] {
  const arr: Panel[] = [];
  for (let i = 0; i < 12; i++) {
    const w = 1.2 + Math.random() * 1.2;
    const h = 0.75 + Math.random() * 0.65;
    const sx = (Math.random() - 0.5) * 7;
    const sy = (Math.random() - 0.5) * 4.6;
    const sz = (Math.random() - 0.5) * 3.5;
    const col = i % 4;
    const row = Math.floor(i / 4);
    arr.push({
      w, h, sx, sy, sz,
      gx: (col - 1.5) * 2.5,
      gy: (1 - row) * 1.9,
      gz: -1.5,
      sp: 0.3 + Math.random() * 0.5,
      off: Math.random() * 6.28,
      srx: (Math.random() - 0.5) * 0.8,
      sry: (Math.random() - 0.5) * 0.8,
      srz: (Math.random() - 0.5) * 0.5,
      col: COLS[i % 5],
    });
  }
  return arr;
}

function Fragments({ reduced }: { reduced: boolean }) {
  const panels = useMemo(makePanels, []);
  const group = useRef<THREE.Group>(null!);
  const meshes = useRef<THREE.Mesh[]>([]);
  const faceMats = useRef<THREE.MeshStandardMaterial[]>([]);
  const edgeMats = useRef<THREE.LineBasicMaterial[]>([]);
  const { camera } = useThree();

  // Smoothed scroll progress (sS chases tS), plus cursor parallax targets.
  const tS = useRef(0);
  const sS = useRef(0);
  const mx = useRef(0);
  const my = useRef(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      tS.current = max > 0 ? window.scrollY / max : 0;
    };
    const onMove = (e: MouseEvent) => {
      mx.current = (e.clientX / window.innerWidth - 0.5) * 2;
      my.current = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduced]);

  useFrame(({ clock }) => {
    if (reduced) return; // frozen: panels stay at their scattered start state
    const t = clock.getElapsedTime();
    sS.current += (tS.current - sS.current) * 0.055;
    const s = sS.current;
    const asm = ease(Math.min(s / 0.32, 1)); // assembly 0→1 over 0–32%
    const out = Math.max(0, (s - 0.42) / 0.58); // recede after 42%

    for (let i = 0; i < panels.length; i++) {
      const u = panels[i];
      const m = meshes.current[i];
      if (!m) continue;
      const fy = Math.sin(t * u.sp + u.off) * 0.14 * (1 - asm);
      m.position.set(
        u.sx + (u.gx - u.sx) * asm,
        u.sy + (u.gy - u.sy) * asm + fy,
        u.sz + (u.gz - u.sz) * asm - out * 15,
      );
      m.rotation.set(
        u.srx * (1 - asm),
        u.sry * (1 - asm),
        u.srz * (1 - asm) + t * 0.0004,
      );
      const fade = Math.max(0, 1 - out * 1.2);
      const fm = faceMats.current[i];
      const em = edgeMats.current[i];
      if (fm) fm.opacity = 0.3 * fade * (1 - asm * 0.25);
      if (em) em.opacity = (0.7 + asm * 0.3) * fade;
    }

    const g = group.current;
    g.rotation.y += (mx.current * 0.3 * (1 - asm * 0.7) - g.rotation.y) * 0.04;
    g.rotation.x += (-my.current * 0.18 * (1 - asm * 0.7) - g.rotation.x) * 0.04;
    camera.position.z = 8 + s * 2;
  });

  return (
    <group ref={group}>
      {panels.map((u, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshes.current[i] = el;
          }}
          position={[u.sx, u.sy, u.sz]}
          rotation={[u.srx, u.sry, u.srz]}
        >
          <planeGeometry args={[u.w, u.h]} />
          <meshStandardMaterial
            ref={(el) => {
              if (el) faceMats.current[i] = el;
            }}
            color={0x1b1e26}
            transparent
            opacity={0.3}
            roughness={0.2}
            metalness={0.18}
            side={THREE.DoubleSide}
          />
          <Edges>
            <lineBasicMaterial
              ref={(el) => {
                if (el) edgeMats.current[i] = el;
              }}
              color={u.col}
              transparent
              opacity={0.7}
            />
          </Edges>
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  const reduced = useReducedMotion();
  return (
    <Canvas
      // Fixed layer behind .content (z-index:3); mirrors preview #bg (L28).
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
      dpr={[1, 2]}
      camera={{ fov: 48, near: 0.1, far: 120, position: [0, 0, 8] }}
      gl={{ alpha: true, antialias: true }}
      // Frozen under reduced motion: render one static frame, then stop.
      frameloop={reduced ? "demand" : "always"}
    >
      <ambientLight intensity={0.4} />
      {/* decay:0 approximates the preview's r128 (non-physical) light falloff. */}
      <pointLight color={0x7c9cff} intensity={2.8} distance={30} decay={0} position={[4, 3, 6]} />
      <pointLight color={0x4fe3c1} intensity={1.7} distance={30} decay={0} position={[-5, -2, 3]} />
      <Fragments reduced={reduced} />
    </Canvas>
  );
}
