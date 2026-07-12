import { notFound } from "next/navigation";

/**
 * Catch-all for any unmatched path under `/[locale]` (e.g. `/en/kndcn`).
 * Without it, Next.js can't match a segment and falls back to its own built-in
 * 404 instead of the site-styled `[locale]/not-found.tsx`. Calling `notFound()`
 * here renders that boundary inside the locale layout (fonts, i18n, shell).
 * Recommended next-intl pattern for App Router.
 */
export default function CatchAllNotFound() {
  notFound();
}
