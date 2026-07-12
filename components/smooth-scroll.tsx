"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

/**
 * Lenis smooth-scroll provider (TZ §2, §3.4 — "weighted and eased, not
 * native jump-scroll"). Wraps the whole page; child components read the
 * instance with `useLenis()` (e.g. the nav's anchor scroll).
 *
 * prefers-reduced-motion (TZ §3.5, guardrail): Lenis is not mounted at all
 * — children render against plain native scroll, so the site is fully usable
 * with zero motion. `useLenis()` then returns null and callers fall back to
 * native scrolling.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  // Start false on both server and first client render (no hydration
  // mismatch); the effect flips it if the user prefers reduced motion.
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
