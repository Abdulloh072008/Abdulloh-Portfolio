"use client";

import { useEffect, useState } from "react";

/**
 * Tracks `prefers-reduced-motion: reduce` (TZ §3.5, guardrail).
 *
 * Starts `false` on the server and first client render so hydration never
 * mismatches; the effect syncs to the real preference and listens for changes.
 * The 3D components use this to freeze entirely when motion is not wanted
 * (the same policy `smooth-scroll.tsx` applies to Lenis).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return reduced;
}
