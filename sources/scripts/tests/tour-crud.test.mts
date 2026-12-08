/**
 * CRUD tour ở admin: tạo, xoá, chặn xoá khi còn dữ liệu liên quan.
 *
 *   node --import tsx --test scripts/tests/tour-crud.test.mts
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";
import type { TourCreateInput } from "@/server/catalog/admin-tours";

const {
  cleanupTour,
  createTestAdmin,
  createTestDeparture,
  createTestOrder,
  uniqueSuffix,
} = await import("@/scripts/tests/helpers/factories");
const { default: prisma } = await import("@/lib/prisma");
const {
  createTour,
  deleteTour,
  getAdminTour,
  setTourStatus,
} = await import("@/server/catalog/admin-tours");
const { listAdminTours } = await import("@/server/catalog/admin-departures");
const { queryPublicTourBySlug: getPublicTourBySlug } = await import(
  "@/server/catalog/tours-query"
);

let adminId = 0;
const liveTourIds: number[] = [];

async function cleanup() {
  for (const id of [...liveTourIds]) {
    const exists = await prisma.tour.findUnique({ where: { id }, select: { id: true } });
    if (exists) await cleanupTour(prisma, id);
  }
  liveTourIds.length = 0;
  if (adminId) {
    await prisma.adminAuditLog.deleteMany({ where: { adminId } });
    await prisma.adminUser.deleteMany({ where: { id: adminId } });
  }
}

before(async () => {
  await cleanup();
  const admin = await createTestAdmin(prisma);
  adminId = admin.id;
});

after(async () => {
  await cleanup();
  await prisma.$disconnect();
});

function tourInput(overrides: Partial<TourCreateInput> = {}): TourCreateInput {
  const suffix = randomUUID().slice(0, 8);
  return {
    code: `QA-${suffix}`.toUpperCase(),
    slug: `qa-tour-${suffix}`,
    name: `QA Tour CRUD ${suffix}`,
    tagline: "Tagline QA",
    summary: "Tóm tắt QA",
    description: "Mô tả QA",
    durationDays: 3,
    durationNights: 2,
    basePriceAdult: 2_990_000,
    basePriceChild: 1_990_000,
    childAgeNote: "Trẻ em 5–10 tuổi",
    cancellationPolicy: "Huỷ trước 3 ngày",
    packingNotes: "Mang giày bám tốt",
    coverImageUrl: "/images/23-xuong-may-tren-kenh-phu-sa.webp",
    highlights: ["Chợ nổi", "Rừng tràm"],
    includes: ["Xe", "Khách sạn"],
    excludes: ["VAT"],
    gallery: [
      { url: "/images/47-du-khach-ghe-may-hoang-hon.webp", alt: "Hoàng hôn" },
    ],
    ogImageUrl: "/images/23-xuong-may-tren-kenh-phu-sa.webp",
    seoTitle: "SEO QA",
    seoDescription: "Mô tả SEO QA",
    isFeatured: false,
    sortOrder: 50,
    status: "draft",
    ...overrides,
  };
}

test("tạo tour: lưu DB, audit, list admin và ẩn khỏi public khi draft", async () => {
  const input = tourInput();
  const created = await createTour(input, adminId);
  liveTourIds.push(created.id);

  assert.equal(created.code, input.code);
  assert.equal(created.slug, input.slug);
  assert.equal(created.status, "draft");
  assert.equal(created.departureCount, 0);
  assert.equal(created.orderCount, 0);
  assert.equal(created.reviewCount, 0);
  assert.deepEqual(created.highlights, ["Chợ nổi", "Rừng tràm"]);
  assert.deepEqual(created.includes, ["Xe", "Khách sạn"]);
  assert.deepEqual(created.excludes, ["VAT"]);
  assert.equal(created.gallery[0]?.alt, "Hoàng hôn");
  assert.equal(created.ogImageUrl, "/images/23-xuong-may-tren-kenh-phu-sa.webp");

  const audit = await prisma.adminAuditLog.findFirst({
    where: {
      adminId,
      entity: "tour",
      entityId: created.id,
      action: "tour.create",
    },
  });
  assert.ok(audit);

  const adminList = await listAdminTours();
  assert.ok(adminList.some((tour) => tour.id === created.id));
  assert.equal(await getPublicTourBySlug(input.slug), null);

  await setTourStatus(input.slug, "published", adminId);
  const publicTour = await getPublicTourBySlug(input.slug);
  assert.ok(publicTour);
  assert.deepEqual(publicTour.highlights, ["Chợ nổi", "Rừng tràm"]);
  assert.equal(publicTour.gallery[0]?.src, "/images/47-du-khach-ghe-may-hoang-hon.webp");
  assert.equal(publicTour.ogImage?.src, "/images/23-xuong-may-tren-kenh-phu-sa.webp");
});

test("tạo tour: bỏ trống giá trẻ em thì lưu 0 (miễn phí)", async () => {
  const input = tourInput();
  delete input.basePriceChild;
  const created = await createTour(input, adminId);
  liveTourIds.push(created.id);

  assert.equal(created.basePriceChild, 0);

  await setTourStatus(input.slug, "published", adminId);
  const publicTour = await getPublicTourBySlug(input.slug);
  assert.equal(publicTour?.priceChild, 0);
});

test("tạo tour: trùng mã/slug, mã sai, slug sai và giá âm bị chặn", async () => {
  const first = await createTour(tourInput(), adminId);
  liveTourIds.push(first.id);

  await assert.rejects(
    () => createTour(tourInput({ code: first.code }), adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "TOUR_CODE_TAKEN" && error.status === 409,
  );

  await assert.rejects(
    () => createTour(tourInput({ slug: first.slug }), adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "TOUR_SLUG_TAKEN" && error.status === 409,
  );

  for (const overrides of [
    { code: "bad code" },
    { slug: "Bad Slug" },
    { name: "A" },
    { durationDays: 0 },
    { basePriceAdult: -1 },
  ] satisfies Array<Partial<TourCreateInput>>) {
    await assert.rejects(
      () => createTour(tourInput(overrides), adminId),
      (error: { code?: string; status?: number }) =>
        error.code === "INVALID_TOUR" && error.status === 400,
    );
  }
});

test("xoá tour sạch: xoá DB + audit; xoá lại trả 404", async () => {
  const created = await createTour(tourInput(), adminId);
  liveTourIds.push(created.id);

  await deleteTour(created.slug, adminId);
  liveTourIds.splice(liveTourIds.indexOf(created.id), 1);

  await assert.rejects(
    () => getAdminTour(created.slug),
    (error: { code?: string; status?: number }) =>
      error.code === "TOUR_NOT_FOUND" && error.status === 404,
  );
  await assert.rejects(
    () => deleteTour(created.slug, adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "TOUR_NOT_FOUND" && error.status === 404,
  );

  const audit = await prisma.adminAuditLog.findFirst({
    where: {
      adminId,
      entity: "tour",
      entityId: created.id,
      action: "tour.delete",
    },
  });
  assert.ok(audit);
});

test("không xoá tour còn chuyến hoặc đơn hoặc đánh giá", async () => {
  const withDeparture = await createTour(tourInput(), adminId);
  liveTourIds.push(withDeparture.id);
  await createTestDeparture(prisma, withDeparture.id, { daysFromToday: 15 });

  await assert.rejects(
    () => deleteTour(withDeparture.slug, adminId),
    (error: { code?: string; status?: number; details?: unknown }) =>
      error.code === "TOUR_HAS_DEPENDENCIES" && error.status === 409,
  );

  const withOrder = await createTour(tourInput(), adminId);
  liveTourIds.push(withOrder.id);
  const departure = await createTestDeparture(prisma, withOrder.id, {
    daysFromToday: 16,
  });
  await createTestOrder(prisma, { departureId: departure.id });

  await assert.rejects(
    () => deleteTour(withOrder.slug, adminId),
    (error: { code?: string }) => error.code === "TOUR_HAS_DEPENDENCIES",
  );

  const withReview = await createTour(tourInput(), adminId);
  liveTourIds.push(withReview.id);
  await prisma.review.create({
    data: {
      tourId: withReview.id,
      authorName: `QA review ${uniqueSuffix()}`,
      rating: 5,
      comment: "Đánh giá QA",
    },
  });

  await assert.rejects(
    () => deleteTour(withReview.slug, adminId),
    (error: { code?: string }) => error.code === "TOUR_HAS_DEPENDENCIES",
  );

  // Dọn thủ công vì tour còn dữ liệu liên quan.
  for (const id of [withDeparture.id, withOrder.id, withReview.id]) {
    await cleanupTour(prisma, id);
  }
  liveTourIds.length = 0;
});

test("slug không tồn tại trả 404 khi xoá", async () => {
  await assert.rejects(
    () => deleteTour(`khong-ton-tai-${uniqueSuffix()}`, adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "TOUR_NOT_FOUND" && error.status === 404,
  );
});
