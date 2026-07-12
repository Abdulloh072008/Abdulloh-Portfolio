import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { isOwner } from "@/lib/auth";
import { Link } from "@/i18n/navigation";
import AdminLoginForm from "@/components/admin-login-form";
import SignOutButton from "@/components/sign-out-button";

// Owner sign-in (TZ §9). Self-gating: renders the password form when there is
// no valid cookie, or the signed-in state (back-to-site + sign out) when there
// is. Reading the cookie makes this route dynamic.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, owner] = await Promise.all([
    getTranslations("Admin"),
    isOwner(),
  ]);

  return (
    <main className="pad" style={{ minHeight: "72vh" }}>
      <div style={{ maxWidth: 520 }}>
        <div className="eb mono">{t("eyebrow")}</div>

        {owner ? (
          <>
            <h1 className="disp">{t("signedInHeading")}</h1>
            <p className="lede">{t("signedInBody")}</p>
            <div
              className="acts"
              style={{ border: "none", paddingTop: 24 }}
            >
              <Link className="btn b1" href="/">
                {t("backToSite")}
              </Link>
              <SignOutButton />
            </div>
          </>
        ) : (
          <>
            <h1 className="disp">{t("heading")}</h1>
            <p className="lede">{t("lede")}</p>
            <div style={{ marginTop: 24 }}>
              <AdminLoginForm />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
