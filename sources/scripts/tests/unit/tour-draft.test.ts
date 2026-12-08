import assert from "node:assert/strict";
import { test } from "node:test";
import {
  clearTourDraft,
  formDataToValues,
  makeTourDraftKey,
  readTourDraft,
  sameValues,
  writeTourDraft,
  type DraftStorage,
  type TourDraft,
} from "@/lib/admin/tour-draft";

function fakeStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  const storage: DraftStorage & { data: Map<string, string> } = {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
  return storage;
}

function draft(values: Record<string, string>, base?: Record<string, string>): TourDraft {
  return {
    version: 1,
    savedAt: "2026-12-09T10:00:00.000Z",
    ...(base ? { base } : {}),
    values,
  };
}

test("tạo key draft theo admin, mode và slug", () => {
  assert.equal(makeTourDraftKey("create", 7), "xmsn:tour-draft:new:7");
  assert.equal(
    makeTourDraftKey("edit", 7, "tour-mien-tay"),
    "xmsn:tour-draft:edit:7:tour-mien-tay",
  );
  assert.equal(
    makeTourDraftKey("edit", 7),
    "xmsn:tour-draft:edit:7:unknown",
  );
});

test("chuyển FormData thành object string, bỏ File", () => {
  const data = new FormData();
  data.set("name", "Tour Cà Mau");
  data.set("durationDays", "4");
  data.set("isFeatured", "on");
  data.set("file", new Blob(["x"]), "x.txt");

  assert.deepEqual(formDataToValues(data), {
    name: "Tour Cà Mau",
    durationDays: "4",
    isFeatured: "on",
  });
});

test("sameValues so sánh không phụ thuộc thứ tự key và coi thiếu = rỗng", () => {
  assert.equal(sameValues({ a: "1", b: "2" }, { b: "2", a: "1" }), true);
  assert.equal(sameValues({ a: "" }, {}), true);
  assert.equal(sameValues({ a: "1" }, { a: "2" }), false);
  assert.equal(sameValues({ a: "1" }, { a: "1", b: "" }), true);
});

test("đọc, ghi và xoá draft qua storage", () => {
  const storage = fakeStorage();
  const key = makeTourDraftKey("create", 1);
  const value = draft({ name: "Tour mới" }, { name: "" });

  assert.equal(writeTourDraft(key, value, storage), true);
  assert.deepEqual(readTourDraft(key, storage), value);

  clearTourDraft(key, storage);
  assert.equal(readTourDraft(key, storage), null);
});

test("draft JSON hỏng hoặc sai version bị xoá", () => {
  const badJson = fakeStorage({ key: "{not-json" });
  assert.equal(readTourDraft("key", badJson), null);
  assert.equal(badJson.data.has("key"), false);

  const badVersion = fakeStorage({
    key: JSON.stringify({ version: 2, savedAt: "x", values: {} }),
  });
  assert.equal(readTourDraft("key", badVersion), null);
  assert.equal(badVersion.data.has("key"), false);
});

test("write trả false khi storage bị chặn", () => {
  const blocked: DraftStorage = {
    getItem: () => null,
    setItem: () => {
      throw new Error("quota");
    },
    removeItem: () => {},
  };

  assert.equal(
    writeTourDraft("key", draft({ name: "x" }), blocked),
    false,
  );
  assert.equal(readTourDraft("key", null), null);
  assert.doesNotThrow(() => clearTourDraft("key", blocked));
});
