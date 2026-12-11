"use client";

import { useReturnDateSuggestion } from "@/components/admin/use-return-date-suggestion";
import { DepartureCutoffWarning } from "@/components/admin/departure-cutoff-warning";
import { DEFAULT_FIRST_DEPARTURE_CAPACITY } from "@/lib/admin/tour-first-departure";
import { todayVN } from "@/lib/time";

type FirstDepartureFieldsProps = {
  /** Ngày nhỏ nhất được chọn, mặc định hôm nay theo giờ Việt Nam. */
  minDate?: string;
  /** Số ngày phải đặt trước để chuyến hiện trên trang đặt tour. */
  minDaysAhead?: number;
};

const fieldClass =
  "h-10 w-full rounded-[12px] border border-white/45 bg-white/35 px-3 text-[13px] text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const labelClass = "text-[12px] font-semibold text-sage";

/**
 * Ba trường của chuyến đầu tiên trong form tạo tour:
 * ngày khởi hành, ngày về (tự gợi ý theo số ngày) và số chỗ.
 *
 * Input không controlled để `TourDraftForm` autosave/khôi phục bản nháp như các
 * field còn lại; ngày về đọc `durationDays` đang sửa trong cùng form.
 */
export function FirstDepartureFields({
  minDate = todayVN(),
  minDaysAhead = 3,
}: FirstDepartureFieldsProps) {
  const {
    departureRef,
    returnRef,
    departureDate,
    syncSuggestion,
    onReturnChange,
  } = useReturnDateSuggestion({ durationInputName: "durationDays" });

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="first-departure-date" className={labelClass}>
            Khởi hành
          </label>
          <input
            ref={departureRef}
            id="first-departure-date"
            name="departureDate"
            type="date"
            min={minDate}
            onChange={syncSuggestion}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="first-return-date" className={labelClass}>
            Ngày về
          </label>
          <input
            ref={returnRef}
            id="first-return-date"
            name="returnDate"
            type="date"
            min={departureDate || minDate}
            onChange={onReturnChange}
            className={fieldClass}
          />
          <span className="text-[11px] leading-4 text-sage">
            Tự gợi ý theo số ngày; sửa được nếu cần.
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="first-capacity" className={labelClass}>
            Số chỗ
          </label>
          <input
            id="first-capacity"
            name="capacityTotal"
            type="number"
            min={1}
            max={200}
            placeholder={String(DEFAULT_FIRST_DEPARTURE_CAPACITY)}
            className={fieldClass}
          />
          <span className="text-[11px] leading-4 text-sage">
            Để trống = {DEFAULT_FIRST_DEPARTURE_CAPACITY} chỗ.
          </span>
        </div>
      </div>

      <DepartureCutoffWarning
        departureDate={departureDate}
        minDate={minDate}
        minDaysAhead={minDaysAhead}
      />
    </div>
  );
}
