"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-reveal wrapper (preview_v6.html L79–80 `.rv` / `.rv.in`, threshold
 * .12 per the preview's IntersectionObserver). Fade + 30px rise on enter,
 * cubic-bezier(.16,1,.3,1) — the transition lives in globals.css `.rv`.
 *
 * prefers-reduced-motion (TZ §3.5): the CSS media query already resolves
 * `.rv` to its final state, so reveals appear instantly with zero motion.
 * We still add `.in` for correctness; the media query overrides the
 * transition regardless.
 */
export default function Reveal({
  children,
  className = "",
  as: Tag = "div",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    // If the user prefers reduced motion, reveal immediately — no observer.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);

  // Concrete function-component type so the polymorphic render neither collapses
  // to `never` nor indexes over every JSX intrinsic: @react-three/fiber (Phase 7)
  // augments JSX.IntrinsicElements with hundreds of three.js elements (some
  // declaring `children?: never`), which makes a bare React.ElementType both
  // collapse this element's props and blow up into a too-complex union.
  const Component = Tag as unknown as React.FC<{
    ref?: React.Ref<HTMLElement>;
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
  }>;
  return (
    <Component
      ref={ref}
      className={`rv${shown ? " in" : ""}${className ? ` ${className}` : ""}`}
      style={style}
    >
      {children}
    </Component>
  );
}
