/**
 * Ma trận CRUD toàn module (DB test).
 *
 *   node --import tsx --test scripts/tests/crud-matrix.test.mts
 *
 * Bổ sung các nhánh mà suite theo domain chưa chạm:
 * - media: lọc theo loại, chuẩn hoá tags, validate loại/URL ở tầng service,
 *   chặn xoá khi ảnh đang là ảnh bìa bài viết;
 * - đánh giá: danh sách/lọc, duyệt → ẩn (approvedAt), nổi bật, phản hồi, 404;
 * - hộp thư: tìm theo nội dung, phân trang, no-op trạng thái, 404;
 * - tài khoản: các nhánh 404 của cập nhật/đặt lại mật khẩu/xoá;
 * - đơn: 404 khi xem/chuyển trạng thái, chặn chuyển sai và idempotent;
 * - chuyến: trùng ngày khi sửa, ngày không tồn tại, sức chứa vượt trần.
 *
 * Yêu cầu: TEST_DATABASE_URL trong .env, đã migrate + seed DB test.
 * Mọi dữ liệu do suite tạo đều mang tiền tố `QA CRUD` / `qa-crud-` và được dọn
 * trong `after`; không đụng dữ liệu seed.
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";

const { default: prisma } = await import("@/lib/prisma");
const {
  cleanupTour,
  createTestAdmin,
  createTestDeparture,
  createTestOrder,
  createTestTour,
  uniqueSuffix,
} = await import("@/scripts/tests/helpers/factories");

const { createMedia, deleteMedia, listAdminMedia, listMediaImages, listMediaImageUrls, updateMedia } =
  await import("@/server/media/admin-media");
const {
  deleteReview,
  listAdminReviews,
  setReviewFeatured,
  setReviewReply,
  setReviewStatus,
  countReviewsByStatus,
} = await import("@/server/reviews/admin-reviews");
const {
  deleteContactMessage,
  listAdminContactMessages,
  setContactMessageStatus,
} = await import("@/server/contact/admin-messages");
const {
  createAdminUser,
  deleteAdminUser,
  resetAdminPassword,
  updateAdminUser,
  isAdminRole,
} = await import("@/server/auth/admin-users");
const {
  getAdminOrderById,
  updateOrderByAdmin,
} = await import("@/server/booking/admin-update-order");
const {
  createDeparture,
  deleteDeparture,
  updateDeparture,
} = await import("@/server/catalog/admin-departures");
const { addDaysToDateString, todayVN } = await import("@/lib/time");
const { queryJourneyLegs } = await import("@/server/content/journey-query");

const PREFIX = "qa-crud-";
const MARKER = "QA CRUD";
const PHONE_PREFIX = "0911900";

let adminId = 0;
let tourId = 0;
let departureId = 0;

const extraAdminIds: number[] = [];

async function cleanup() {
  await prisma.post.deleteMany({ where: { slug: { startsWith: PREFIX } } });
  await prisma.media.deleteMany({ where: { title: { startsWith: MARKER } } });
  await prisma.review.deleteMany({ where: { authorName: { startsWith: MARKER } } });
  await prisma.contactMessage.deleteMany({
    where: { phone: { startsWith: PHONE_PREFIX } },
  });
  await prisma.adminUser.deleteMany({ where: { email: { endsWith: "@crud-qa.test" } } });

  const staleTours = await prisma.tour.findMany({
    where: {
      name: { startsWith: MARKER },
      ...(tourId ? { id: { not: tourId } } : {}),
    },
    select: { id: true },
  });
  for (const tour of staleTours) await cleanupTour(prisma, tour.id);

  await prisma.adminAuditLog.deleteMany({
    where: { adminId: { in: [adminId, ...extraAdminIds].filter(Boolean) } },
  });
}

function mediaInput(overrides: Record<string, unknown> = {}) {
  return {
    type: "image" as const,
    url: `/images/${PREFIX}${randomUUID().slice(0, 8)}.webp`,
    title: `QA CRUD ảnh ${randomUUID().slice(0, 6)}`,
    alt: "Ảnh kiểm thử",
    tags: ["qa"],
    sortOrder: 1,
    isActive: true,
    ...overrides,
  };
}

before(async () => {
  await cleanup();

  const admin = await createTestAdmin(prisma);
  adminId = admin.id;

  const tour = await createTestTour(prisma, {
    name: `${MARKER} tour`,
    code: `QA-${uniqueSuffix()}`,
  });
  tourId = tour.id;

  const departure = await createTestDeparture(prisma, tourId, {
    daysFromToday: 20,
    capacityTotal: 10,
  });
  departureId = departure.id;
});

after(async () => {
  await cleanup();
  if (tourId) await cleanupTour(prisma, tourId);
  if (adminId) {
    await prisma.adminAuditLog.deleteMany({ where: { adminId } });
    await prisma.adminUser.deleteMany({ where: { id: adminId } });
  }
  await prisma.$disconnect();
});

test("media: tạo/sửa/xoá, chuẩn hoá tags và validate loại + URL", async () => {
  const url = `/images/${PREFIX}${randomUUID().slice(0, 8)}.webp`;
  const created = await createMedia(
    mediaInput({
      url,
      title: "  QA CRUD ảnh  ",
      tags: [" qa ", "qa", "", "   ", "du lịch"],
    }),
    adminId,
  );

  assert.equal(created.title, "QA CRUD ảnh");
  assert.deepEqual(created.tags, ["qa", "du lịch"], "tags phải trim + bỏ rỗng + khử trùng");

  const byType = await listAdminMedia({ type: "image" });
  assert.ok(byType.some((row) => row.id === created.id));

  const urls = await listMediaImageUrls();
  assert.ok(urls.includes(url), "ảnh đang dùng phải có trong datalist ảnh bìa");

  const library = await listMediaImages();
  const libraryItem = library.find((item) => item.url === url);
  assert.equal(libraryItem?.title, "QA CRUD ảnh");
  assert.equal(libraryItem?.thumbnailUrl, null, "media nhập tay không có thumbnail");

  const updated = await updateMedia(
    created.id,
    mediaInput({ url, title: "QA CRUD sửa", tags: [" mới "], isActive: false }),
    adminId,
  );
  assert.equal(updated.title, "QA CRUD sửa");
  assert.deepEqual(updated.tags, ["mới"]);
  assert.equal(updated.isActive, false);
  assert.equal(
    (await listMediaImageUrls()).includes(url),
    false,
    "ảnh đã tắt không được gợi ý làm ảnh bìa",
  );
  assert.equal(
    (await listMediaImages()).some((item) => item.url === url),
    false,
    "ảnh đã tắt không xuất hiện trong picker",
  );

  await assert.rejects(
    () => createMedia(mediaInput({ type: "video" as never }), adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "MEDIA_INVALID_TYPE" && error.status === 400,
  );
  await assert.rejects(
    () => updateMedia(created.id, mediaInput({ url, type: "video" as never }), adminId),
    (error: { code?: string }) => error.code === "MEDIA_INVALID_TYPE",
  );
  await assert.rejects(
    () => createMedia(mediaInput({ url: "https://example.com/a.jpg" }), adminId),
    (error: { code?: string }) => error.code === "MEDIA_INVALID_URL",
  );

  await deleteMedia(created.id, adminId);
  assert.equal(await prisma.media.count({ where: { id: created.id } }), 0);
  await assert.rejects(
    () => deleteMedia(created.id, adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "MEDIA_NOT_FOUND" && error.status === 404,
  );
});

test("media: kẹp sortOrder về khoảng 0–9999", async () => {
  const low = await createMedia(mediaInput({ sortOrder: -5 }), adminId);
  const high = await createMedia(mediaInput({ sortOrder: 99_999 }), adminId);

  assert.equal(low.sortOrder, 0);
  assert.equal(high.sortOrder, 9999);

  await deleteMedia(low.id, adminId);
  await deleteMedia(high.id, adminId);
});

test("media: chặn xoá khi ảnh đang là ảnh bìa bài viết", async () => {
  const media = await createMedia(mediaInput(), adminId);
  const post = await prisma.post.create({
    data: {
      slug: `${PREFIX}${randomUUID().slice(0, 10)}`,
      title: "QA CRUD bài viết dùng ảnh",
      coverImageUrl: media.url,
      status: "published",
      publishedAt: new Date(),
    },
    select: { id: true },
  });

  await assert.rejects(
    () => deleteMedia(media.id, adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "MEDIA_IN_USE" && error.status === 409,
  );

  await prisma.post.update({ where: { id: post.id }, data: { coverImageUrl: null } });
  await deleteMedia(media.id, adminId);
  assert.equal(await prisma.media.count({ where: { id: media.id } }), 0);
});

test("đánh giá: duyệt/ẩn/nổi bật/phản hồi, audit và 404", async () => {
  const review = await prisma.review.create({
    data: {
      tourId,
      authorName: `${MARKER} reviewer`,
      rating: 4,
      comment: "Chuyến đi ổn.",
    },
    select: { id: true },
  });

  const pending = await listAdminReviews({ status: "pending", pageSize: 999 });
  assert.ok(pending.pagination.pageSize <= 100, "pageSize phải bị kẹp");
  assert.ok(pending.reviews.some((row) => row.id === review.id));

  const approved = await setReviewStatus(review.id, "approved", adminId);
  assert.equal(approved.status, "approved");
  assert.ok(approved.approvedAt, "duyệt phải set approvedAt");

  const hidden = await setReviewStatus(review.id, "hidden", adminId);
  assert.equal(hidden.status, "hidden");
  assert.equal(hidden.approvedAt, null, "rời trạng thái approved phải xoá approvedAt");

  const featured = await setReviewFeatured(review.id, true, adminId);
  assert.equal(featured.isFeatured, true);

  const replied = await setReviewReply(review.id, "  Cảm ơn bạn!  ", adminId);
  assert.equal(replied.adminReply, "Cảm ơn bạn!");

  const cleared = await setReviewReply(review.id, "   ", adminId);
  assert.equal(cleared.adminReply, null);

  const counts = await countReviewsByStatus();
  assert.ok((counts.hidden ?? 0) >= 1);

  const audits = await prisma.adminAuditLog.findMany({
    where: { entity: "review", entityId: review.id },
    select: { action: true },
  });
  assert.deepEqual(audits.map((row) => row.action).sort(), [
    "review.featured",
    "review.reply",
    "review.reply",
    "review.status",
    "review.status",
  ]);

  await deleteReview(review.id, adminId);
  assert.equal(await prisma.review.count({ where: { id: review.id } }), 0);

  const missing = 999_999_999;
  for (const [label, fn] of [
    ["status", () => setReviewStatus(missing, "approved", adminId)],
    ["featured", () => setReviewFeatured(missing, true, adminId)],
    ["reply", () => setReviewReply(missing, "x", adminId)],
    ["delete", () => deleteReview(missing, adminId)],
  ] as const) {
    await assert.rejects(
      fn,
      (error: { code?: string; status?: number }) =>
        error.code === "REVIEW_NOT_FOUND" && error.status === 404,
      `nhánh ${label} phải trả 404`,
    );
  }
});

test("hộp thư: tìm theo nội dung, lọc trạng thái, no-op và 404", async () => {
  const token = randomUUID().slice(0, 6);
  const messages = await Promise.all(
    [1, 2, 3].map((index) =>
      prisma.contactMessage.create({
        data: {
          name: `${MARKER} khách ${index}`,
          phone: `${PHONE_PREFIX}${token}${index}`.slice(0, 20),
          email: `crud-${index}@crud-qa.test`,
          subject: "QA CRUD",
          message: `Nội dung kiểm thử ${token} số ${index}`,
        },
        select: { id: true },
      }),
    ),
  );

  const found = await listAdminContactMessages({ q: token, pageSize: 999 });
  assert.equal(found.pagination.pageSize, 100, "pageSize phải bị kẹp");
  assert.deepEqual(
    found.messages.map((row) => row.id).sort((a, b) => a - b),
    messages.map((row) => row.id).sort((a, b) => a - b),
  );

  const byStatus = await listAdminContactMessages({ status: "new", q: token });
  assert.equal(byStatus.messages.length, 3);

  const target = messages[0]!.id;
  const read = await setContactMessageStatus(target, "read", adminId);
  assert.equal(read.status, "read");
  const same = await setContactMessageStatus(target, "read", adminId);
  assert.equal(same.status, "read");

  await deleteContactMessage(target, adminId);
  assert.equal(await prisma.contactMessage.count({ where: { id: target } }), 0);

  await assert.rejects(
    () => setContactMessageStatus(target, "spam", adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "CONTACT_NOT_FOUND" && error.status === 404,
  );
  await assert.rejects(
    () => deleteContactMessage(target, adminId),
    (error: { code?: string }) => error.code === "CONTACT_NOT_FOUND",
  );
});

test("tài khoản: các nhánh 404 của sửa/đặt lại mật khẩu/xoá", async () => {
  assert.equal(isAdminRole("owner"), true);
  assert.equal(isAdminRole("root"), false);

  const missing = 999_999_999;

  await assert.rejects(
    () => updateAdminUser(missing, { name: "QA", role: "editor", isActive: true }, adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "ADMIN_NOT_FOUND" && error.status === 404,
  );
  await assert.rejects(
    () => resetAdminPassword(missing, "QaTest#2026", adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "ADMIN_NOT_FOUND" && error.status === 404,
  );
  await assert.rejects(
    () => deleteAdminUser(missing, adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "ADMIN_NOT_FOUND" && error.status === 404,
  );

  await assert.rejects(
    () =>
      createAdminUser(
        { email: "not-an-email", name: "QA CRUD", password: "QaTest#2026", role: "editor" },
        adminId,
      ),
    (error: { code?: string; status?: number }) =>
      error.code === "INVALID_ADMIN" && error.status === 400,
  );
  await assert.rejects(
    () =>
      createAdminUser(
        { email: `${PREFIX}role@crud-qa.test`, name: "QA CRUD", password: "QaTest#2026", role: "root" as never },
        adminId,
      ),
    (error: { code?: string }) => error.code === "INVALID_ADMIN",
  );
  await assert.rejects(
    () =>
      updateAdminUser(
        adminId,
        { name: "", role: "admin", isActive: true },
        adminId,
      ),
    (error: { code?: string }) => error.code === "INVALID_ADMIN",
  );

  const email = `${PREFIX}${randomUUID().slice(0, 8)}@crud-qa.test`;
  const created = await createAdminUser(
    { email, name: "QA CRUD", password: "QaTest#2026", role: "editor" },
    adminId,
  );
  extraAdminIds.push(created.id);

  await assert.rejects(
    () =>
      createAdminUser(
        { email, name: "QA CRUD trùng", password: "QaTest#2026", role: "editor" },
        adminId,
      ),
    (error: { code?: string }) => error.code === "ADMIN_EMAIL_TAKEN",
  );
  await assert.rejects(
    () =>
      createAdminUser(
        { email: `${PREFIX}weak@crud-qa.test`, name: "QA", password: "123", role: "editor" },
        adminId,
      ),
    (error: { code?: string }) => error.code === "WEAK_PASSWORD",
  );

  await deleteAdminUser(created.id, adminId);
  extraAdminIds.splice(extraAdminIds.indexOf(created.id), 1);
  assert.equal(await prisma.adminUser.count({ where: { id: created.id } }), 0);
});

test("đơn: xem/chuyển trạng thái 404, chặn chuyển sai và idempotent", async () => {
  const order = await createTestOrder(prisma, { departureId });

  await assert.rejects(
    () => getAdminOrderById(999_999_999),
    (error: { code?: string; status?: number }) =>
      error.code === "ORDER_NOT_FOUND" && error.status === 404,
  );
  await assert.rejects(
    () => updateOrderByAdmin(999_999_999, "pending", adminId),
    (error: { code?: string; status?: number }) =>
      error.code === "ORDER_NOT_FOUND" && error.status === 404,
  );
  await assert.rejects(
    () => updateOrderByAdmin(order.id, "complete", adminId),
    (error: { code?: string }) => error.code === "INVALID_TRANSITION",
  );

  const pending = await updateOrderByAdmin(order.id, "pending", adminId);
  assert.equal(pending.status, "pending");

  const historyBefore = await prisma.orderStatusHistory.count({
    where: { orderId: order.id },
  });
  const again = await updateOrderByAdmin(order.id, "pending", adminId);
  assert.equal(again.status, "pending");
  assert.equal(
    await prisma.orderStatusHistory.count({ where: { orderId: order.id } }),
    historyBefore,
    "đặt lại đúng trạng thái không được ghi thêm lịch sử",
  );

  await prisma.order.delete({ where: { id: order.id } });
});

test("hành trình: đọc từ DB và sắp theo sortOrder", async () => {
  const legs = await queryJourneyLegs();
  assert.ok(legs.length >= 3, "seed phải có chặng hành trình");

  for (let index = 1; index < legs.length; index += 1) {
    assert.ok(
      legs[index - 1]!.sortOrder <= legs[index]!.sortOrder,
      "sortOrder phải tăng dần",
    );
  }
  assert.ok(legs.every((leg) => leg.fromPlace && leg.toPlace && leg.title));
});

test("chuyến: không cho tạo hoặc dời ngày về quá khứ", async () => {
  const tour = await prisma.tour.findUniqueOrThrow({
    where: { id: tourId },
    select: { slug: true },
  });
  const yesterday = addDaysToDateString(todayVN(), -1);

  await assert.rejects(
    () =>
      createDeparture(
        tour.slug,
        {
          departureDate: yesterday,
          returnDate: null,
          capacityTotal: 6,
          priceAdult: null,
          priceChild: null,
          holidaySurcharge: 0,
          meetingPoint: null,
          note: null,
        },
        adminId,
      ),
    (error: { code?: string; status?: number }) =>
      error.code === "DEPARTURE_IN_PAST" && error.status === 400,
  );
});

test("chuyến: sửa trùng ngày, ngày không tồn tại và sức chứa vượt trần", async () => {
  const tour = await prisma.tour.findUniqueOrThrow({
    where: { id: tourId },
    select: { slug: true },
  });

  async function make(date: string) {
    return createDeparture(
      tour.slug,
      {
        departureDate: date,
        returnDate: null,
        capacityTotal: 6,
        priceAdult: null,
        priceChild: null,
        holidaySurcharge: 0,
        meetingPoint: null,
        note: null,
      },
      adminId,
    );
  }

  const first = await make("2035-01-10");
  const second = await make("2035-01-11");

  try {
    await assert.rejects(
      () =>
        updateDeparture(
          second.id,
          {
            departureDate: first.departureDate,
            returnDate: null,
            capacityTotal: 6,
            priceAdult: null,
            priceChild: null,
            holidaySurcharge: 0,
            meetingPoint: null,
            note: null,
          },
          adminId,
        ),
      (error: { code?: string; status?: number }) =>
        error.code === "DEPARTURE_EXISTS" && error.status === 409,
    );

    await assert.rejects(
      () => make("2035-02-30"),
      (error: { code?: string }) => error.code === "INVALID_DATE",
    );
    await assert.rejects(
      () =>
        createDeparture(
          tour.slug,
          {
            departureDate: "2035-04-01",
            returnDate: null,
            capacityTotal: 201,
            priceAdult: null,
            priceChild: null,
            holidaySurcharge: 0,
            meetingPoint: null,
            note: null,
          },
          adminId,
        ),
      (error: { code?: string }) => error.code === "INVALID_CAPACITY",
    );
  } finally {
    await deleteDeparture(first.id, adminId);
    await deleteDeparture(second.id, adminId);
  }
});
