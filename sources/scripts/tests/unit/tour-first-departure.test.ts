import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_FIRST_DEPARTURE_CAPACITY,
  readFirstDeparture,
  suggestReturnDate,
} from "@/lib/admin/tour-first-departure";

const TODAY = "2026-12-12";

test("suggestReturnDate: ngày về = ngày đi + (số ngày - 1)", () => {
  assert.equal(suggestReturnDate("2026-12-20", 4), "2026-12-23");
  assert.equal(suggestReturnDate("2026-12-20", 1), "2026-12-20");
  assert.equal(suggestReturnDate("2026-12-30", 4), "2027-01-02");
});

test("suggestReturnDate: số ngày không hợp lệ được kẹp về 1", () => {
  assert.equal(suggestReturnDate("2026-12-20", 0), "2026-12-20");
  assert.equal(suggestReturnDate("2026-12-20", -3), "2026-12-20");
  assert.equal(suggestReturnDate("2026-12-20", Number.NaN), "2026-12-20");
  assert.equal(suggestReturnDate("2026-12-20", 3.9), "2026-12-22");
});

test("readFirstDeparture: cả ba trường trống thì không tạo chuyến", () => {
  assert.deepEqual(
    readFirstDeparture(
      { departureDate: "", returnDate: "", capacityTotal: "" },
      TODAY,
    ),
    { ok: true, value: null },
  );
  assert.deepEqual(readFirstDeparture({}, TODAY), { ok: true, value: null });
});

test("readFirstDeparture: có ngày đi, số chỗ trống dùng mặc định", () => {
  assert.deepEqual(
    readFirstDeparture(
      { departureDate: " 2026-12-20 ", returnDate: "", capacityTotal: "" },
      TODAY,
    ),
    {
      ok: true,
      value: {
        departureDate: "2026-12-20",
        returnDate: null,
        capacityTotal: DEFAULT_FIRST_DEPARTURE_CAPACITY,
      },
    },
  );
});

test("readFirstDeparture: đọc đúng ngày về và số chỗ", () => {
  assert.deepEqual(
    readFirstDeparture(
      {
        departureDate: "2026-12-20",
        returnDate: "2026-12-23",
        capacityTotal: "30",
      },
      TODAY,
    ),
    {
      ok: true,
      value: {
        departureDate: "2026-12-20",
        returnDate: "2026-12-23",
        capacityTotal: 30,
      },
    },
  );
});

test("readFirstDeparture: thiếu ngày đi nhưng có dữ liệu khác thì báo lỗi", () => {
  for (const values of [
    { departureDate: "", returnDate: "2026-12-23" },
    { departureDate: "", capacityTotal: "20" },
  ]) {
    const result = readFirstDeparture(values, TODAY);
    assert.equal(result.ok, false);
  }
});

test("readFirstDeparture: ngày đi không hợp lệ hoặc ở quá khứ", () => {
  for (const departureDate of ["2026-02-31", "20-12-2026", "2026-12-11"]) {
    const result = readFirstDeparture({ departureDate }, TODAY);
    assert.equal(result.ok, false, departureDate);
  }

  assert.deepEqual(
    readFirstDeparture({ departureDate: TODAY }, TODAY),
    {
      ok: true,
      value: {
        departureDate: TODAY,
        returnDate: null,
        capacityTotal: DEFAULT_FIRST_DEPARTURE_CAPACITY,
      },
    },
    "khởi hành hôm nay vẫn hợp lệ",
  );
});

test("readFirstDeparture: ngày về phải hợp lệ và không trước ngày đi", () => {
  for (const returnDate of ["2026-02-31", "2026-12-19"]) {
    const result = readFirstDeparture(
      { departureDate: "2026-12-20", returnDate },
      TODAY,
    );
    assert.equal(result.ok, false, returnDate);
  }

  const sameDay = readFirstDeparture(
    { departureDate: "2026-12-20", returnDate: "2026-12-20" },
    TODAY,
  );
  assert.equal(sameDay.ok, true);
});

test("readFirstDeparture: số chỗ phải là số nguyên 1–200", () => {
  for (const capacityTotal of ["0", "201", "1.5", "abc", "-1"]) {
    const result = readFirstDeparture(
      { departureDate: "2026-12-20", capacityTotal },
      TODAY,
    );
    assert.equal(result.ok, false, capacityTotal);
  }

  const one = readFirstDeparture(
    { departureDate: "2026-12-20", capacityTotal: "1" },
    TODAY,
  );
  assert.equal(one.ok, true);

  const max = readFirstDeparture(
    { departureDate: "2026-12-20", capacityTotal: "200" },
    TODAY,
  );
  assert.equal(max.ok, true);
});
