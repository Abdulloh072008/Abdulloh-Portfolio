import { getTranslations } from "next-intl/server";
import { getProjects } from "@/lib/projects";
import ProjectCard from "./project-card";

/**
 * Project grid (server) — reads the database directly (TZ §5/§6) and renders
 * the cards, or the catalogue empty-state when there are no projects. Replaces
 * the Phase-8 empty-state placeholder in `projects-section.tsx`.
 */
export default async function ProjectGrid({
  owner = false,
}: {
  owner?: boolean;
}) {
  const [projects, t] = await Promise.all([
    getProjects(),
    getTranslations("Projects"),
  ]);

  if (projects.length === 0) {
    return <div className="empty">{t("empty")}</div>;
  }

  return (
    <div className="grid">
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} owner={owner} />
      ))}
    </div>
  );
}
