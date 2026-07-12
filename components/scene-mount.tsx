"use client";

import dynamic from "next/dynamic";

/**
 * Client boundary that lazy-loads the "Interface Fragments" background scene
 * with ssr:false (TZ §3.3 — "must never block first paint"). Next 15 forbids
 * ssr:false inside Server Components, so this thin client wrapper does the
 * dynamic import and the server layout renders <SceneMount /> behind .content.
 */
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

export default function SceneMount() {
  return <HeroScene />;
}
