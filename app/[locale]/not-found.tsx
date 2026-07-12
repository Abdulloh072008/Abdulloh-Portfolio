import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/**
 * Locale-scoped 404 (TZ §5, ✅ REQUIREMENT). Catches `notFound()` from the
 * project routes and any unmatched path under `/[locale]`. Styled in the site's
 * "Interface Fragments" language (display glyph + accent gradient + grid
 * backdrop, all from globals.css). Copy from the `NotFound` catalogue — no
 * hardcoded strings (guardrail §4).
 */
export default async function NotFound() {
  const t = await getTranslations("NotFound");
  const code = t("code");
  return (
    <main className="statepage">
      <span className="stateeyebrow">{t("eyebrow")}</span>
      <div className="stateglyph disp" data-glyph={code} aria-hidden="true">
        {code}
      </div>
      <h1>{t("heading")}</h1>
      <p>{t("body")}</p>
      <div className="stateactions">
        <Link href="/" className="btn b1">
          {t("home")}
        </Link>
      </div>
    </main>
  );
}
