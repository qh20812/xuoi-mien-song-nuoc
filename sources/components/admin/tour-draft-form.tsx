"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  clearTourDraft,
  formDataToValues,
  readTourDraft,
  sameValues,
  writeTourDraft,
  type TourDraft,
  type TourDraftMode,
  type TourDraftValues,
} from "@/lib/admin/tour-draft";
import { cn } from "@/lib/utils";

type TourDraftFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  mode: TourDraftMode;
  draftKey: string;
  className?: string;
  children: ReactNode;
};

const AUTOSAVE_MS = 600;

function formatSavedAt(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function applyValues(form: HTMLFormElement, values: TourDraftValues) {
  for (const element of Array.from(form.elements)) {
    if (
      !(
        element instanceof HTMLInputElement ||
        element instanceof HTMLTextAreaElement ||
        element instanceof HTMLSelectElement
      )
    ) {
      continue;
    }

    const name = element.name;
    if (!name) continue;

    if (
      element instanceof HTMLInputElement &&
      (element.type === "checkbox" || element.type === "radio")
    ) {
      element.checked =
        name in values &&
        (values[name] === "on" || values[name] === element.value);
      // Báo cho field controlled (nếu có) nhận giá trị vừa khôi phục.
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
      continue;
    }

    if (!(name in values)) continue;

    element.value = values[name] ?? "";
    // Báo cho field controlled (ví dụ MediaPickerField) nhận giá trị vừa khôi phục.
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

export function TourDraftForm({
  action,
  mode,
  draftKey,
  className,
  children,
}: TourDraftFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState<TourDraft | null>(null);
  const [resolved, setResolved] = useState(false);
  const [restored, setRestored] = useState(false);
  const [conflict, setConflict] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [storageError, setStorageError] = useState(false);

  const resolvedRef = useRef(false);
  const baseRef = useRef<TourDraftValues | undefined>(undefined);
  const dirtyRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const base =
      mode === "edit" ? formDataToValues(new FormData(form)) : undefined;
    baseRef.current = base;

    const existing = readTourDraft(draftKey);
    /* eslint-disable react-hooks/set-state-in-effect -- đọc draft một lần từ localStorage */
    if (existing) {
      setDraft(existing);
      setConflict(
        mode === "edit" &&
          Boolean(existing.base) &&
          Boolean(base) &&
          !sameValues(existing.base!, base!),
      );
    } else {
      resolvedRef.current = true;
      setResolved(true);
    }
    /* eslint-enable react-hooks/set-state-in-effect */

    function flush() {
      const form = formRef.current;
      if (!form || !resolvedRef.current || !dirtyRef.current) return;

      const values = formDataToValues(new FormData(form));
      const next: TourDraft = {
        version: 1,
        savedAt: new Date().toISOString(),
        ...(baseRef.current ? { base: baseRef.current } : {}),
        values,
      };

      if (writeTourDraft(draftKey, next)) {
        setSavedAt(next.savedAt);
        setRestored(false);
        setStorageError(false);
      } else {
        setStorageError(true);
      }

      dirtyRef.current = false;
    }

    function schedule() {
      if (!resolvedRef.current) return;

      dirtyRef.current = true;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(flush, AUTOSAVE_MS);
    }

    function onVisibilityChange() {
      if (document.visibilityState === "hidden") flush();
    }

    form.addEventListener("input", schedule);
    form.addEventListener("change", schedule);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      form.removeEventListener("input", schedule);
      form.removeEventListener("change", schedule);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      flush();
    };
  }, [draftKey, mode]);

  function restoreDraft() {
    const form = formRef.current;
    if (!form || !draft) return;

    applyValues(form, draft.values);
    resolvedRef.current = true;
    setResolved(true);
    setRestored(true);
    setSavedAt(draft.savedAt);
    setConflict(false);
    dirtyRef.current = false;
  }

  function discardDraft() {
    clearTourDraft(draftKey);
    resolvedRef.current = true;
    setDraft(null);
    setResolved(true);
    setRestored(false);
    setConflict(false);
    setSavedAt(null);
  }

  return (
    <form ref={formRef} action={action} className={className}>
      {draft && !resolved ? (
        <div
          className={cn(
            "rounded-[16px] border p-4",
            conflict
              ? "border-warning/30 bg-warning/10"
              : "border-white/40 bg-white/30",
          )}
        >
          <p className="text-[13px] font-semibold text-ink">
            Có bản nháp lưu lúc {formatSavedAt(draft.savedAt)}
          </p>
          {conflict ? (
            <p className="mt-1 text-[12px] leading-5 text-warning">
              Tour đã được thay đổi trên server kể từ lúc tạo bản nháp. Khôi phục
              bản nháp có thể ghi đè thay đổi mới.
            </p>
          ) : (
            <p className="mt-1 text-[12px] leading-5 text-sage">
              Bản nháp được lưu trên trình duyệt này. Khôi phục để tiếp tục nhập.
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={restoreDraft}
              className="glass-primary inline-flex min-h-9 items-center justify-center rounded-[12px] px-3 text-[12px] font-semibold text-contrast-on-accent transition-colors hover:bg-clay-hover focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
            >
              Khôi phục bản nháp
            </button>
            <button
              type="button"
              onClick={discardDraft}
              className="inline-flex min-h-9 items-center justify-center rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
            >
              Bỏ bản nháp
            </button>
          </div>
        </div>
      ) : null}

      {savedAt && resolved ? (
        <p
          role="status"
          aria-live="polite"
          className="text-[12px] leading-5 text-sage"
        >
          {restored ? "Đã khôi phục bản nháp" : "Đã lưu nháp"} lúc{" "}
          {formatSavedAt(savedAt)}.
        </p>
      ) : null}

      {storageError ? (
        <p
          role="alert"
          className="rounded-[12px] border border-warning/30 bg-warning/10 p-3 text-[12px] leading-5 text-warning"
        >
          Trình duyệt không lưu được bản nháp. Hãy kiểm tra dung lượng hoặc chế độ
          riêng tư; nội dung vẫn đang được giữ trong form.
        </p>
      ) : null}

      {children}
    </form>
  );
}
