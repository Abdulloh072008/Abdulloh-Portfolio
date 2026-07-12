import { getTranslations } from "next-intl/server";
import { isOwner } from "@/lib/auth";
import Reveal from "./reveal";
import ProjectGrid from "./project-grid";
import ProjectFormDialog from "./project-form-dialog";
import SignOutButton from "./sign-out-button";

/**
 * Projects section (TZ §4, preview L295–306). Eyebrow · heading · the
 * `#projects` anchor, then the live DB-backed grid. When the request carries a
 * valid owner cookie (§9 step 6), the owner bar (+ Add / sign out) and the
 * per-card Edit/Delete controls render. This is cosmetic — the API routes are
 * the real boundary (verified by attacking). Reading the cookie here opts the
 * page into dynamic rendering, so CRUD edits appear on refresh without a rebuild.
 */
export default async function ProjectsSection() {
  const [t, td, owner] = await Promise.all([
    getTranslations("Projects"),
    getTranslations("ProjectDialog"),
    isOwner(),
  ]);

  return (
    <section className="pad" id="projects">
      <Reveal
        className="sh"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div className="eb mono">03 — {t("eyebrow")}</div>
          <h2 className="disp">{t("heading")}</h2>
        </div>

        {owner && (
          <div className="ownerbar">
            <ProjectFormDialog
              trigger={
                <button type="button" className="btn b1">
                  {td("addTrigger")}
                </button>
              }
            />
            <span className="lock mono">{td("ownerBadge")}</span>
            <SignOutButton />
          </div>
        )}
      </Reveal>

      <ProjectGrid owner={owner} />
    </section>
  );
}
