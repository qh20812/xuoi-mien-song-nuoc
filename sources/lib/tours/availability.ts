/**
 * Nhãn và màu badge chỗ trống cho card tour.
 *
 * Phân biệt rõ "chưa có lịch khởi hành" (`nextDeparture = null`) với "đã hết chỗ"
 * (có chuyến nhưng `seatsRemaining = 0`). Trước đây card trang chủ gán null → 0
 * nên tour mới chưa có chuyến bị hiện "Hết chỗ".
 */
export type SeatAvailability = {
  label: string;
  className: string;
};

export function seatAvailability(
  nextDeparture: { seatsRemaining: number } | null | undefined,
): SeatAvailability {
  if (!nextDeparture) {
    return {
      label: "Đang cập nhật lịch",
      className: "bg-white/40 text-sage",
    };
  }

  const seats = nextDeparture.seatsRemaining;

  if (seats <= 0) {
    return {
      label: "Hết chỗ",
      className: "bg-danger/10 text-danger",
    };
  }

  if (seats <= 5) {
    return {
      label: `Còn ${seats} chỗ`,
      className: "bg-warning/10 text-warning",
    };
  }

  return {
    label: `Còn ${seats} chỗ`,
    className: "bg-success/10 text-success",
  };
}
