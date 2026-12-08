import type { AdminJourneyLegRow } from "@/server/content/admin-journey";

type JourneyFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  leg?: AdminJourneyLegRow;
  submitLabel: string;
};

const fieldClass =
  "h-10 w-full rounded-[12px] border border-white/45 bg-white/35 px-3 text-[13px] text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const textareaClass =
  "w-full rounded-[12px] border border-white/45 bg-white/35 px-3 py-2 text-[13px] leading-6 text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const labelClass = "text-[12px] font-semibold text-sage";
const primaryButtonClass =
  "glass-primary h-10 rounded-[14px] px-4 text-[13px] font-semibold text-contrast-on-accent transition-colors hover:bg-clay-hover focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none";

export function JourneyForm({ action, leg, submitLabel }: JourneyFormProps) {
  return (
    <form action={action} className="flex flex-col gap-5">
      {leg ? <input type="hidden" name="id" value={leg.id} /> : null}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="journey-sortOrder" className={labelClass}>
            Thứ tự *
          </label>
          <input
            id="journey-sortOrder"
            name="sortOrder"
            type="number"
            min={0}
            max={999}
            required
            defaultValue={leg?.sortOrder ?? 0}
            className={fieldClass}
          />
          <p className="text-[12px] text-sage">
            Số nhỏ hiện trước. Dùng để sắp xếp các chặng trên trang chủ.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="journey-title" className={labelClass}>
            Tiêu đề chặng *
          </label>
          <input
            id="journey-title"
            name="title"
            required
            maxLength={200}
            defaultValue={leg?.title ?? ""}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="journey-from" className={labelClass}>
            Điểm đi *
          </label>
          <input
            id="journey-from"
            name="fromPlace"
            required
            maxLength={120}
            defaultValue={leg?.fromPlace ?? ""}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="journey-to" className={labelClass}>
            Điểm đến *
          </label>
          <input
            id="journey-to"
            name="toPlace"
            required
            maxLength={120}
            defaultValue={leg?.toPlace ?? ""}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label htmlFor="journey-description" className={labelClass}>
            Mô tả
          </label>
          <textarea
            id="journey-description"
            name="description"
            rows={5}
            maxLength={60_000}
            defaultValue={leg?.description ?? ""}
            className={textareaClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="journey-duration" className={labelClass}>
            Thời gian di chuyển
          </label>
          <input
            id="journey-duration"
            name="durationText"
            maxLength={100}
            placeholder="khoảng 1 giờ 30 phút"
            defaultValue={leg?.durationText ?? ""}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="journey-distance" className={labelClass}>
            Khoảng cách (km)
          </label>
          <input
            id="journey-distance"
            name="distanceKm"
            type="number"
            min={0}
            max={9999}
            step={1}
            defaultValue={leg?.distanceKm ?? ""}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label htmlFor="journey-foodNote" className={labelClass}>
            Ghi chú ẩm thực dọc đường
          </label>
          <input
            id="journey-foodNote"
            name="foodNote"
            maxLength={500}
            defaultValue={leg?.foodNote ?? ""}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <button type="submit" className={primaryButtonClass}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
