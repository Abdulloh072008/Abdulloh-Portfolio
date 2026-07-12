"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Rotating wireframe cube beside the hero's SCROLL cue (TZ §3.4) — a faithful
 * R3F port of preview_v6.html's mini cube (L602–615): a 1.35 box shown as pure
 * indigo edge lines, no faces. Lazy-loaded (ssr:false) via mini-cube-mount.tsx.
 * Frozen under prefers-reduced-motion.
 */
function Cube({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.LineSegments>(null!);
  // Pure wireframe: edges of a 1.35 box, indigo (preview L609–610).
  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.35, 1.35, 1.35)),
    [],
  );

  useFrame(() => {
    if (reduced) return;
    ref.current.rotation.x += 0.008;
    ref.current.rotation.y += 0.011;
  });

  return (
    <lineSegments ref={ref} geometry={edges}>
      <lineBasicMaterial color={0x7c9cff} />
    </lineSegments>
  );
}

export default function MiniCube() {
  const reduced = useReducedMotion();
  return (
    <Canvas
      style={{ width: 34, height: 34 }}
      dpr={[1, 2]}
      camera={{ fov: 40, near: 0.1, far: 20, position: [0, 0, 3.4] }}
      gl={{ alpha: true, antialias: true }}
      frameloop={reduced ? "demand" : "always"}
    >
      <Cube reduced={reduced} />
    </Canvas>
  );
}
