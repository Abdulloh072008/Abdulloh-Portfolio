"use client";

import { useLenis } from "lenis/react";

/**
 * In-page anchor that smooth-scrolls to a section without leaving the page
 * (TZ §4). Lenis-driven when mounted, native fallback otherwise (and native
 * `auto` under reduced motion). Mirrors the hero/nav anchor behaviour of
 * preview_v6.html (data-s links, JS L589–592). Used by the hero CTAs.
 */
export default function SmoothLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const lenis = useLenis();

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target as HTMLElement);
    } else {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
