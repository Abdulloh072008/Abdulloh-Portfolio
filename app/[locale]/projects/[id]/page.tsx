import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getProjectById } from "@/lib/projects";
import ProjectDetail from "@/components/project-detail";

/**
 * Full standalone project page (TZ §5.1) — the deep-link / refresh / shared-URL
 * target. Renders the same `ProjectDetail` body as the modal, so a link that is
 * opened cold looks identical to the intercepted view, just as a page rather
 * than an overlay. Invalid ids fall through to the styled not-found (Phase 11).
 */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id, locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const project = await getProjectById(Number(id));
  if (!project) notFound();

  const t = await getTranslations("Projects");

  return (
    <section className="pad">
      <Link
        className="vw"
        href="/#projects"
        style={{ display: "inline-flex", marginBottom: 28 }}
      >
        {t("back")}
      </Link>
      <div style={{ maxWidth: 720 }}>
        <ProjectDetail project={project} />
      </div>
    </section>
  );
}
