/**
 * Huỷ toàn bộ đơn đang hoạt động khi admin huỷ một chuyến khởi hành.
 *
 * Tách khỏi `cancel-order.ts` vì đây là thao tác hàng loạt trong cùng
 * transaction với việc đổi trạng thái chuyến. Mỗi đơn vẫn được ghi
 * `order_status_history` + `admin_audit_log` như khi huỷ thủ công.
 */
import type { Prisma } from "@prisma/client";
import { orderSeats } from "@/server/booking/dto";

const ACTIVE_STATUSES = ["new", "pending", "confirmed"] as const;

export type CancelDepartureOrdersResult = {
  cancelledOrders: number;
  releasedSeats: number;
};

export async function cancelOrdersForDeparture(
  tx: Prisma.TransactionClient,
  departureId: number,
  adminId: number,
  reason = "Chuyến khởi hành bị huỷ",
): Promise<CancelDepartureOrdersResult> {
  const orders = await tx.order.findMany({
    where: { departureId, status: { in: [...ACTIVE_STATUSES] } },
    select: {
      id: true,
      status: true,
      adults: true,
      children: true,
      infants: true,
    },
  });

  let cancelledOrders = 0;
  let releasedSeats = 0;

  for (const order of orders) {
    const changed = await tx.order.updateMany({
      where: { id: order.id, status: { in: [...ACTIVE_STATUSES] } },
      data: {
        status: "cancelled",
        cancelledAt: new Date(),
        cancelReason: reason,
        cancelledBy: adminId,
      },
    });

    if (changed.count === 0) continue;

    const seats = orderSeats(order);
    cancelledOrders += 1;
    releasedSeats += seats;

    await tx.orderStatusHistory.create({
      data: {
        orderId: order.id,
        fromStatus: order.status,
        toStatus: "cancelled",
        note: reason,
        changedBy: adminId,
      },
    });

    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "order.cancel",
        entity: "order",
        entityId: order.id,
        meta: {
          from: order.status,
          to: "cancelled",
          reason,
          departureCancelled: true,
        },
      },
    });
  }

  if (releasedSeats > 0) {
    await tx.$executeRaw`
      UPDATE tour_departures
         SET seats_taken = GREATEST(CAST(seats_taken AS SIGNED) - ${releasedSeats}, 0)
       WHERE id = ${departureId}`;
  }

  return { cancelledOrders, releasedSeats };
}
