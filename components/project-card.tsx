"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { PILL } from "@/lib/project-status";
import ProjectFormDialog from "./project-form-dialog";
import DeleteProjectDialog from "./delete-project-dialog";
import type { ProjectDTO } from "@/lib/projects";

/**
 * Project card (preview L106–126 / JS L441–465). Pointer-tracking spotlight
 * (--mx/--my → the .card::before radial-gradient) and a subtle 3D tilt toward
 * the cursor. Both honour `prefers-reduced-motion`: the spotlight vars still
 * update (they're a static hover glow, not motion) but the tilt transform is
 * skipped so the card never moves.
 *
 * "View project" is a locale-aware Link (not a button): its soft navigation to
 * /[locale]/projects/[id] is what triggers the intercepting-route modal, while
 * a hard visit to the same URL renders the full standalone page.
 */
export default function ProjectCard({
  project,
  index,
  owner = false,
}: {
  project: ProjectDTO;
  index: number;
  // Server-computed (§9 step 6). Renders the inline Edit/Delete controls — a
  // cosmetic gate; the real protection is the API routes re-checking the cookie.
  owner?: boolean;
}) {
  const t = useTranslations("Projects");
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  function handleMove(e: React.MouseEvent<HTMLElement>) {
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (reduced) return;
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
    c.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <article
      ref={ref}
      className="card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="ct">
        <div>
          <div className="ix mono">{String(index + 1).padStart(2, "0")}</div>
          <h3>{project.title}</h3>
        </div>
        <span className={`pill ${PILL[project.status]} mono`}>
          {t(`status.${project.status}`)}
        </span>
      </div>

      <p className="d">{project.description}</p>

      <div className="chips">
        {project.techStack.map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="cardfoot">
        <Link className="vw" href={`/projects/${project.id}`}>
          {t("viewProject")}
        </Link>

        {owner && (
          <div className="adminbtns">
            <ProjectFormDialog
              project={project}
              trigger={
                <button type="button" className="b4">
                  {t("edit")}
                </button>
              }
            />
            <DeleteProjectDialog
              project={project}
              trigger={
                <button type="button" className="b3">
                  {t("delete")}
                </button>
              }
            />
          </div>
        )}
      </div>
    </article>
  );
}
