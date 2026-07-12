"use client";

import { useEffect, useRef } from "react";

/**
 * Soft indigo radial glow that eases toward the pointer, desktop only
 * (TZ §3.4, preview_v6.html #glow L25–27 + JS L594–597). Hidden under 900px
 * and fully skipped under reduced motion. Rendered outside `.content` so it
 * sits at the preview's z-index:2 — above the WebGL layer, below page content.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    let gx = 0,
      gy = 0,
      tx = 0,
      ty = 0,
      raf = 0;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      gx += (tx - gx) * 0.09;
      gy += (ty - gy) * 0.09;
      el.style.left = gx + "px";
      el.style.top = gy + "px";
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div id="glow" ref={ref} aria-hidden="true" />;
}
