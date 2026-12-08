/**
 * Tour public đọc MySQL: list/detail/summary/slug chỉ trả tour published và map
 * đủ gallery, lịch trình, highlights, includes/excludes, SEO.
 *
 *   node --import tsx --test scripts/tests/public-tours.test.mts
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { after, before, test } from "node:test";

const {
  cleanupTour,
  createTestDeparture,
  createTestTour,
  uniqueSuffix,
} = await import("@/scripts/tests/helpers/factories");
const { default: prisma } = await import("@/lib/prisma");
const {
  queryPublicTourBySlug,
  queryPublicTourDetails,
  queryPublicTourSlugs,
  queryPublicTourSummaries,
  queryPublicTours,
} = await import("@/server/catalog/tours-query");

let publishedId = 0;
let draftId = 0;
let archivedId = 0;
let publishedSlug = "";
let draftSlug = "";
let archivedSlug = "";

const IMAGE = "/images/23-xuong-may-tren-kenh-phu-sa.webp";
const GALLERY = "/images/47-du-khach-ghe-may-hoang-hon.webp";

async function cleanup() {
  for (const id of [publishedId, draftId, archivedId]) {
    if (id) await cleanupTour(prisma, id);
  }
}

before(async () => {
  await cleanup();

  const suffix = uniqueSuffix();
  const published = await createTestTour(prisma, {
    name: `QA Tour public ${suffix}`,
    code: `QA-PUB-${suffix}`.slice(0, 20),
    slug: `qa-tour-public-${suffix}`,
    status: "published",
    coverImageUrl: IMAGE,
    highlights: ["Chợ nổi", "Rừng tràm"],
    includes: ["Xe", "Khách sạn"],
    excludes: ["VAT"],
    gallery: [{ url: GALLERY, alt: "Hoàng hôn" }],
    seoTitle: "SEO tour QA",
    seoDescription: "Mô tả SEO tour QA",
    ogImageUrl: IMAGE,
  });
  publishedId = published.id;
  publishedSlug = published.slug;

  await prisma.tourItineraryDay.create({
    data: {
      tourId: publishedId,
      dayNumber: 1,
      title: "Ngày đầu",
      meals: { breakfast: "Tự túc", lunch: "Hủ tiếu", dinner: "Lẩu mắm" },
      hotel: "Khách sạn QA",
      items: {
        create: [
          {
            slot: "morning",
            title: "Đón khách",
            content: "Khởi hành sớm.",
            sortOrder: 0,
          },
          {
            slot: "evening",
            title: "Dạo chợ đêm",
            content: "Tự do.",
            sortOrder: 1,
          },
        ],
      },
    },
  });

  const departure = await createTestDeparture(prisma, publishedId, {
    daysFromToday: 12,
    capacityTotal: 20,
    priceAdult: 3_990_000,
  });

  assert.ok(departure.id > 0);

  const draft = await createTestTour(prisma, {
    name: `QA Tour draft ${suffix}`,
    code: `QA-DRAFT-${suffix}`.slice(0, 20),
    slug: `qa-tour-draft-${suffix}`,
    status: "draft",
  });
  draftId = draft.id;
  draftSlug = draft.slug;

  const archived = await createTestTour(prisma, {
    name: `QA Tour archived ${suffix}`,
    code: `QA-ARCH-${suffix}`.slice(0, 20),
    slug: `qa-tour-archived-${suffix}`,
    status: "archived",
  });
  archivedId = archived.id;
  archivedSlug = archived.slug;
});

after(async () => {
  await cleanup();
  await prisma.$disconnect();
});

test("list public: chỉ published, map giá/chỗ/ảnh/highlights", async () => {
  const tours = await queryPublicTours();
  const ours = tours.find((tour) => tour.slug === publishedSlug);

  assert.ok(ours, "tour published phải có trong list");
  assert.equal(ours.priceFrom, 3_990_000);
  assert.equal(ours.image.src, IMAGE);
  assert.deepEqual(ours.highlights, ["Chợ nổi", "Rừng tràm"]);
  assert.ok(ours.nextDeparture, "phải có chuyến gần nhất");
  assert.equal(ours.nextDeparture?.seatsRemaining, 20);

  assert.equal(tours.some((tour) => tour.slug === draftSlug), false);
  assert.equal(tours.some((tour) => tour.slug === archivedSlug), false);
});

test("detail public: map đủ nội dung, gallery, lịch trình, SEO", async () => {
  const tour = await queryPublicTourBySlug(publishedSlug);
  assert.ok(tour);

  assert.equal(tour.name.startsWith("QA Tour public"), true);
  assert.deepEqual(tour.highlights, ["Chợ nổi", "Rừng tràm"]);
  assert.deepEqual(tour.includes, ["Xe", "Khách sạn"]);
  assert.deepEqual(tour.excludes, ["VAT"]);
  assert.equal(tour.coverImage.src, IMAGE);
  assert.equal(tour.gallery[0]?.src, GALLERY);
  assert.equal(tour.gallery[0]?.alt, "Hoàng hôn");
  assert.equal(tour.seoTitle, "SEO tour QA");
  assert.equal(tour.seoDescription, "Mô tả SEO tour QA");
  assert.equal(tour.ogImage?.src, IMAGE);

  assert.equal(tour.itineraryDays.length, 1);
  assert.equal(tour.itineraryDays[0]!.title, "Ngày đầu");
  assert.equal(tour.itineraryDays[0]!.meals.lunch, "Hủ tiếu");
  assert.deepEqual(
    tour.itineraryDays[0]!.items.map((item) => item.slot),
    ["morning", "evening"],
  );

  assert.equal(tour.departures.length, 1);
  assert.equal(tour.departures[0]!.priceAdult, 3_990_000);

  assert.equal(await queryPublicTourBySlug(draftSlug), null);
  assert.equal(await queryPublicTourBySlug(archivedSlug), null);
  assert.equal(await queryPublicTourBySlug("khong-ton-tai"), null);
});

test("details/summaries/slugs: chỉ gồm tour published", async () => {
  const details = await queryPublicTourDetails();
  assert.ok(details.some((tour) => tour.slug === publishedSlug));
  assert.equal(details.some((tour) => tour.slug === draftSlug), false);

  const summaries = await queryPublicTourSummaries();
  const summary = summaries.find((tour) => tour.slug === publishedSlug);
  assert.ok(summary);
  assert.equal(summary.priceAdult, 3_990_000);
  assert.equal(summary.departures.length, 1);

  const slugs = await queryPublicTourSlugs();
  assert.ok(slugs.includes(publishedSlug));
  assert.equal(slugs.includes(draftSlug), false);
  assert.equal(slugs.includes(archivedSlug), false);
});
