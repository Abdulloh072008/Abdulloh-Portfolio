"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

/**
 * Owner login (TZ §9 step 2/3). Posts the password to /api/auth, which sets the
 * signed httpOnly cookie on success. On success we `router.refresh()` so the
 * server re-reads `isOwner()` → the admin page flips to its signed-in state and
 * owner controls appear across the site. The cookie is the boundary; this form
 * only obtains it.
 */
export default function AdminLoginForm() {
  const t = useTranslations("Admin");
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setPending(false);
    if (res.ok) {
      router.refresh();
    } else if (res.status === 401) {
      setError(t("wrongPassword"));
    } else {
      setError(t("error"));
    }
  }

  return (
    <form
      className="cform"
      onSubmit={onSubmit}
      noValidate
      style={{ maxWidth: 420 }}
    >
      <div className={`fld ${error ? "bad" : ""}`}>
        <label htmlFor="admin-pw">{t("passwordLabel")}</label>
        <input
          id="admin-pw"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t("passwordPlaceholder")}
        />
        <span className="err">{error}</span>
      </div>
      <button
        type="submit"
        className="btn b1"
        style={{ alignSelf: "flex-start" }}
        disabled={pending}
      >
        {pending ? t("signingIn") : t("signIn")}
      </button>
    </form>
  );
}
