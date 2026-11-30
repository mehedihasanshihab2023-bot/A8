"use client";

import { Loader2, TriangleAlert } from "lucide-react";
import { Modal } from "@/components/ui/modal";

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Keep it",
  busy = false,
  danger = true,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  busy?: boolean;
  danger?: boolean;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm" hideClose>
      <div className="flex gap-3">
        <span
          className={
            danger
              ? "grid size-10 shrink-0 place-items-center rounded-full bg-red-500/10 text-red-500"
              : "grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"
          }
        >
          <TriangleAlert className="size-5" />
        </span>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          disabled={busy}
          className="btn btn-outline"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={busy}
          className={
            danger
              ? "btn bg-red-600 text-white hover:bg-red-700"
              : "btn btn-primary"
          }
        >
          {busy && <Loader2 className="size-4 animate-spin" />}
          {busy ? "Working…" : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
