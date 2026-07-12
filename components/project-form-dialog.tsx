"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useRouter } from "@/i18n/navigation";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { projectSchema, type ProjectInput } from "@/lib/validations/project";
import type { ProjectDTO } from "@/lib/projects";

/**
 * Owner add/edit dialog (TZ §9 step 6, preview #dlg L336–358). shadcn Dialog
 * (Base UI) restyled to the locked #dlg via the shared [data-slot] rules +
 * inner .frm/.fld classes. Validated by react-hook-form + zodResolver over the
 * SINGLE `projectSchema` — the exact same schema the API safeParses (guardrail:
 * validation lives once). On success it toasts, closes, and `router.refresh()`s
 * so the server-rendered grid re-reads the DB (the section is force-dynamic).
 *
 * techStack is a comma string in the DOM; `setValueAs` splits it into the
 * string[] the schema expects, so the one schema still governs the form.
 */
export default function ProjectFormDialog({
  project,
  trigger,
}: {
  project?: ProjectDTO;
  trigger: React.ReactNode;
}) {
  const editing = Boolean(project);
  const t = useTranslations("ProjectDialog");
  const tv = useTranslations("Validation");
  const tToasts = useTranslations("Toasts");
  const tStatus = useTranslations("Projects");
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Input (raw form) vs output (post-coercion) differ — `order` is coerced and
  // has a default — so use rhf's transformed-values generics: fields typed by
  // the schema INPUT, `handleSubmit` yields the parsed OUTPUT (ProjectInput).
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof projectSchema>, unknown, ProjectInput>({
    resolver: zodResolver(projectSchema),
  });

  // Validation messages are catalogue keys (§10); fall back to any raw
  // (non-keyed) Zod default message so nothing renders blank.
  const msg = (m?: string) => (m ? (tv.has(m) ? tv(m) : m) : "");

  async function onSubmit(values: ProjectInput) {
    const payload: Record<string, unknown> = { ...values };
    // The form never manages ordering; drop it on edit so a save doesn't reset
    // the DB `order`. On add, the schema default (0) flows through.
    if (editing) delete payload.order;

    const res = await fetch(
      editing ? `/api/projects/${project!.id}` : "/api/projects",
      {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (res.ok) {
      toast.success(editing ? tToasts("projectUpdated") : tToasts("projectAdded"));
      setOpen(false);
      if (!editing) reset();
      router.refresh();
    } else {
      toast.error(tToasts("actionFailed"));
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger as React.ReactElement} />
      <DialogContent showCloseButton={false}>
        <DialogClose className="mx" aria-label={t("cancel")}>
          ✕
        </DialogClose>
        <span className="lock mono">{t("ownerOnly")}</span>
        <DialogTitle className="dtitle disp">
          {editing ? t("editTitle") : t("addTitle")}
        </DialogTitle>
        <DialogDescription className="dnote">{t("note")}</DialogDescription>

        <form className="frm" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className={`fld ${errors.title ? "bad" : ""}`}>
            <label htmlFor="f-title">{t("titleLabel")}</label>
            <input
              id="f-title"
              defaultValue={project?.title ?? ""}
              placeholder={t("titlePlaceholder")}
              {...register("title")}
            />
            <span className="err">{msg(errors.title?.message)}</span>
          </div>

          <div className={`fld ${errors.status ? "bad" : ""}`}>
            <label htmlFor="f-status">{t("statusLabel")}</label>
            <select
              id="f-status"
              defaultValue={project?.status ?? "IN_PROGRESS"}
              {...register("status")}
            >
              <option value="FINISHED">{tStatus("status.FINISHED")}</option>
              <option value="IN_PROGRESS">
                {tStatus("status.IN_PROGRESS")}
              </option>
              <option value="HALF_DONE">{tStatus("status.HALF_DONE")}</option>
            </select>
            <span className="err">{msg(errors.status?.message)}</span>
          </div>

          <div className={`fld full ${errors.description ? "bad" : ""}`}>
            <label htmlFor="f-desc">{t("descriptionLabel")}</label>
            <textarea
              id="f-desc"
              defaultValue={project?.description ?? ""}
              placeholder={t("descriptionPlaceholder")}
              {...register("description")}
            />
            <span className="err">{msg(errors.description?.message)}</span>
          </div>

          <div className={`fld full ${errors.longDesc ? "bad" : ""}`}>
            <label htmlFor="f-long">
              {t("longDescLabel")} <em>{t("longDescHint")}</em>
            </label>
            <textarea
              id="f-long"
              defaultValue={project?.longDesc ?? ""}
              placeholder={t("longDescPlaceholder")}
              {...register("longDesc")}
            />
            <span className="err">{msg(errors.longDesc?.message)}</span>
          </div>

          <div className={`fld full ${errors.techStack ? "bad" : ""}`}>
            <label htmlFor="f-tech">
              {t("techStackLabel")} <em>{t("techStackHint")}</em>
            </label>
            <input
              id="f-tech"
              defaultValue={project?.techStack.join(", ") ?? ""}
              placeholder={t("techStackPlaceholder")}
              {...register("techStack", {
                setValueAs: (v: string) =>
                  typeof v === "string"
                    ? v
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                    : v,
              })}
            />
            <span className="err">{msg(errors.techStack?.message)}</span>
          </div>

          <div className={`fld ${errors.liveUrl ? "bad" : ""}`}>
            <label htmlFor="f-live">{t("liveUrlLabel")}</label>
            <input
              id="f-live"
              defaultValue={project?.liveUrl ?? ""}
              placeholder={t("liveUrlPlaceholder")}
              {...register("liveUrl")}
            />
            <span className="err">{msg(errors.liveUrl?.message)}</span>
          </div>

          <div className={`fld ${errors.repoUrl ? "bad" : ""}`}>
            <label htmlFor="f-repo">{t("repoUrlLabel")}</label>
            <input
              id="f-repo"
              defaultValue={project?.repoUrl ?? ""}
              placeholder={t("repoUrlPlaceholder")}
              {...register("repoUrl")}
            />
            <span className="err">{msg(errors.repoUrl?.message)}</span>
          </div>

          <div className="acts">
            <button type="submit" className="btn b1" disabled={isSubmitting}>
              {isSubmitting
                ? t("saving")
                : editing
                  ? t("editSubmit")
                  : t("addSubmit")}
            </button>
            <DialogClose className="btn b2">{t("cancel")}</DialogClose>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
