import assert from "node:assert/strict";
import { test } from "node:test";
import { departureVisibility } from "@/server/catalog/departure-visibility";

const NOW = new Date("2026-12-12T00:00:00.000Z"); // 07:00 ngày 12/12 giờ VN
const WINDOW = { minDaysAhead: 3, now: NOW };

const OPEN = {
  status: "open" as const,
  departureDate: "2026-12-20",
  seatsTaken: 0,
  capacityTotal: 20,
};

test("chuyến công khai khi tour published, chuyến open, còn chỗ và đủ ngày", () => {
  assert.deepEqual(departureVisibility(OPEN, "published", WINDOW), {
    visible: true,
    reason: "Đang hiển thị",
  });
});

test("tour nháp/lưu trữ thì mọi chuyến đều bị ẩn", () => {
  for (const status of ["draft", "archived"] as const) {
    assert.deepEqual(departureVisibility(OPEN, status, WINDOW), {
      visible: false,
      reason: "Tour chưa đăng bán",
    });
  }
});

test("chuyến đã huỷ hoặc đã đóng bị ẩn", () => {
  assert.deepEqual(
    departureVisibility({ ...OPEN, status: "cancelled" }, "published", WINDOW),
    { visible: false, reason: "Chuyến đã huỷ" },
  );
  assert.deepEqual(
    departureVisibility({ ...OPEN, status: "closed" }, "published", WINDOW),
    { visible: false, reason: "Chuyến đã đóng" },
  );
});

test("chuyến hết chỗ bị ẩn", () => {
  assert.deepEqual(
    departureVisibility(
      { ...OPEN, seatsTaken: 20, capacityTotal: 20 },
      "published",
      WINDOW,
    ),
    { visible: false, reason: "Hết chỗ" },
  );
});

test("chuyến quá sát ngày bị ẩn kèm số ngày cần đặt trước", () => {
  assert.deepEqual(
    departureVisibility(
      { ...OPEN, departureDate: "2026-12-14" },
      "published",
      WINDOW,
    ),
    {
      visible: false,
      reason: "Quá sát ngày (cần đặt trước 3 ngày)",
    },
  );
});

test("biên đúng minDaysAhead thì hiển thị", () => {
  assert.equal(
    departureVisibility(
      { ...OPEN, departureDate: "2026-12-15" },
      "published",
      WINDOW,
    ).visible,
    true,
  );
});

test("minDaysAhead = 0 cho phép chuyến trong ngày", () => {
  assert.equal(
    departureVisibility(
      { ...OPEN, departureDate: "2026-12-12" },
      "published",
      { minDaysAhead: 0, now: NOW },
    ).visible,
    true,
  );
});
