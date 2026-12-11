"use client";

import { addDaysToDateString, daysBetweenDateStrings } from "@/lib/time";
import { formatDateVN } from "@/lib/format";
import { cn } from "@/lib/utils";

type DepartureCutoffWarningProps = {
  departureDate: string;
  minDate: string;
  minDaysAhead: number;
  className?: string;
};

/** Cảnh báo chuyến nằm trong cửa sổ chặn đặt trước nên không hiện công khai. */
export function DepartureCutoffWarning({
  departureDate,
  minDate,
  minDaysAhead,
  className,
}: DepartureCutoffWarningProps) {
  if (minDaysAhead <= 0 || !departureDate) return null;

  const daysAhead = daysBetweenDateStrings(minDate, departureDate);
  if (!Number.isFinite(daysAhead) || daysAhead >= minDaysAhead) return null;

  const earliest = addDaysToDateString(minDate, minDaysAhead);

  return (
    <p
      role="status"
      className={cn(
        "rounded-[10px] border border-warning/30 bg-warning/10 px-3 py-2 text-[12px] leading-5 text-warning",
        className,
      )}
    >
      Chuyến này sẽ không hiển thị trên trang đặt tour vì cần đặt trước ít nhất{" "}
      {minDaysAhead} ngày. Chọn từ {formatDateVN(earliest)} trở đi.
    </p>
  );
}
