"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireCapabilityAction } from "@/lib/auth/session";
import { CONTENT_CACHE_TAGS } from "@/lib/content/cache-tags";
import { readFirstDeparture } from "@/lib/admin/tour-first-departure";
import { createDeparture } from "@/server/catalog/admin-departures";
import {
  createTour,
  deleteTour,
  isAdminTourStatus,
  type TourCreateInput,
} from "@/server/catalog/admin-tours";
import { AppError, isAppError } from "@/server/errors";

const money = (label: string) =>
  z.coerce
    .number()
    .int(`${label} phải là số nguyên`)
    .min(0, `${label} không được âm`)
    .max(1_000_000_000, `${label} quá lớn`);

const optionalMoney = (label: string) =>
  z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? 0 : value),
    money(label),
  );

const createTourSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(3, "Mã tour phải ít nhất 3 ký tự")
    .max(20, "Mã tour tối đa 20 ký tự")
    .regex(
      /^[A-Z0-9][A-Z0-9-]{2,19}$/,
      "Mã tour chỉ gồm chữ in hoa, số và dấu gạch nối",
    ),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Vui lòng nhập slug")
    .max(160, "Slug quá dài")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug chỉ gồm chữ thường, số và dấu gạch nối",
    ),
  name: z.string().trim().min(2, "Tên tour phải ít nhất 2 ký tự").max(200, "Tên tour quá dài"),
  tagline: z.string().trim().max(255, "Tagline quá dài").optional(),
  summary: z.string().trim().max(2000, "Tóm tắt quá dài").optional(),
  description: z.string().trim().max(60_000, "Mô tả quá dài").optional(),
  durationDays: z.coerce.number().int().min(1, "Số ngày tối thiểu 1").max(30, "Số ngày tối đa 30"),
  durationNights: z.coerce.number().int().min(0).max(29, "Số đêm tối đa 29"),
  basePriceAdult: money("Giá người lớn"),
  basePriceChild: optionalMoney("Giá trẻ em"),
  childAgeNote: z.string().trim().max(255).optional(),
  cancellationPolicy: z.string().trim().max(5000).optional(),
  packingNotes: z.string().trim().max(5000).optional(),
  coverImageUrl: z.string().trim().max(500).optional(),
  ogImageUrl: z.string().trim().max(500).optional(),
  seoTitle: z.string().trim().max(200).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  sortOrder: z.coerce.number().int().min(0).max(999),
  status: z.string(),
});

function nullable(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function lines(value: FormDataEntryValue | null): string[] {
  if (typeof value !== "string") return [];
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function gallery(value: FormDataEntryValue | null): { url: string; alt: string }[] {
  return lines(value).map((line) => {
    const [url, ...rest] = line.split("|");
    return { url: url.trim(), alt: rest.join("|").trim() };
  });
}

function message(error: unknown): string {
  if (isAppError(error)) return error.message;
  if (error instanceof z.ZodError) {
    return error.issues[0]?.message ?? "Dữ liệu không hợp lệ";
  }
  return "Không lưu được, vui lòng thử lại";
}

function formText(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export async function createTourAction(formData: FormData) {
  const admin = await requireCapabilityAction("catalog:write", "/admin/tours");

  let target: string;
  try {
    const parsed = createTourSchema.parse(Object.fromEntries(formData));
    if (!isAdminTourStatus(parsed.status)) {
      throw new Error("Trạng thái không hợp lệ");
    }

    const input: TourCreateInput = {
      code: parsed.code,
      slug: parsed.slug,
      name: parsed.name,
      tagline: nullable(parsed.tagline),
      summary: nullable(parsed.summary),
      description: nullable(parsed.description),
      durationDays: parsed.durationDays,
      durationNights: parsed.durationNights,
      basePriceAdult: parsed.basePriceAdult,
      basePriceChild: parsed.basePriceChild,
      childAgeNote: nullable(parsed.childAgeNote),
      cancellationPolicy: nullable(parsed.cancellationPolicy),
      packingNotes: nullable(parsed.packingNotes),
      coverImageUrl: nullable(parsed.coverImageUrl),
      highlights: lines(formData.get("highlights")),
      includes: lines(formData.get("includes")),
      excludes: lines(formData.get("excludes")),
      gallery: gallery(formData.get("gallery")),
      ogImageUrl: nullable(parsed.ogImageUrl),
      seoTitle: nullable(parsed.seoTitle),
      seoDescription: nullable(parsed.seoDescription),
      isFeatured: formData.get("isFeatured") === "on",
      sortOrder: parsed.sortOrder,
      status: parsed.status,
    };

    const firstDeparture = readFirstDeparture({
      departureDate: formText(formData.get("departureDate")),
      returnDate: formText(formData.get("returnDate")),
      capacityTotal: formText(formData.get("capacityTotal")),
    });
    if (!firstDeparture.ok) {
      throw new AppError("INVALID_DEPARTURE", firstDeparture.message, 400);
    }

    const tour = await createTour(input, admin.id);

    let ok = "created";
    let departureError: unknown = null;

    if (firstDeparture.value) {
      try {
        await createDeparture(
          tour.slug,
          {
            ...firstDeparture.value,
            priceAdult: null,
            priceChild: null,
            holidaySurcharge: 0,
            meetingPoint: null,
            note: null,
          },
          admin.id,
        );
        ok = "created-departure";
      } catch (error) {
        // Tour đã tạo; chuyến đầu tiên là tuỳ chọn nên báo lỗi để admin thêm lại
        // thay vì rollback cả tour.
        departureError = error;
      }
    }

    updateTag(CONTENT_CACHE_TAGS.tours);
    target = departureError
      ? `/admin/tours/${encodeURIComponent(tour.slug)}?ok=created&error=${encodeURIComponent(message(departureError))}`
      : `/admin/tours/${encodeURIComponent(tour.slug)}?ok=${ok}`;
  } catch (error) {
    target = `/admin/tours/new?error=${encodeURIComponent(message(error))}`;
  }

  redirect(target);
}

export async function deleteTourAction(formData: FormData) {
  const admin = await requireCapabilityAction("catalog:write", "/admin/tours");

  const slug = String(formData.get("slug") ?? "").trim();
  const confirm = String(formData.get("confirmSlug") ?? "").trim();

  if (!slug) redirect("/admin/tours");
  if (confirm !== slug) {
    redirect(
      `/admin/tours/${encodeURIComponent(slug)}?error=${encodeURIComponent(
        "Nhập đúng slug để xác nhận xoá tour",
      )}`,
    );
  }

  let target: string;
  try {
    await deleteTour(slug, admin.id);
    updateTag(CONTENT_CACHE_TAGS.tours);
    target = "/admin/tours?ok=deleted";
  } catch (error) {
    target = `/admin/tours/${encodeURIComponent(slug)}?error=${encodeURIComponent(message(error))}`;
  }

  redirect(target);
}
