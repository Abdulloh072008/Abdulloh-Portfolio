"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import ProjectDetail from "@/components/project-detail";
import type { ProjectDTO } from "@/lib/projects";

/**
 * Intercepting-route modal (TZ §5.1). Rendered by the `@modal/(.)projects/[id]`
 * slot on a soft navigation from a card, so the page behind stays put and the
 * URL becomes /[locale]/projects/[id]. Closing (Esc, backdrop, ✕) calls
 * `router.back()` to restore the previous URL + scroll position.
 *
 * Built on the shadcn Dialog (Base UI primitive) for focus-trap / portal / a11y,
 * but restyled to the locked preview modal (#mo) via globals.css `[data-slot]`
 * rules. The visible heading is ProjectDetail's <h2>; the Dialog's own
 * Title/Description are visually hidden and exist only for the accessible name.
 */
export default function ProjectModal({ project }: { project: ProjectDTO }) {
  const t = useTranslations("Projects");
  const router = useRouter();

  return (
    <Dialog
      defaultOpen
      onOpenChange={(open) => {
        if (!open) router.back();
      }}
    >
      <DialogContent showCloseButton={false}>
        <DialogTitle className="sr-only">{project.title}</DialogTitle>
        <DialogDescription className="sr-only">
          {project.description}
        </DialogDescription>

        <DialogClose className="mx" aria-label={t("close")}>
          ✕
        </DialogClose>

        <ProjectDetail project={project} />
      </DialogContent>
    </Dialog>
  );
}
