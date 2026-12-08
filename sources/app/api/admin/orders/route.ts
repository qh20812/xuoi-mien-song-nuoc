import { connection } from "next/server";
import { z } from "zod";
import { requireCapabilityApi } from "@/lib/auth/session";
import { handleApiError, jsonResponse } from "@/lib/http";
import {
  ADMIN_ORDER_STATUSES,
  isAdminOrderAssignee,
  listAdminOrders,
  type AdminOrderStatus,
} from "@/server/booking/admin-queries";


const querySchema = z.object({
  status: z.enum([...ADMIN_ORDER_STATUSES]).optional(),
  q: z.string().trim().max(100).optional(),
  assignee: z.enum(["me", "unassigned"]).optional(),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
});

export async function GET(request: Request) {
  await connection();
  try {
    const admin = await requireCapabilityApi("orders:read");

    const url = new URL(request.url);
    const assigneeParam = url.searchParams.get("assignee") ?? undefined;
    const query = querySchema.parse({
      status: url.searchParams.get("status") ?? undefined,
      q: url.searchParams.get("q") ?? undefined,
      assignee: isAdminOrderAssignee(assigneeParam) ? assigneeParam : undefined,
      page: url.searchParams.get("page") ?? 1,
    });

    const result = await listAdminOrders({
      status: query.status as AdminOrderStatus | undefined,
      q: query.q,
      assignee: query.assignee,
      viewerId: admin.id,
      page: query.page,
    });

    return jsonResponse({ ok: true, ...result });
  } catch (error) {
    return handleApiError(error, "GET /api/admin/orders");
  }
}
