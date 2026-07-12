import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// TZ §10 — locale routing: `/` → `/en`, and prefixes every path with the
// active locale. The `/[locale]/admin` auth guard (§9 step 4) is added
// alongside the admin page in a later phase; the real write-protection is
// server-side in the API route handlers (verified in Phase 4), not here.
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, and anything with a file extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
