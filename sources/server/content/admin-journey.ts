/**
 * CRUD chặng hành trình cho admin.
 *
 * Mọi mutation ghi `admin_audit_logs` trong cùng transaction. Public đọc qua
 * `server/content/public-journey.ts` và cache tag `content:journey`.
 */
import { Prisma } from "@prisma/client";
import { defaultJourneyLegs } from "@/lib/fixtures/journey";
import prisma from "@/lib/prisma";
import { AppError } from "@/server/errors";

export type AdminJourneyLegRow = {
  id: number;
  sortOrder: number;
  fromPlace: string;
  toPlace: string;
  title: string;
  description: string | null;
  durationText: string | null;
  distanceKm: number | null;
  foodNote: string | null;
};

export type JourneyLegInput = {
  sortOrder: number;
  fromPlace: string;
  toPlace: string;
  title: string;
  description: string | null;
  durationText: string | null;
  distanceKm: number | null;
  foodNote: string | null;
};

const ADMIN_JOURNEY_SELECT = {
  id: true,
  sortOrder: true,
  fromPlace: true,
  toPlace: true,
  title: true,
  description: true,
  durationText: true,
  distanceKm: true,
  foodNote: true,
} satisfies Prisma.JourneyLegSelect;

type JourneyLegRecord = Prisma.JourneyLegGetPayload<{
  select: typeof ADMIN_JOURNEY_SELECT;
}>;

function toRow(row: JourneyLegRecord): AdminJourneyLegRow {
  return {
    id: row.id,
    sortOrder: row.sortOrder,
    fromPlace: row.fromPlace,
    toPlace: row.toPlace,
    title: row.title,
    description: row.description,
    durationText: row.durationText,
    distanceKm: row.distanceKm,
    foodNote: row.foodNote,
  };
}

function optional(value: string | null | undefined, max: number, label: string) {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (trimmed.length > max) {
    throw new AppError(
      "INVALID_JOURNEY",
      `${label} tối đa ${max.toLocaleString("vi-VN")} ký tự`,
      400,
    );
  }
  return trimmed;
}

function normalize(input: JourneyLegInput) {
  const fromPlace = input.fromPlace.trim();
  const toPlace = input.toPlace.trim();
  const title = input.title.trim();

  if (fromPlace.length < 1 || fromPlace.length > 120) {
    throw new AppError("INVALID_JOURNEY", "Điểm đi phải 1–120 ký tự", 400);
  }
  if (toPlace.length < 1 || toPlace.length > 120) {
    throw new AppError("INVALID_JOURNEY", "Điểm đến phải 1–120 ký tự", 400);
  }
  if (title.length < 2 || title.length > 200) {
    throw new AppError("INVALID_JOURNEY", "Tiêu đề phải 2–200 ký tự", 400);
  }
  if (
    !Number.isInteger(input.sortOrder) ||
    input.sortOrder < 0 ||
    input.sortOrder > 999
  ) {
    throw new AppError("INVALID_JOURNEY", "Thứ tự phải trong khoảng 0–999", 400);
  }
  if (
    input.distanceKm !== null &&
    (!Number.isInteger(input.distanceKm) ||
      input.distanceKm < 0 ||
      input.distanceKm > 9999)
  ) {
    throw new AppError(
      "INVALID_JOURNEY",
      "Khoảng cách phải là số nguyên trong khoảng 0–9999 km",
      400,
    );
  }

  return {
    sortOrder: input.sortOrder,
    fromPlace,
    toPlace,
    title,
    description: optional(input.description, 60_000, "Mô tả"),
    durationText: optional(input.durationText, 100, "Thời gian"),
    distanceKm: input.distanceKm,
    foodNote: optional(input.foodNote, 500, "Ghi chú ẩm thực"),
  };
}

export async function listAdminJourneyLegs(): Promise<AdminJourneyLegRow[]> {
  const rows = await prisma.journeyLeg.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: ADMIN_JOURNEY_SELECT,
  });

  return rows.map(toRow);
}

export async function getAdminJourneyLeg(
  id: number,
): Promise<AdminJourneyLegRow> {
  const row = await prisma.journeyLeg.findUnique({
    where: { id },
    select: ADMIN_JOURNEY_SELECT,
  });

  if (!row) {
    throw new AppError(
      "JOURNEY_NOT_FOUND",
      "Không tìm thấy chặng hành trình",
      404,
    );
  }

  return toRow(row);
}

export async function createJourneyLeg(
  input: JourneyLegInput,
  adminId: number,
): Promise<AdminJourneyLegRow> {
  const data = normalize(input);

  const row = await prisma.$transaction(async (tx) => {
    const created = await tx.journeyLeg.create({
      data,
      select: ADMIN_JOURNEY_SELECT,
    });

    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "journey.create",
        entity: "journey_leg",
        entityId: created.id,
        meta: {
          sortOrder: data.sortOrder,
          fromPlace: data.fromPlace,
          toPlace: data.toPlace,
          title: data.title,
        },
      },
    });

    return created;
  });

  return toRow(row);
}

export async function updateJourneyLeg(
  id: number,
  input: JourneyLegInput,
  adminId: number,
): Promise<AdminJourneyLegRow> {
  const data = normalize(input);

  const existing = await prisma.journeyLeg.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!existing) {
    throw new AppError(
      "JOURNEY_NOT_FOUND",
      "Không tìm thấy chặng hành trình",
      404,
    );
  }

  const row = await prisma.$transaction(async (tx) => {
    const updated = await tx.journeyLeg.update({
      where: { id },
      data,
      select: ADMIN_JOURNEY_SELECT,
    });

    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "journey.update",
        entity: "journey_leg",
        entityId: id,
        meta: {
          sortOrder: data.sortOrder,
          fromPlace: data.fromPlace,
          toPlace: data.toPlace,
          title: data.title,
        },
      },
    });

    return updated;
  });

  return toRow(row);
}

export async function deleteJourneyLeg(
  id: number,
  adminId: number,
): Promise<void> {
  const existing = await prisma.journeyLeg.findUnique({
    where: { id },
    select: { id: true, title: true, sortOrder: true },
  });
  if (!existing) {
    throw new AppError(
      "JOURNEY_NOT_FOUND",
      "Không tìm thấy chặng hành trình",
      404,
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.journeyLeg.delete({ where: { id } });
    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "journey.delete",
        entity: "journey_leg",
        entityId: id,
        meta: {
          sortOrder: existing.sortOrder,
          title: existing.title,
        },
      },
    });
  });
}

/**
 * Nạp lại bộ chặng mặc định — chỉ khi bảng đang trống, để không ghi đè
 * dữ liệu admin đã tự nhập. `adminId = null` dành cho script seed.
 */
export async function restoreDefaultJourneyLegs(
  adminId: number | null,
): Promise<number> {
  const count = await prisma.journeyLeg.count();
  if (count > 0) {
    throw new AppError(
      "JOURNEY_NOT_EMPTY",
      "Bảng đã có chặng. Xoá hết các chặng hiện có trước khi nạp lại bộ mẫu.",
      409,
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.journeyLeg.createMany({
      data: defaultJourneyLegs.map((leg) => ({ ...leg })),
    });

    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "journey.restore",
        entity: "journey_leg",
        meta: { count: defaultJourneyLegs.length },
      },
    });
  });

  return defaultJourneyLegs.length;
}
