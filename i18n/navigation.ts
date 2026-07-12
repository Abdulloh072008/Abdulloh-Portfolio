import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware navigation helpers. Components use these instead of next/link
// and next/navigation so the active locale prefix is preserved automatically
// (e.g. the nav language toggle in a later phase).
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
