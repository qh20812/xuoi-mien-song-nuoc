import assert from "node:assert/strict";
import { test } from "node:test";
import {
  tourCatalogLayout,
  type TourCatalogLayout,
} from "@/lib/tours/catalog-layout";

function layouts(total: number): TourCatalogLayout[] {
  return Array.from({ length: total }, (_, index) =>
    tourCatalogLayout(index, total),
  );
}

test("một card phụ chiếm toàn bộ 12 cột", () => {
  assert.deepEqual(layouts(1), ["full"]);
});

test("hai card phụ xếp cặp 7/5", () => {
  assert.deepEqual(layouts(2), ["wide", "compact"]);
});

test("số lẻ: card cuối full width", () => {
  assert.deepEqual(layouts(3), ["wide", "compact", "full"]);
  assert.deepEqual(layouts(5), ["wide", "compact", "wide", "compact", "full"]);
});

test("số chẵn: lặp lại cặp 7/5, không có card full", () => {
  assert.deepEqual(layouts(4), ["wide", "compact", "wide", "compact"]);
  assert.deepEqual(layouts(6), [
    "wide",
    "compact",
    "wide",
    "compact",
    "wide",
    "compact",
  ]);
});
