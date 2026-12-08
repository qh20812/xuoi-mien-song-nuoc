/**
 * Đánh giá public: chỉ đánh giá đã duyệt mới lộ ra ngoài, và điểm trung bình
 * của tour được cập nhật khi admin duyệt/ẩn/xoá.
 *
 *   node --import tsx --test scripts/tests/reviews-public.test.mts
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";

const {
  cleanupTour,
  createTestAdmin,
  createTestTour,
} = await import("@/scripts/tests/helpers/factories");
const { default: prisma } = await import("@/lib/prisma");
const {
  queryApprovedReviewsForTour,
  queryApprovedReviewsForTourSlug,
  queryHomeReviews,
  querySiteRatingSummary,
  queryTourRatingSummary,
  queryTourRatingSummaryBySlug,
} = await import("@/server/reviews/reviews-query");
const { deleteReview, setReviewStatus } = await import(
  "@/server/reviews/admin-reviews"
);

let tourId = 0;
let tourSlug = "";
let adminId = 0;
let featuredId = 0;
let secondId = 0;

const PREFIX = `QA review public ${randomUUID().slice(0, 8)}`;

async function cleanup() {
  await prisma.review.deleteMany({ where: { authorName: { startsWith: PREFIX } } });
  if (tourId) await cleanupTour(prisma, tourId);
  if (adminId) {
    await prisma.adminAuditLog.deleteMany({ where: { adminId } });
    await prisma.adminUser.deleteMany({ where: { id: adminId } });
  }
}

before(async () => {
  await cleanup();

  const tour = await createTestTour(prisma);
  tourId = tour.id;
  tourSlug = tour.slug;

  const admin = await createTestAdmin(prisma);
  adminId = admin.id;

  const featured = await prisma.review.create({
    data: {
      tourId,
      authorName: `${PREFIX} A`,
      rating: 5,
      comment: "Chuyến đi rất đáng tiền.",
      status: "approved",
      isFeatured: true,
      approvedAt: new Date(),
      adminReply: "Cảm ơn bạn!",
    },
    select: { id: true },
  });
  featuredId = featured.id;

  const second = await prisma.review.create({
    data: {
      tourId,
      authorName: `${PREFIX} B`,
      rating: 3,
      comment: "Ổn nhưng hơi mệt.",
      status: "approved",
      approvedAt: new Date(),
    },
    select: { id: true },
  });
  secondId = second.id;

  await prisma.review.createMany({
    data: [
      {
        tourId,
        authorName: `${PREFIX} pending`,
        rating: 5,
        comment: "Chưa duyệt.",
        status: "pending",
      },
      {
        tourId,
        authorName: `${PREFIX} hidden`,
        rating: 1,
        comment: "Đang ẩn.",
        status: "hidden",
      },
      {
        tourId,
        authorName: `${PREFIX} rejected`,
        rating: 2,
        comment: "Bị từ chối.",
        status: "rejected",
      },
      {
        tourId: null,
        authorName: `${PREFIX} general`,
        rating: 4,
        comment: "Đánh giá chung.",
        status: "approved",
        approvedAt: new Date(),
      },
    ],
  });
});

after(async () => {
  await cleanup();
  await prisma.$disconnect();
});

test("chỉ đánh giá approved có nội dung mới lộ ra public", async () => {
  const rows = await queryApprovedReviewsForTour(tourId);
  assert.deepEqual(
    rows.map((row) => row.id),
    [featuredId, secondId],
    "đánh giá nổi bật đứng trước, đánh giá chưa duyệt/ẩn bị loại",
  );
  assert.equal(rows[0]!.adminReply, "Cảm ơn bạn!");
  assert.equal(rows[0]!.tourSlug, tourSlug);

  const bySlug = await queryApprovedReviewsForTourSlug(tourSlug);
  assert.deepEqual(bySlug.map((row) => row.id), [featuredId, secondId]);

  const home = await queryHomeReviews(50);
  const homeIds = home.map((row) => row.id);
  assert.ok(homeIds.includes(featuredId));
  assert.ok(homeIds.includes(secondId));
  assert.equal(homeIds.includes(0), false);
  assert.equal(
    home.some((row) => row.comment.includes("Chưa duyệt")),
    false,
  );
});

test("điểm trung bình tour cập nhật khi duyệt/ẩn/xoá", async () => {
  assert.deepEqual(await queryTourRatingSummary(tourId), {
    average: 4,
    count: 2,
  });
  assert.deepEqual(await queryTourRatingSummaryBySlug(tourSlug), {
    average: 4,
    count: 2,
  });

  await setReviewStatus(secondId, "hidden", adminId);
  assert.deepEqual(await queryTourRatingSummary(tourId), {
    average: 5,
    count: 1,
  });

  await setReviewStatus(secondId, "approved", adminId);
  assert.deepEqual(await queryTourRatingSummary(tourId), {
    average: 4,
    count: 2,
  });

  await deleteReview(featuredId, adminId);
  assert.deepEqual(await queryTourRatingSummary(tourId), {
    average: 3,
    count: 1,
  });

  const stored = await prisma.tour.findUniqueOrThrow({
    where: { id: tourId },
    select: { ratingAvg: true, ratingCount: true },
  });
  assert.equal(Number(stored.ratingAvg), 3);
  assert.equal(stored.ratingCount, 1);
});

test("điểm trung bình toàn site chỉ tính đánh giá approved", async () => {
  const summary = await querySiteRatingSummary();
  assert.ok(summary.count >= 2);
  assert.ok(summary.average > 0 && summary.average <= 5);
});
