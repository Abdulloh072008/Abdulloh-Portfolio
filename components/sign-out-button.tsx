"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

/**
 * Clears the owner session cookie (DELETE /api/auth) and refreshes so the
 * server re-reads `isOwner()` → owner controls disappear.
 */
export default function SignOutButton() {
  const t = useTranslations("Admin");
  const router = useRouter();

  async function signOut() {
    await fetch("/api/auth", { method: "DELETE" });
    router.refresh();
  }

  return (
    <button type="button" className="btn b2" onClick={signOut}>
      {t("signOut")}
    </button>
  );
}
