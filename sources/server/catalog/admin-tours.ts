/**
 * Sửa nội dung tour + bật/tắt bán (P4).
 *
 * Đây là phần CRUD nội dung **có tác dụng thật**: `/dat-tour` và phần lịch khởi
 * hành của `/tour/[slug]` đọc trực tiếp bảng `tours`, nên đổi tên/giá/thời lượng
 * hay ảnh bìa ở đây là khách thấy ngay.
 *
 * Lịch trình chi tiết, gallery và các quan hệ (điểm đến/món ăn) vẫn do seed quản
 * lý — sửa ở đó cần form phức tạp hơn nên để phase sau.
 */
import { Prisma, type TourStatus } from "@prisma/client";
import { toStringArray } from "@/lib/content/mappers";
import prisma from "@/lib/prisma";
import { isManagedImageUrl } from "@/lib/media/image-url";
import { AppError } from "@/server/errors";

export const ADMIN_TOUR_STATUSES = ["draft", "published", "archived"] as const;

export type AdminTourStatus = (typeof ADMIN_TOUR_STATUSES)[number];

export function isAdminTourStatus(value: unknown): value is AdminTourStatus {
  return (
    typeof value === "string" &&
    (ADMIN_TOUR_STATUSES as readonly string[]).includes(value)
  );
}

export const TOUR_STATUS_LABEL: Record<AdminTourStatus, string> = {
  draft: "Nháp",
  published: "Đang bán",
  archived: "Lưu trữ",
};

export type AdminTourDetail = {
  id: number;
  slug: string;
  code: string;
  name: string;
  tagline: string | null;
  summary: string | null;
  description: string | null;
  durationDays: number;
  durationNights: number;
  basePriceAdult: number;
  basePriceChild: number;
  childAgeNote: string | null;
  cancellationPolicy: string | null;
  packingNotes: string | null;
  coverImageUrl: string | null;
  highlights: string[];
  includes: string[];
  excludes: string[];
  gallery: { url: string; alt: string }[];
  ogImageUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  status: AdminTourStatus;
  isFeatured: boolean;
  sortOrder: number;
  departureCount: number;
  orderCount: number;
  reviewCount: number;
};

export type TourCreateInput = TourContentInput & {
  code: string;
  slug: string;
  status: AdminTourStatus;
};

export type TourContentInput = {
  name: string;
  tagline: string | null;
  summary: string | null;
  description: string | null;
  durationDays: number;
  durationNights: number;
  basePriceAdult: number;
  basePriceChild?: number | null;
  childAgeNote: string | null;
  cancellationPolicy: string | null;
  packingNotes: string | null;
  coverImageUrl: string | null;
  highlights: string[];
  includes: string[];
  excludes: string[];
  gallery: { url: string; alt: string }[];
  ogImageUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  isFeatured: boolean;
  sortOrder: number;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_PATTERN = /^[A-Z0-9][A-Z0-9-]{2,19}$/;

function text(value: string | null, max: number): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function stringList(
  values: string[],
  maxItems: number,
  maxLength: number,
): string[] {
  const result: string[] = [];
  for (const value of values) {
    const item = value.trim();
    if (!item) continue;
    if (item.length > maxLength) {
      throw new AppError(
        "INVALID_TOUR",
        `Mỗi mục tối đa ${maxLength} ký tự`,
        400,
      );
    }
    if (!result.includes(item)) result.push(item);
    if (result.length >= maxItems) break;
  }
  return result;
}

function galleryList(
  values: { url: string; alt: string }[],
): { url: string; alt: string }[] {
  return values
    .map((item) => ({ url: item.url.trim(), alt: item.alt.trim().slice(0, 200) }))
    .filter((item) => item.url.length > 0)
    .slice(0, 20)
    .map((item) => {
      if (!isManagedImageUrl(item.url)) {
        throw new AppError(
          "INVALID_TOUR",
          "Ảnh gallery phải là đường dẫn /images/… hoặc URL Cloudinary",
          400,
        );
      }
      return item;
    });
}

function toGalleryRecord(value: unknown): { url: string; alt: string }[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    if (typeof record.url !== "string") return [];
    return [
      {
        url: record.url,
        alt: typeof record.alt === "string" ? record.alt : "",
      },
    ];
  });
}

function assertInt(value: number, min: number, max: number, label: string): number {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new AppError("INVALID_TOUR", `${label} phải trong khoảng ${min}–${max}`, 400);
  }
  return value;
}

function normalize(input: TourContentInput) {
  const name = input.name.trim();
  if (name.length < 2 || name.length > 200) {
    throw new AppError("INVALID_TOUR", "Tên tour phải 2–200 ký tự", 400);
  }

  const coverImageUrl = input.coverImageUrl?.trim() ? input.coverImageUrl.trim() : null;
  if (coverImageUrl && !isManagedImageUrl(coverImageUrl)) {
    throw new AppError(
      "INVALID_TOUR",
      "Ảnh bìa phải là đường dẫn /images/… hoặc URL Cloudinary",
      400,
    );
  }

  const ogImageUrl = input.ogImageUrl?.trim() ? input.ogImageUrl.trim() : null;
  if (ogImageUrl && !isManagedImageUrl(ogImageUrl)) {
    throw new AppError(
      "INVALID_TOUR",
      "Ảnh OG phải là đường dẫn /images/… hoặc URL Cloudinary",
      400,
    );
  }

  return {
    name,
    tagline: text(input.tagline, 255),
    summary: text(input.summary, 2000),
    description: text(input.description, 60_000),
    durationDays: assertInt(input.durationDays, 1, 30, "Số ngày"),
    durationNights: assertInt(input.durationNights, 0, 29, "Số đêm"),
    basePriceAdult: assertInt(input.basePriceAdult, 0, 1_000_000_000, "Giá người lớn"),
    basePriceChild: assertInt(input.basePriceChild ?? 0, 0, 1_000_000_000, "Giá trẻ em"),
    childAgeNote: text(input.childAgeNote, 255),
    cancellationPolicy: text(input.cancellationPolicy, 5000),
    packingNotes: text(input.packingNotes, 5000),
    coverImageUrl,
    highlights: stringList(input.highlights, 20, 200),
    includes: stringList(input.includes, 30, 500),
    excludes: stringList(input.excludes, 30, 500),
    gallery: galleryList(input.gallery),
    ogImageUrl,
    seoTitle: text(input.seoTitle, 200),
    seoDescription: text(input.seoDescription, 320),
    isFeatured: input.isFeatured,
    sortOrder: assertInt(input.sortOrder, 0, 999, "Thứ tự"),
  };
}

function normalizeCreate(input: TourCreateInput) {
  const data = normalize(input);
  const slug = input.slug.trim().toLowerCase();
  if (!SLUG_PATTERN.test(slug) || slug.length > 160) {
    throw new AppError(
      "INVALID_TOUR",
      "Slug chỉ gồm chữ thường, số và dấu gạch nối",
      400,
    );
  }

  const code = input.code.trim().toUpperCase();
  if (!CODE_PATTERN.test(code)) {
    throw new AppError(
      "INVALID_TOUR",
      "Mã tour phải 3–20 ký tự, chỉ gồm chữ in hoa, số và dấu gạch nối",
      400,
    );
  }

  if (!isAdminTourStatus(input.status)) {
    throw new AppError("INVALID_TOUR", "Trạng thái không hợp lệ", 400);
  }

  return { ...data, slug, code, status: input.status };
}

const TOUR_SELECT = {
  id: true,
  slug: true,
  code: true,
  name: true,
  tagline: true,
  summary: true,
  description: true,
  durationDays: true,
  durationNights: true,
  basePriceAdult: true,
  basePriceChild: true,
  childAgeNote: true,
  cancellationPolicy: true,
  packingNotes: true,
  coverImageUrl: true,
  highlights: true,
  includes: true,
  excludes: true,
  gallery: true,
  ogImageUrl: true,
  seoTitle: true,
  seoDescription: true,
  status: true,
  isFeatured: true,
  sortOrder: true,
} as const;

const TOUR_COUNT_SELECT = {
  _count: { select: { departures: true, orders: true, reviews: true } },
} as const;

type TourWithCounts = Prisma.TourGetPayload<{
  select: typeof TOUR_SELECT & typeof TOUR_COUNT_SELECT;
}>;

function withCounts(tour: TourWithCounts): AdminTourDetail {
  const { _count, ...rest } = tour;
  return {
    ...rest,
    highlights: toStringArray(rest.highlights),
    includes: toStringArray(rest.includes),
    excludes: toStringArray(rest.excludes),
    gallery: toGalleryRecord(rest.gallery),
    departureCount: _count.departures,
    orderCount: _count.orders,
    reviewCount: _count.reviews,
  };
}

export async function getAdminTour(slug: string): Promise<AdminTourDetail> {
  const tour = await prisma.tour.findUnique({
    where: { slug },
    select: { ...TOUR_SELECT, ...TOUR_COUNT_SELECT },
  });

  if (!tour) {
    throw new AppError("TOUR_NOT_FOUND", "Không tìm thấy tour", 404);
  }

  return withCounts(tour);
}

export async function updateAdminTour(
  slug: string,
  input: TourContentInput,
  adminId: number,
): Promise<AdminTourDetail> {
  const data = normalize(input);

  const existing = await prisma.tour.findUnique({
    where: { slug },
    select: { id: true, slug: true, status: true },
  });
  if (!existing) {
    throw new AppError("TOUR_NOT_FOUND", "Không tìm thấy tour", 404);
  }

  const updated = await prisma.$transaction(async (tx) => {
    const tour = await tx.tour.update({
      where: { id: existing.id },
      data,
      select: { ...TOUR_SELECT, ...TOUR_COUNT_SELECT },
    });

    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "tour.update",
        entity: "tour",
        entityId: existing.id,
        meta: {
          slug,
          name: data.name,
          basePriceAdult: data.basePriceAdult,
          coverImageUrl: data.coverImageUrl,
        },
      },
    });

    return tour;
  });

  return withCounts(updated);
}

function isUniqueError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"
  );
}

export async function createTour(
  input: TourCreateInput,
  adminId: number,
): Promise<AdminTourDetail> {
  const data = normalizeCreate(input);
  const { code, slug, status, ...content } = data;

  const clash = await prisma.tour.findFirst({
    where: { OR: [{ code }, { slug }] },
    select: { code: true, slug: true },
  });
  if (clash) {
    if (clash.code === code) {
      throw new AppError("TOUR_CODE_TAKEN", "Mã tour đã tồn tại", 409);
    }
    throw new AppError("TOUR_SLUG_TAKEN", "Slug tour đã tồn tại", 409);
  }

  try {
    await prisma.$transaction(async (tx) => {
      const created = await tx.tour.create({
        data: { ...content, code, slug, status },
        select: { id: true },
      });

      await tx.adminAuditLog.create({
        data: {
          adminId,
          action: "tour.create",
          entity: "tour",
          entityId: created.id,
          meta: { code, slug, name: content.name, status },
        },
      });
    });
  } catch (error) {
    if (isUniqueError(error)) {
      throw new AppError("TOUR_SLUG_TAKEN", "Mã hoặc slug tour đã tồn tại", 409);
    }
    throw error;
  }

  return getAdminTour(slug);
}

export async function deleteTour(
  slug: string,
  adminId: number,
): Promise<void> {
  const existing = await prisma.tour.findUnique({
    where: { slug },
    select: {
      id: true,
      code: true,
      slug: true,
      name: true,
      _count: { select: { departures: true, orders: true, reviews: true } },
    },
  });

  if (!existing) {
    throw new AppError("TOUR_NOT_FOUND", "Không tìm thấy tour", 404);
  }

  const { departures, orders, reviews } = existing._count;
  if (departures > 0 || orders > 0 || reviews > 0) {
    throw new AppError(
      "TOUR_HAS_DEPENDENCIES",
      `Tour đang có ${departures} chuyến, ${orders} đơn và ${reviews} đánh giá. Hãy chuyển tour sang "Lưu trữ" hoặc xoá dữ liệu liên quan trước.`,
      409,
      { departures, orders, reviews },
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.tour.delete({ where: { id: existing.id } });
    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "tour.delete",
        entity: "tour",
        entityId: existing.id,
        meta: { code: existing.code, slug: existing.slug, name: existing.name },
      },
    });
  });
}

export async function setTourStatus(
  slug: string,
  status: AdminTourStatus,
  adminId: number,
): Promise<AdminTourDetail> {
  const existing = await prisma.tour.findUnique({
    where: { slug },
    select: { id: true, status: true },
  });
  if (!existing) {
    throw new AppError("TOUR_NOT_FOUND", "Không tìm thấy tour", 404);
  }

  const updated = await prisma.$transaction(async (tx) => {
    const tour = await tx.tour.update({
      where: { id: existing.id },
      data: { status: status satisfies TourStatus },
      select: { ...TOUR_SELECT, ...TOUR_COUNT_SELECT },
    });

    await tx.adminAuditLog.create({
      data: {
        adminId,
        action: "tour.status",
        entity: "tour",
        entityId: existing.id,
        meta: { slug, from: existing.status, to: status },
      },
    });

    return tour;
  });

  return withCounts(updated);
}
