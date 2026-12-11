/**
 * Vì sao một chuyến có/không xuất hiện trên website.
 *
 * Dùng chung cho trang Quản lý chuyến và trang sửa tour để admin thấy đúng lý do
 * thay vì chỉ thấy danh sách trống ở trang đặt tour. Nguồn sự thật cuối cùng vẫn
 * là `isBookableDeparture` — hàm này chỉ bổ sung nhãn lý do.
 */
import type { DepartureStatus, TourStatus } from "@prisma/client";
import { parseDateOnly } from "@/lib/time";
import { isBookableDeparture, type BookableWindow } from "./is-bookable";

export type DepartureVisibilityInput = {
  status: DepartureStatus;
  /** YYYY-MM-DD */
  departureDate: string;
  seatsTaken: number;
  capacityTotal: number;
};

export type DepartureVisibility = {
  visible: boolean;
  reason: string;
};

export function departureVisibility(
  departure: DepartureVisibilityInput,
  tourStatus: TourStatus,
  window: BookableWindow,
): DepartureVisibility {
  if (tourStatus !== "published") {
    return { visible: false, reason: "Tour chưa đăng bán" };
  }

  if (departure.status === "cancelled") {
    return { visible: false, reason: "Chuyến đã huỷ" };
  }

  if (departure.status === "closed") {
    return { visible: false, reason: "Chuyến đã đóng" };
  }

  if (departure.seatsTaken >= departure.capacityTotal) {
    return { visible: false, reason: "Hết chỗ" };
  }

  const visible = isBookableDeparture(
    {
      tourStatus,
      status: departure.status,
      departureDate: parseDateOnly(departure.departureDate),
      seatsTaken: departure.seatsTaken,
      capacityTotal: departure.capacityTotal,
    },
    window,
  );

  return visible
    ? { visible: true, reason: "Đang hiển thị" }
    : {
        visible: false,
        reason: `Quá sát ngày (cần đặt trước ${window.minDaysAhead} ngày)`,
      };
}
