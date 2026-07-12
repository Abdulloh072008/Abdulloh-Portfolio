"use client";

import { useTranslations } from "next-intl";
import { PILL } from "@/lib/project-status";
import type { ProjectDTO } from "@/lib/projects";

/**
 * Shared project detail body (preview modal L551–560). Used by BOTH the
 * intercepting-route modal and the full standalone page, so the two entry
 * points stay visually identical. Purely presentational; translations come
 * from the client `useTranslations` context provided in the layout.
 */
export default function ProjectDetail({ project }: { project: ProjectDTO }) {
  const t = useTranslations("Projects");

  return (
    <>
      <span className={`pill ${PILL[project.status]} mono`}>
        {t(`status.${project.status}`)}
      </span>
      <h2 className="mtitle disp">{project.title}</h2>

      <div className="chips">
        {project.techStack.map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="mbod">{project.longDesc || project.description}</div>

      <div className="acts">
        {project.liveUrl && (
          <a
            className="btn b1"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("liveSite")}
          </a>
        )}
        {project.repoUrl && (
          <a
            className="btn b2"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("github")}
          </a>
        )}
        {!project.liveUrl && !project.repoUrl && (
          <span
            className="mono"
            style={{ fontSize: 12, color: "var(--color-muted)" }}
          >
            {t("noLinks")}
          </span>
        )}
      </div>
    </>
  );
}
