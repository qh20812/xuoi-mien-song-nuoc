import assert from "node:assert/strict";
import { test } from "node:test";
import {
  cuisineRowLayout,
  type CuisineRowItem,
} from "@/lib/cuisines/layout";

/** Gom layout thành từng hàng dựa trên tổng span = 12. */
function rowsFor(total: number): CuisineRowItem[][] {
  const rows: CuisineRowItem[][] = [];
  let current: CuisineRowItem[] = [];
  let sum = 0;

  for (const item of cuisineRowLayout(total)) {
    current.push(item);
    sum += item.span;
    if (sum === 12) {
      rows.push(current);
      current = [];
      sum = 0;
    }
  }

  return rows;
}

test("0 hoặc 1 card thì không xếp lưới", () => {
  assert.deepEqual(cuisineRowLayout(0), []);
  assert.deepEqual(cuisineRowLayout(1), []);
});

test("2 card xếp 7 + 5", () => {
  assert.deepEqual(cuisineRowLayout(2), [
    { span: 7, variant: "wide" },
    { span: 5, variant: "compact" },
  ]);
});

test("3 card xếp 4 + 4 + 4, không có card full hàng", () => {
  assert.deepEqual(cuisineRowLayout(3), [
    { span: 4, variant: "compact" },
    { span: 4, variant: "compact" },
    { span: 4, variant: "compact" },
  ]);
});

test("4 card xen kẽ 7/5 rồi 5/7", () => {
  assert.deepEqual(cuisineRowLayout(4), [
    { span: 7, variant: "wide" },
    { span: 5, variant: "compact" },
    { span: 5, variant: "compact" },
    { span: 7, variant: "wide" },
  ]);
});

test("5 card: một hàng 7/5 và một hàng 4/4/4", () => {
  assert.deepEqual(cuisineRowLayout(5), [
    { span: 7, variant: "wide" },
    { span: 5, variant: "compact" },
    { span: 4, variant: "compact" },
    { span: 4, variant: "compact" },
    { span: 4, variant: "compact" },
  ]);
});

test("mọi tổng từ 2 đến 12 đều lấp đầy hàng", () => {
  for (let total = 2; total <= 12; total += 1) {
    const layout = cuisineRowLayout(total);
    assert.equal(layout.length, total, `tổng ${total} phải đủ card`);

    const rows = rowsFor(total);
    assert.ok(rows.length > 0, `tổng ${total} phải có ít nhất một hàng`);

    for (const row of rows) {
      const sum = row.reduce((acc, item) => acc + item.span, 0);
      assert.equal(sum, 12, `tổng ${total}: hàng phải đủ 12 cột`);
      assert.ok(row.length >= 2, `tổng ${total}: không card nào chiếm cả hàng`);
      assert.ok(
        row.every((item) => item.span < 12),
        `tổng ${total}: không dùng span 12`,
      );
    }
  }
});
