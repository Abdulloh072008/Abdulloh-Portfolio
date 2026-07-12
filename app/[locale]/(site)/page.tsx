// Single-page portfolio (TZ §4): Hero · Skills marquee · About · Journey ·
// Projects · Contact. The nav + footer + 3D layer + Lenis live in layout.tsx;
// this file composes the sections in order. All copy comes from messages/*.json.

import { setRequestLocale } from "next-intl/server";

// Phase 10: the projects section reads the owner cookie (isOwner) and the live
// project list on every request, so owner CRUD edits show on refresh without a
// rebuild. Rendering dynamically also keeps the DB read fresh (was baked at
// build under SSG). The 3D/motion still lazy-load client-side, unaffected.
export const dynamic = "force-dynamic";
import Hero from "@/components/hero";
import SkillsMarquee from "@/components/skills-marquee";
import About from "@/components/about";
import Journey from "@/components/journey";
import ProjectsSection from "@/components/projects-section";
import Contact from "@/components/contact";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Hero />
      <SkillsMarquee />
      <About />
      <Journey />
      <ProjectsSection />
      <Contact />
    </main>
  );
}
