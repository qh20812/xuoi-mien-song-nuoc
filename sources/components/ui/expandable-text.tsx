"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type ExpandableTextProps = {
  text: string;
  /** Số dòng thu gọn (mobile; cả desktop khi bật `clampOnDesktop`). */
  lines?: number;
  /** Class cho wrapper ngoài, ví dụ `mt-3 flex-1`. */
  className?: string;
  /** Class typography cho đoạn văn. */
  textClassName?: string;
  /** Nội dung phụ chỉ hiện khi mở rộng; luôn hiện khi không bị clamp. */
  extra?: ReactNode;
  extraClassName?: string;
  moreLabel?: string;
  lessLabel?: string;
  /** Clamp cả trên desktop (mặc định chỉ clamp mobile). */
  clampOnDesktop?: boolean;
};

const MOBILE_QUERY = "(max-width: 767px)";

/**
 * Đoạn văn dài thu gọn kèm nút "Xem thêm"/"Thu gọn" (DESIGN.md §9, §12).
 *
 * - Mặc định chỉ thu gọn dưới 768px; desktop giữ nguyên văn bản đầy đủ.
 * - `clampOnDesktop` dùng cho danh sách cần mật độ đều trên desktop (ví dụ review).
 * - Nút chỉ xuất hiện khi văn bản thực sự tràn, nên mô tả ngắn không có nút vô dụng.
 * - Tắt JS: CSS clamp không bật (`app/globals.css` dùng `@media (scripting: enabled)`),
 *   người đọc vẫn thấy đầy đủ nội dung và không có nút chết.
 */
export function ExpandableText({
  text,
  lines = 3,
  className,
  textClassName,
  extra,
  extraClassName,
  moreLabel = "Xem thêm",
  lessLabel = "Thu gọn",
  clampOnDesktop = false,
}: ExpandableTextProps) {
  const contentId = useId();
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const node = textRef.current;
    if (!node || typeof window === "undefined") return;

    const media = window.matchMedia(MOBILE_QUERY);

    const measure = () => {
      // Khi đang mở, chiều cao đã đầy nên phép đo luôn bằng 0; giữ nút để còn "Thu gọn".
      if (expanded) return;
      // Desktop chỉ clamp khi được yêu cầu; nếu không, giữ trạng thái cũ để
      // xoay lại mobile vẫn còn nút.
      if (!clampOnDesktop && !media.matches) return;
      setOverflowing(node.scrollHeight - node.clientHeight > 1);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    media.addEventListener("change", measure);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
    };
  }, [clampOnDesktop, expanded, text]);

  return (
    <div
      data-expandable=""
      data-expanded={expanded ? "true" : "false"}
      data-clamp-desktop={clampOnDesktop ? "true" : undefined}
      className={cn("flex flex-col", className)}
    >
      <p
        ref={textRef}
        id={contentId}
        data-clamp=""
        style={{ "--clamp-lines": lines } as CSSProperties}
        className={cn("text-left md:text-justify", textClassName)}
      >
        {text}
      </p>

      {extra ? (
        <div data-expand-extra="" className={extraClassName}>
          {extra}
        </div>
      ) : null}

      {overflowing ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded((value) => !value)}
          className={cn(
            "mt-2 inline-flex min-h-11 items-center gap-1 self-start text-sm font-semibold text-clay transition-colors hover:text-clay-hover focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:outline-none",
            !clampOnDesktop && "md:hidden",
          )}
        >
          {expanded ? lessLabel : moreLabel}
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-200 motion-reduce:transition-none",
              expanded && "rotate-180",
            )}
          />
        </button>
      ) : null}
    </div>
  );
}
