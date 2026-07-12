"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";

type Status = "idle" | "sending" | "ok" | "error" | "rate";

/**
 * Contact form (TZ §4/§8, preview L321–326 + JS L532–544). react-hook-form +
 * zodResolver share the SINGLE `contactSchema` (§8) — the same rules the API
 * re-checks server-side. Zod error messages are catalogue keys resolved through
 * the `Validation` namespace (§10). Posts to /api/contact; surfaces success,
 * generic error, and the 429 rate-limit as a status line. Real <label>s (§13).
 */
export default function ContactForm() {
  const t = useTranslations("Contact");
  const tv = useTranslations("Validation");
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.status === 429) {
        setStatus("rate");
        return;
      }
      if (!res.ok) {
        setStatus("error");
        return;
      }
      setStatus("ok");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const statusText =
    status === "ok"
      ? t("success")
      : status === "rate"
        ? t("rateLimited")
        : status === "error"
          ? t("error")
          : "";

  return (
    <form className="cform rv in" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={`fld${errors.name ? " bad" : ""}`}>
        <label htmlFor="cf-name">{t("nameLabel")}</label>
        <input
          id="cf-name"
          type="text"
          placeholder={t("namePlaceholder")}
          autoComplete="name"
          {...register("name")}
        />
        <span className="err">
          {errors.name?.message ? tv(errors.name.message) : ""}
        </span>
      </div>

      <div className={`fld${errors.email ? " bad" : ""}`}>
        <label htmlFor="cf-email">{t("emailLabel")}</label>
        <input
          id="cf-email"
          type="email"
          placeholder={t("emailPlaceholder")}
          autoComplete="email"
          {...register("email")}
        />
        <span className="err">
          {errors.email?.message ? tv(errors.email.message) : ""}
        </span>
      </div>

      <div className={`fld${errors.body ? " bad" : ""}`}>
        <label htmlFor="cf-body">{t("messageLabel")}</label>
        <textarea
          id="cf-body"
          placeholder={t("messagePlaceholder")}
          style={{ minHeight: 120 }}
          {...register("body")}
        />
        <span className="err">
          {errors.body?.message ? tv(errors.body.message) : ""}
        </span>
      </div>

      <button
        type="submit"
        className="btn b1"
        style={{ alignSelf: "flex-start" }}
        disabled={isSubmitting}
      >
        {isSubmitting ? t("sending") : `${t("submit")} →`}
      </button>

      <p
        className={`formstatus${status === "ok" ? " ok" : status === "error" || status === "rate" ? " bad" : ""}`}
        role="status"
        aria-live="polite"
      >
        {statusText}
      </p>
    </form>
  );
}
