import assert from "node:assert/strict";
import { test } from "node:test";
import { seatAvailability } from "@/lib/tours/availability";

test("chưa có lịch khởi hành thì không báo hết chỗ", () => {
  assert.deepEqual(seatAvailability(null), {
    label: "Đang cập nhật lịch",
    className: "bg-white/40 text-sage",
  });
  assert.deepEqual(seatAvailability(undefined), {
    label: "Đang cập nhật lịch",
    className: "bg-white/40 text-sage",
  });
});

test("chuyến đã hết chỗ mới báo Hết chỗ", () => {
  assert.deepEqual(seatAvailability({ seatsRemaining: 0 }), {
    label: "Hết chỗ",
    className: "bg-danger/10 text-danger",
  });
});

test("còn ít chỗ dùng màu cảnh báo", () => {
  assert.deepEqual(seatAvailability({ seatsRemaining: 1 }), {
    label: "Còn 1 chỗ",
    className: "bg-warning/10 text-warning",
  });
  assert.deepEqual(seatAvailability({ seatsRemaining: 5 }), {
    label: "Còn 5 chỗ",
    className: "bg-warning/10 text-warning",
  });
});

test("còn nhiều chỗ dùng màu thành công", () => {
  assert.deepEqual(seatAvailability({ seatsRemaining: 6 }), {
    label: "Còn 6 chỗ",
    className: "bg-success/10 text-success",
  });
  assert.deepEqual(seatAvailability({ seatsRemaining: 24 }), {
    label: "Còn 24 chỗ",
    className: "bg-success/10 text-success",
  });
});
