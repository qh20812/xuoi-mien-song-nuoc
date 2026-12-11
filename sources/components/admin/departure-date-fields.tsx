"use client";

import { DepartureCutoffWarning } from "@/components/admin/departure-cutoff-warning";
import { useReturnDateSuggestion } from "@/components/admin/use-return-date-suggestion";
import { todayVN } from "@/lib/time";
import { cn } from "@/lib/utils";

type DepartureDateFieldsProps = {
  departureId: string;
  returnId: string;
  departureName?: string;
  returnName?: string;
  defaultDeparture?: string;
  defaultReturn?: string;
  /** Thời lượng tour, dùng để gợi ý ngày về. */
  durationDays: number;
  minDate?: string;
  /** `min` riêng cho ô khởi hành (form sửa chuyến đã qua vẫn giữ được ngày cũ). */
  departureMinDate?: string;
  minDaysAhead?: number;
  requiredDeparture?: boolean;
  departureLabel?: string;
  returnLabel?: string;
  /** `null` để ẩn gợi ý dưới ô ngày về. */
  hint?: string | null;
  className?: string;
  labelClassName?: string;
  fieldClassName?: string;
};

const fieldClass =
  "h-10 w-full rounded-[12px] border border-white/45 bg-white/35 px-3 text-[13px] text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const labelClass = "text-[12px] font-semibold text-sage";

/**
 * Cặp ngày khởi hành/ngày về cho form thêm và sửa chuyến.
 * Ngày về tự gợi ý theo thời lượng tour; admin sửa tay thì giữ nguyên.
 */
export function DepartureDateFields({
  departureId,
  returnId,
  departureName = "departureDate",
  returnName = "returnDate",
  defaultDeparture,
  defaultReturn,
  durationDays,
  minDate = todayVN(),
  departureMinDate,
  minDaysAhead = 0,
  requiredDeparture = false,
  departureLabel = "Khởi hành",
  returnLabel = "Ngày về",
  hint = "Tự gợi ý theo số ngày của tour; sửa được nếu cần.",
  className,
  labelClassName,
  fieldClassName,
}: DepartureDateFieldsProps) {
  const {
    departureRef,
    returnRef,
    departureDate,
    syncSuggestion,
    onReturnChange,
  } = useReturnDateSuggestion({ durationDays });

  const label = labelClassName ?? labelClass;
  const field = fieldClassName ?? fieldClass;
  const wrapper = cn("col-span-1 flex flex-col gap-1.5", className);

  return (
    <>
      <div className={wrapper}>
        <label htmlFor={departureId} className={label}>
          {departureLabel}
        </label>
        <input
          ref={departureRef}
          id={departureId}
          name={departureName}
          type="date"
          required={requiredDeparture}
          min={departureMinDate ?? minDate}
          defaultValue={defaultDeparture ?? ""}
          onChange={syncSuggestion}
          className={field}
        />
      </div>

      <div className={wrapper}>
        <label htmlFor={returnId} className={label}>
          {returnLabel}
        </label>
        <input
          ref={returnRef}
          id={returnId}
          name={returnName}
          type="date"
          min={departureDate || minDate}
          defaultValue={defaultReturn ?? ""}
          onChange={onReturnChange}
          className={field}
        />
        {hint === null ? null : (
          <span className="text-[11px] leading-4 text-sage">{hint}</span>
        )}
      </div>

      <DepartureCutoffWarning
        departureDate={departureDate}
        minDate={minDate}
        minDaysAhead={minDaysAhead}
        className="col-span-full"
      />
    </>
  );
}
