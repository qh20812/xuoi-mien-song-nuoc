/**
 * CRUD chặng hành trình (journey_legs) cho admin (DB test).
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import type { JourneyLegInput } from "@/server/content/admin-journey";

const { createTestAdmin, uniqueSuffix } = await import(
  "@/scripts/tests/helpers/factories"
);
const { default: prisma } = await import("@/lib/prisma");
const { AppError } = await import("@/server/errors");
const { queryJourneyLegs } = await import("@/server/content/journey-query");
const {
  createJourneyLeg,
  deleteJourneyLeg,
  getAdminJourneyLeg,
  listAdminJourneyLegs,
  restoreDefaultJourneyLegs,
  updateJourneyLeg,
} = await import("@/server/content/admin-journey");

let prefix = "";
let adminId = 0;
let originalLegs: Array<{
  sortOrder: number;
  fromPlace: string;
  toPlace: string;
  title: string;
  description: string | null;
  durationText: string | null;
  distanceKm: number | null;
  foodNote: string | null;
  imageUrl: string | null;
}> = [];

async function cleanup() {
  if (prefix) {
    await prisma.journeyLeg.deleteMany({
      where: { title: { startsWith: prefix } },
    });
  }
  if (adminId) {
    await prisma.adminAuditLog.deleteMany({ where: { adminId } });
    await prisma.adminUser.deleteMany({ where: { id: adminId } });
  }
}

before(async () => {
  prefix = `QA Journey ${uniqueSuffix()}`;
  await cleanup();

  originalLegs = await prisma.journeyLeg.findMany({
    select: {
      sortOrder: true,
      fromPlace: true,
      toPlace: true,
      title: true,
      description: true,
      durationText: true,
      distanceKm: true,
      foodNote: true,
      imageUrl: true,
    },
  });

  const admin = await createTestAdmin(prisma);
  adminId = admin.id;
});

after(async () => {
  await cleanup();
  // Trả bảng journey về đúng trạng thái trước khi test (suite này xoá sạch
  // bảng để kiểm tra đường "nạp bộ mẫu").
  await prisma.journeyLeg.deleteMany({});
  if (originalLegs.length > 0) {
    await prisma.journeyLeg.createMany({ data: originalLegs });
  }
  await prisma.$disconnect();
});

function legInput(overrides: Partial<JourneyLegInput> = {}): JourneyLegInput {
  return {
    sortOrder: 900,
    fromPlace: `${prefix} — Sài Gòn`,
    toPlace: `${prefix} — Mỹ Tho`,
    title: `${prefix} — chặng thử`,
    description: "Mô tả chặng thử",
    durationText: "khoảng 2 giờ",
    distanceKm: 70,
    foodNote: "Hủ tiếu Mỹ Tho",
    ...overrides,
  };
}

test("admin: tạo chặng, ghi audit và public query thấy đúng thứ tự", async () => {
  const first = await createJourneyLeg(
    legInput({ sortOrder: 910, title: `${prefix} — chặng 2` }),
    adminId,
  );
  const second = await createJourneyLeg(
    legInput({ sortOrder: 905, title: `${prefix} — chặng 1` }),
    adminId,
  );

  assert.equal(first.sortOrder, 910);
  assert.equal(second.sortOrder, 905);
  assert.equal(second.distanceKm, 70);
  assert.equal(second.foodNote, "Hủ tiếu Mỹ Tho");

  const audit = await prisma.adminAuditLog.findFirst({
    where: {
      adminId,
      entity: "journey_leg",
      entityId: first.id,
      action: "journey.create",
    },
  });
  assert.ok(audit);

  const rows = await queryJourneyLegs();
  const ours = rows.filter((row) => row.title.startsWith(prefix));
  assert.deepEqual(
    ours.map((row) => row.title),
    [`${prefix} — chặng 1`, `${prefix} — chặng 2`],
  );
  assert.equal(ours[0]!.description, "Mô tả chặng thử");
});

test("admin: sửa chặng, ghi audit và cập nhật public query", async () => {
  const created = await createJourneyLeg(
    legInput({ sortOrder: 920, title: `${prefix} — sửa` }),
    adminId,
  );

  const updated = await updateJourneyLeg(
    created.id,
    legInput({
      sortOrder: 921,
      title: `${prefix} — đã sửa`,
      fromPlace: `${prefix} — Cần Thơ`,
      toPlace: `${prefix} — Cà Mau`,
      description: null,
      durationText: null,
      distanceKm: null,
      foodNote: null,
    }),
    adminId,
  );

  assert.equal(updated.title, `${prefix} — đã sửa`);
  assert.equal(updated.fromPlace, `${prefix} — Cần Thơ`);
  assert.equal(updated.description, null);
  assert.equal(updated.durationText, null);
  assert.equal(updated.distanceKm, null);
  assert.equal(updated.foodNote, null);

  const audit = await prisma.adminAuditLog.findFirst({
    where: {
      adminId,
      entity: "journey_leg",
      entityId: created.id,
      action: "journey.update",
    },
  });
  assert.ok(audit);

  const rows = await queryJourneyLegs();
  const row = rows.find((item) => item.title === updated.title);
  assert.ok(row);
  assert.equal(row.description, "");
});

test("admin: danh sách sắp theo sortOrder rồi id", async () => {
  const rows = await listAdminJourneyLegs();
  const ours = rows.filter((row) => row.title.startsWith(prefix));

  assert.ok(ours.length >= 3);
  const sorted = ours.every(
    (row, index) => index === 0 || ours[index - 1]!.sortOrder <= row.sortOrder,
  );
  assert.ok(sorted);
});

test("admin: xoá chặng, 404 và audit", async () => {
  const created = await createJourneyLeg(
    legInput({ sortOrder: 930, title: `${prefix} — xoá` }),
    adminId,
  );

  await deleteJourneyLeg(created.id, adminId);

  await assert.rejects(
    () => getAdminJourneyLeg(created.id),
    (error: unknown) =>
      error instanceof AppError && error.code === "JOURNEY_NOT_FOUND",
  );

  await assert.rejects(
    () => deleteJourneyLeg(created.id, adminId),
    (error: unknown) =>
      error instanceof AppError && error.code === "JOURNEY_NOT_FOUND",
  );

  const audit = await prisma.adminAuditLog.findFirst({
    where: {
      adminId,
      entity: "journey_leg",
      entityId: created.id,
      action: "journey.delete",
    },
  });
  assert.ok(audit);
});

test("admin: validate các biên", async () => {
  const cases: Array<Partial<JourneyLegInput>> = [
    { fromPlace: "" },
    { fromPlace: "x".repeat(121) },
    { toPlace: "" },
    { title: "A" },
    { title: "x".repeat(201) },
    { sortOrder: -1 },
    { sortOrder: 1000 },
    { sortOrder: 1.5 },
    { distanceKm: -1 },
    { distanceKm: 10_000 },
    { distanceKm: 1.5 },
    { foodNote: "x".repeat(501) },
  ];

  for (const [index, overrides] of cases.entries()) {
    await assert.rejects(
      () =>
        createJourneyLeg(
          legInput({
            ...overrides,
            title: overrides.title ?? `${prefix} — bad ${index}`,
          }),
          adminId,
        ),
      (error: unknown) =>
        error instanceof AppError && error.code === "INVALID_JOURNEY",
      `case ${index}`,
    );
  }
});

test("admin: update 404", async () => {
  await assert.rejects(
    () =>
      updateJourneyLeg(
        999_999_999,
        legInput({ title: `${prefix} — 404` }),
        adminId,
      ),
    (error: unknown) =>
      error instanceof AppError && error.code === "JOURNEY_NOT_FOUND",
  );
});

test("admin: nạp bộ chặng mẫu khi bảng trống", async () => {
  await prisma.journeyLeg.deleteMany({});

  const count = await restoreDefaultJourneyLegs(adminId);
  assert.equal(count, 4);

  const rows = await listAdminJourneyLegs();
  assert.equal(rows.length, 4);
  assert.deepEqual(
    rows.map((row) => row.sortOrder),
    [1, 2, 3, 4],
  );
  assert.equal(rows[0]!.fromPlace, "TP. Cà Mau");
  assert.equal(rows[3]!.toPlace, "Đất Mũi Cà Mau");

  const audit = await prisma.adminAuditLog.findFirst({
    where: {
      adminId,
      entity: "journey_leg",
      action: "journey.restore",
    },
  });
  assert.ok(audit);
});

test("admin: không nạp bộ mẫu khi bảng đã có chặng", async () => {
  await assert.rejects(
    () => restoreDefaultJourneyLegs(adminId),
    (error: unknown) =>
      error instanceof AppError && error.code === "JOURNEY_NOT_EMPTY",
  );
});
