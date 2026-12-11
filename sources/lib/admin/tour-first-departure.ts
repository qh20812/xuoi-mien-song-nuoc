/**
 * Khối "Chuyến khởi hành đầu tiên" trong form tạo tour.
 *
 * Hàm thuần — không Prisma/React/Next — để unit-test được và dùng chung cho
 * client (gợi ý ngày về) lẫn server action (validate trước khi tạo tour).
 */
import { addDaysToDateString, isDateOnly, todayVN } from "@/lib/time";

export const DEFAULT_FIRST_DEPARTURE_CAPACITY = 20;

export type FirstDepartureValues = {
  departureDate?: string | number | null;
  returnDate?: string | number | null;
  capacityTotal?: string | number | null;
};

export type FirstDepartureData = {
  departureDate: string;
  returnDate: string | null;
  capacityTotal: number;
};

export type FirstDepartureResult =
  | { ok: true; value: FirstDepartureData | null }
  | { ok: false; message: string };

function text(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

/** Ngày về gợi ý: ngày đi + (số ngày − 1). Số ngày không hợp lệ được kẹp về 1. */
export function suggestReturnDate(
  departureDate: string,
  durationDays: number,
): string {
  const days = Number.isFinite(durationDays)
    ? Math.max(1, Math.trunc(durationDays))
    : 1;

  return addDaysToDateString(departureDate, days - 1);
}

/**
 * Đọc khối chuyến đầu tiên từ form tạo tour.
 * - Cả 3 trường trống ⇒ `null` (không tạo chuyến đầu tiên).
 * - Có ngày đi ⇒ validate ngày, ngày về, số chỗ.
 */
export function readFirstDeparture(
  values: FirstDepartureValues,
  today: string = todayVN(),
): FirstDepartureResult {
  const departureDate = text(values.departureDate);
  const returnDate = text(values.returnDate);
  const capacityRaw = text(values.capacityTotal);

  if (!departureDate) {
    if (returnDate || capacityRaw) {
      return {
        ok: false,
        message:
          "Vui lòng nhập ngày khởi hành cho chuyến đầu tiên, hoặc để trống cả khối.",
      };
    }

    return { ok: true, value: null };
  }

  if (!isDateOnly(departureDate)) {
    return { ok: false, message: "Ngày khởi hành không hợp lệ." };
  }

  if (departureDate < today) {
    return { ok: false, message: "Ngày khởi hành không được ở quá khứ." };
  }

  if (returnDate) {
    if (!isDateOnly(returnDate)) {
      return { ok: false, message: "Ngày về không hợp lệ." };
    }

    if (returnDate < departureDate) {
      return {
        ok: false,
        message: "Ngày về phải sau hoặc bằng ngày khởi hành.",
      };
    }
  }

  let capacityTotal = DEFAULT_FIRST_DEPARTURE_CAPACITY;
  if (capacityRaw) {
    const parsed = Number(capacityRaw);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 200) {
      return { ok: false, message: "Số chỗ phải là số nguyên từ 1 đến 200." };
    }
    capacityTotal = parsed;
  }

  return {
    ok: true,
    value: {
      departureDate,
      returnDate: returnDate || null,
      capacityTotal,
    },
  };
}
