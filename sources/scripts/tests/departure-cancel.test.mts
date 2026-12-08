/**
 * Huỷ chuyến khởi hành phải huỷ các đơn đang hoạt động, nhả chỗ và giữ audit.
 *
 *   node --import tsx --test scripts/tests/departure-cancel.test.mts
 */
import "./helpers/env";
import assert from "node:assert/strict";
import { after, before, test } from "node:test";

const {
  cleanupTour,
  createTestAdmin,
  createTestDeparture,
  createTestOrder,
  createTestTour,
} = await import("@/scripts/tests/helpers/factories");
const { default: prisma } = await import("@/lib/prisma");
const { setDepartureStatus } = await import("@/server/catalog/admin-departures");

let tourId = 0;
let departureId = 0;
let adminId = 0;
let firstOrderId = 0;
let secondOrderId = 0;

async function cleanup() {
  if (departureId) {
    await prisma.order.deleteMany({ where: { departureId } });
  }
  if (tourId) await cleanupTour(prisma, tourId);
  if (adminId) {
    await prisma.adminAuditLog.deleteMany({ where: { adminId } });
    await prisma.adminUser.deleteMany({ where: { id: adminId } });
  }
}

before(async () => {
  await cleanup();

  const admin = await createTestAdmin(prisma);
  adminId = admin.id;

  const tour = await createTestTour(prisma);
  tourId = tour.id;

  const departure = await createTestDeparture(prisma, tourId, {
    daysFromToday: 14,
    capacityTotal: 10,
    seatsTaken: 3,
  });
  departureId = departure.id;

  const first = await createTestOrder(prisma, {
    departureId,
    adults: 2,
    status: "new",
    contactName: "Khách huỷ chuyến A",
  });
  const second = await createTestOrder(prisma, {
    departureId,
    adults: 1,
    status: "pending",
    contactName: "Khách huỷ chuyến B",
  });
  firstOrderId = first.id;
  secondOrderId = second.id;
});

after(async () => {
  await cleanup();
  await prisma.$disconnect();
});

test("huỷ chuyến: huỷ đơn active, nhả chỗ, ghi lịch sử + audit", async () => {
  const result = await setDepartureStatus(departureId, "cancelled", adminId);
  assert.equal(result.status, "cancelled");

  const orders = await prisma.order.findMany({
    where: { id: { in: [firstOrderId, secondOrderId] } },
    select: { id: true, status: true, cancelReason: true, cancelledBy: true },
  });
  assert.equal(orders.length, 2);
  for (const order of orders) {
    assert.equal(order.status, "cancelled");
    assert.equal(order.cancelReason, "Chuyến khởi hành bị huỷ");
    assert.equal(order.cancelledBy, adminId);
  }

  const departure = await prisma.tourDeparture.findUniqueOrThrow({
    where: { id: departureId },
    select: { seatsTaken: true },
  });
  assert.equal(departure.seatsTaken, 0);

  const history = await prisma.orderStatusHistory.count({
    where: { orderId: { in: [firstOrderId, secondOrderId] } },
  });
  assert.equal(history, 2);

  const audits = await prisma.adminAuditLog.count({
    where: {
      adminId,
      entity: "order",
      action: "order.cancel",
      entityId: { in: [firstOrderId, secondOrderId] },
    },
  });
  assert.equal(audits, 2);
});

test("gọi lại huỷ chuyến là idempotent, không ghi trùng", async () => {
  const beforeHistory = await prisma.orderStatusHistory.count({
    where: { orderId: { in: [firstOrderId, secondOrderId] } },
  });
  const beforeAudit = await prisma.adminAuditLog.count({
    where: {
      adminId,
      entity: "order",
      action: "order.cancel",
      entityId: { in: [firstOrderId, secondOrderId] },
    },
  });

  const result = await setDepartureStatus(departureId, "cancelled", adminId);
  assert.equal(result.status, "cancelled");

  assert.equal(
    await prisma.orderStatusHistory.count({
      where: { orderId: { in: [firstOrderId, secondOrderId] } },
    }),
    beforeHistory,
  );
  assert.equal(
    await prisma.adminAuditLog.count({
      where: {
        adminId,
        entity: "order",
        action: "order.cancel",
        entityId: { in: [firstOrderId, secondOrderId] },
      },
    }),
    beforeAudit,
  );
  const departure = await prisma.tourDeparture.findUniqueOrThrow({
    where: { id: departureId },
    select: { seatsTaken: true },
  });
  assert.equal(departure.seatsTaken, 0);
});
