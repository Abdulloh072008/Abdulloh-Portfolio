"use client";

import dynamic from "next/dynamic";

/**
 * Client boundary that lazy-loads the SCROLL-cue mini cube with ssr:false
 * (TZ §3.3/§3.4). Rendered inside the hero's cue in Phase 8; kept as its own
 * ssr:false wrapper so it never blocks first paint.
 */
const MiniCube = dynamic(() => import("./mini-cube"), { ssr: false });

export default function MiniCubeMount() {
  return <MiniCube />;
}
