import type { Status } from "@prisma/client";
import { prisma } from "@/lib/prisma";

/**
 * Server-only data access for projects (TZ §6). Server Components query the
 * DB directly through here rather than fetching the app's own `/api/projects`
 * route. The shape returned to the client is fixed by `SELECT` — no Date
 * fields, so the objects serialise cleanly across the server→client boundary.
 */
export type ProjectDTO = {
  id: number;
  title: string;
  description: string;
  longDesc: string | null;
  status: Status;
  techStack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
};

const SELECT = {
  id: true,
  title: true,
  description: true,
  longDesc: true,
  status: true,
  techStack: true,
  liveUrl: true,
  repoUrl: true,
} as const;

/**
 * Neon auto-suspends its compute when idle; the first query after a lull can
 * fail a couple of times before the compute wakes (~a few seconds). Retry with
 * a short backoff before trusting a failure. (Memory: neon-cold-start.)
 */
async function withWake<T>(fn: () => Promise<T>): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}

export function getProjects(): Promise<ProjectDTO[]> {
  return withWake(() =>
    prisma.project.findMany({ orderBy: { order: "asc" }, select: SELECT }),
  );
}

export function getProjectById(id: number): Promise<ProjectDTO | null> {
  if (!Number.isInteger(id)) return Promise.resolve(null);
  return withWake(() =>
    prisma.project.findUnique({ where: { id }, select: SELECT }),
  );
}
