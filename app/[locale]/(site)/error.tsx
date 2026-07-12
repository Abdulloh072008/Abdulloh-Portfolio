"use client";

import { useTranslations } from "next-intl";

/**
 * Home error boundary (TZ §5, ✅ REQUIREMENT). Client component; `reset()`
 * re-renders the failed segment. Scoped to the `(site)` group so it does not
 * wrap the `notFound()` project routes (which would downgrade their 404 → 200).
 * The amber→rose glyph (`.err`) makes it read as an error, never a 404. Copy
 * from the `Error` catalogue — no hardcoded strings (guardrail §4).
 */
export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("Error");
  return (
    <main className="statepage">
      <div className="stateglyph err disp" aria-hidden>
        !
      </div>
      <h1>{t("heading")}</h1>
      <p>{t("body")}</p>
      <div className="stateactions">
        <button type="button" className="btn b1" onClick={reset}>
          {t("retry")}
        </button>
      </div>
    </main>
  );
}
