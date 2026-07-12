import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects";
import ProjectModal from "@/components/project-modal";

/**
 * Intercepted project route (TZ §5.1). `(.)projects/[id]` catches a soft
 * navigation from a project card at the `[locale]` level and renders the detail
 * as a modal over the current page. A hard visit/refresh of the same URL does
 * NOT hit this file — it renders `projects/[id]/page.tsx` as a full page.
 */
export default async function InterceptedProjectModal({
  params,
}: {
  params: Promise<{ id: string; locale: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(Number(id));
  if (!project) notFound();

  return <ProjectModal project={project} />;
}
