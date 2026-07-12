"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// One accent per stat, in order (preview L255–257: indigo · mint · amber).
const COLORS = [
  "var(--color-indigo)",
  "var(--color-mint)",
  "var(--color-amber)",
];

type Stat = { value: string; label: string };

/**
 * The 3 About stats (TZ §4/§3.4, preview L254–258 + JS L580–584). Numeric
 * values count up from zero when the block enters view and gain a trailing
 * "+"; non-numeric values (e.g. "EN / RU") render as-is. Under reduced motion
 * counters show their final value immediately — no animation (§3.5).
 */
export default function Stats({ stats }: { stats: Stat[] }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || active) return;
    if (reduced) {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active, reduced]);

  return (
    <div className="stats" ref={ref}>
      {stats.map((s, i) => (
        <div
          className="st"
          key={i}
          style={{ borderColor: COLORS[i % COLORS.length] }}
        >
          <b className="disp">
            <StatValue value={s.value} active={active} reduced={reduced} />
          </b>
          <small className="mono">{s.label}</small>
        </div>
      ))}
    </div>
  );
}

function StatValue({
  value,
  active,
  reduced,
}: {
  value: string;
  active: boolean;
  reduced: boolean;
}) {
  const target = /^\d+$/.test(value) ? Number.parseInt(value, 10) : null;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (target === null || !active) return;
    if (reduced) {
      setN(target);
      return;
    }
    let v = 0;
    const id = setInterval(() => {
      v += 1;
      setN(v);
      if (v >= target) clearInterval(id);
    }, 800 / target);
    return () => clearInterval(id);
  }, [target, active, reduced]);

  // Non-numeric value (e.g. "EN / RU") — render verbatim, no counter.
  if (target === null) return <>{value}</>;
  return (
    <>
      {n}
      {n >= target ? "+" : ""}
    </>
  );
}
