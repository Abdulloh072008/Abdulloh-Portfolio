"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useRouter } from "@/i18n/navigation";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { ProjectDTO } from "@/lib/projects";

/**
 * Owner delete confirm (preview #del L361–368). shadcn AlertDialog (Base UI)
 * — the semantically correct primitive for a destructive confirm (role=
 * alertdialog, no light-dismiss) — restyled to the locked #del .pn.sm. The
 * DELETE hits the auth-guarded API route; on success it toasts and refreshes
 * the server-rendered grid.
 */
export default function DeleteProjectDialog({
  project,
  trigger,
}: {
  project: ProjectDTO;
  trigger: React.ReactNode;
}) {
  const t = useTranslations("ProjectDialog");
  const tToasts = useTranslations("Toasts");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function onConfirm() {
    setPending(true);
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "DELETE",
    });
    setPending(false);
    if (res.ok) {
      toast.success(tToasts("projectDeleted"));
      setOpen(false);
      router.refresh();
    } else {
      toast.error(tToasts("actionFailed"));
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={trigger as React.ReactElement} />
      <AlertDialogContent>
        <AlertDialogTitle className="disp">
          {t("deleteConfirmTitle")}
        </AlertDialogTitle>
        <AlertDialogDescription className="dnote">
          {t("deleteConfirmBody", { title: project.title })}
        </AlertDialogDescription>
        <div className="acts" style={{ borderTop: "none", paddingTop: 22 }}>
          <button
            type="button"
            className="btn bdel"
            onClick={onConfirm}
            disabled={pending}
          >
            {pending ? t("deleting") : t("deleteAction")}
          </button>
          <AlertDialogCancel render={<button type="button" className="btn b2" />}>
            {t("keepIt")}
          </AlertDialogCancel>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
