"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyUrlButtonProps = {
  url: string;
  /** Nhãn hiển thị khi chưa chép. */
  label?: string;
  /** Tên ảnh để screen reader biết đang chép ảnh nào. */
  title?: string;
  /** Chỉ hiện icon (dùng trong hàng action của card). */
  iconOnly?: boolean;
  className?: string;
};

type CopyState = "idle" | "copied" | "error";

async function writeClipboard(text: string): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback cho trình duyệt/context không có Clipboard API (http, iframe…).
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();

  if (!copied) throw new Error("copy-failed");
}

export function CopyUrlButton({
  url,
  label = "Chép URL",
  title,
  iconOnly = false,
  className,
}: CopyUrlButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function copy() {
    try {
      await writeClipboard(url);
      setState("copied");
    } catch {
      setState("error");
    }

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setState("idle"), 2000);
  }

  const visibleLabel =
    state === "copied"
      ? "Đã chép"
      : state === "error"
        ? "Không chép được"
        : label;
  const ariaLabel =
    state === "copied"
      ? "Đã chép URL"
      : state === "error"
        ? "Không chép được URL"
        : title
          ? `Chép URL ${title}`
          : label;

  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={cn(
        "inline-flex min-h-9 items-center gap-1.5 rounded-[10px] border border-white/50 bg-white/30 px-2.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none",
        iconOnly && "w-9 justify-center px-0",
        className,
      )}
    >
      {state === "copied" ? (
        <Check aria-hidden="true" className="size-3.5 text-success" />
      ) : (
        <Copy aria-hidden="true" className="size-3.5" />
      )}
      {iconOnly ? null : <span>{visibleLabel}</span>}
      <span className="sr-only" aria-live="polite">
        {state === "copied"
          ? "Đã chép đường dẫn ảnh"
          : state === "error"
            ? "Không chép được đường dẫn ảnh"
            : ""}
      </span>
    </button>
  );
}
