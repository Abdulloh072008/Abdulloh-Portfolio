import type { Status } from "@prisma/client";

/**
 * Status → pill class (TZ §6.2 status→colour map, preview L116–118):
 *   FINISHED    → .pd (mint)
 *   IN_PROGRESS → .pp (indigo)
 *   HALF_DONE   → .ph (amber)
 *
 * Pure data + a type-only Prisma import (erased at compile), so this module is
 * safe to import into Client Components without pulling Prisma into the bundle.
 */
export const PILL: Record<Status, string> = {
  FINISHED: "pd",
  IN_PROGRESS: "pp",
  HALF_DONE: "ph",
};
