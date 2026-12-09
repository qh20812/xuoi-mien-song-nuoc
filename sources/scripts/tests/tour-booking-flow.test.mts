/**
 * Luồng khách hàng thật: xem chi tiết tour → đặt tour → tra cứu đơn.
 *
 * Dùng đúng loader của trang `/tours/[slug]` (`queryPublicTourBySlug`) và hai
 * route handler thật (`/api/orders`, `/api/orders/lookup`), không mock.
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, before, beforeEach, test } from "node:test";

const {
  cleanupTour,
  createTestDeparture,
  createTestSettings,
  createTestTour,
  readBookingSettings,
  restoreBookingSettings,
} = await import("@/scripts/tests/helpers/factories");

const { default: prisma } = await import("@/lib/prisma");
const { queryPublicTourBySlug } = await import("@/server/catalog/tours-query");
const { POST: createOrderRoute } = await import("@/app/api/orders/route");
const { POST: lookupRoute } = await import("@/app/api/orders/lookup/route");
const { resetRateLimit } = await import("@/lib/rate-limit");

const PHONE = "0901234567";
const CAPACITY = 24;

let tourId = 0;
let tourSlug = "";
let tourCode = "";
let tourName = "";
let departureId = 0;
let settingsBefore: Awaited<ReturnType<typeof readBookingSettings>> = null;

function post(path: string, body: unknown) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function seatsTaken(): Promise<number> {
  const row = await prisma.tourDeparture.findUniqueOrThrow({
    where: { id: departureId },
    select: { seatsTaken: true },
  });
  return row.seatsTaken;
}

before(async () => {
  settingsBefore = await readBookingSettings(prisma);
  await createTestSettings(prisma, {
    minDaysAhead: 3,
    holdHours: 24,
    cancelCutoffDays: 3,
    maxGuestsPerOrder: 20,
  });

  const tour = await createTestTour(prisma);
  tourId = tour.id;
  tourSlug = tour.slug;
  tourCode = tour.code;
  tourName = tour.name;

  const departure = await createTestDeparture(prisma, tourId, {
    daysFromToday: 10,
    capacityTotal: CAPACITY,
  });
  departureId = departure.id;
});

beforeEach(async () => {
  await prisma.order.deleteMany({ where: { tourId } });
  await prisma.tourDeparture.update({
    where: { id: departureId },
    data: { seatsTaken: 0 },
  });
  resetRateLimit();
});

after(async () => {
  await cleanupTour(prisma, tourId);
  await restoreBookingSettings(prisma, settingsBefore);
  await prisma.$disconnect();
});

test("xem chi tiết tour → đặt tour → tra cứu đơn", async () => {
  // 1. Xem chi tiết tour — đúng loader của trang /tours/[slug].
  const detail = await queryPublicTourBySlug(tourSlug);

  assert.ok(detail, "trang chi tiết phải tìm thấy tour vừa tạo");
  assert.equal(detail.code, tourCode);
  assert.equal(detail.slug, tourSlug);
  assert.equal(detail.name, tourName);

  const departure = detail.departures.find((item) => item.id === departureId);
  assert.ok(departure, "chi tiết tour phải có chuyến vừa tạo");
  assert.equal(departure.seatsRemaining, CAPACITY);
  assert.equal(departure.priceAdult, 4_190_000);

  // 2. Đặt tour bằng chuyến lấy từ dữ liệu chi tiết.
  const created = await createOrderRoute(
    post("/api/orders", {
      departureId: departure.id,
      contactName: "Khách luồng chi tiết",
      phone: PHONE,
      email: null,
      pickupPoint: "Quận 1",
      customerNote: null,
      adults: 2,
      children: 0,
      infants: 1,
      clientRequestId: randomUUID(),
    }),
  );

  assert.equal(created.status, 201);
  const createdBody = (await created.json()) as {
    order: { code: string; status: string; guests: { seats: number } };
  };
  const code = createdBody.order.code;

  assert.equal(createdBody.order.status, "new");
  assert.equal(createdBody.order.guests.seats, 3);
  assert.equal(await seatsTaken(), 3);

  // 3. Tra cứu đơn bằng mã + số điện thoại.
  const lookedUp = await lookupRoute(
    post("/api/orders/lookup", { code, phone: PHONE }),
  );

  assert.equal(lookedUp.status, 200);
  const lookedUpBody = (await lookedUp.json()) as {
    ok: boolean;
    order: {
      code: string;
      status: string;
      guests: { seats: number };
      tour: { slug: string };
    };
  };

  assert.equal(lookedUpBody.ok, true);
  assert.equal(lookedUpBody.order.code, code);
  assert.equal(lookedUpBody.order.status, "new");
  assert.equal(lookedUpBody.order.guests.seats, 3);
  assert.equal(lookedUpBody.order.tour.slug, tourSlug);
});
