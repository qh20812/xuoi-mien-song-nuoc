"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireCapabilityAction } from "@/lib/auth/session";
import { CONTENT_CACHE_TAGS } from "@/lib/content/cache-tags";
import {
  createJourneyLeg,
  deleteJourneyLeg,
  restoreDefaultJourneyLegs,
  updateJourneyLeg,
  type JourneyLegInput,
} from "@/server/content/admin-journey";
import { isAppError } from "@/server/errors";

const idSchema = z.coerce.number().int().positive();

const journeySchema = z.object({
  sortOrder: z.coerce.number().int().min(0).max(999),
  fromPlace: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập điểm đi")
    .max(120, "Điểm đi quá dài"),
  toPlace: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập điểm đến")
    .max(120, "Điểm đến quá dài"),
  title: z
    .string()
    .trim()
    .min(2, "Tiêu đề phải ít nhất 2 ký tự")
    .max(200, "Tiêu đề quá dài"),
  description: z.string().trim().max(60_000, "Mô tả quá dài").optional(),
  durationText: z.string().trim().max(100, "Thời gian quá dài").optional(),
  distanceKm: z.preprocess(
    (value) => (value === "" || value === null || value === undefined ? null : value),
    z.coerce.number().int().min(0).max(9999).nullable(),
  ),
  foodNote: z.string().trim().max(500, "Ghi chú quá dài").optional(),
});

function nullable(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function message(error: unknown): string {
  if (isAppError(error)) return error.message;
  if (error instanceof z.ZodError) {
    return error.issues[0]?.message ?? "Dữ liệu không hợp lệ";
  }
  return "Không lưu được, vui lòng thử lại";
}

function listPath(query: Record<string, string> = {}): string {
  const qs = new URLSearchParams(query).toString();
  return `/admin/journey${qs ? `?${qs}` : ""}`;
}

function editPath(id: number, query: Record<string, string> = {}): string {
  const qs = new URLSearchParams(query).toString();
  return `/admin/journey/${id}${qs ? `?${qs}` : ""}`;
}

function toInput(
  parsed: z.infer<typeof journeySchema>,
): JourneyLegInput {
  return {
    sortOrder: parsed.sortOrder,
    fromPlace: parsed.fromPlace,
    toPlace: parsed.toPlace,
    title: parsed.title,
    description: nullable(parsed.description),
    durationText: nullable(parsed.durationText),
    distanceKm: parsed.distanceKm,
    foodNote: nullable(parsed.foodNote),
  };
}

export async function createJourneyAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/journey");

  let target: string;
  try {
    const parsed = journeySchema.parse(Object.fromEntries(formData));
    await createJourneyLeg(toInput(parsed), admin.id);
    updateTag(CONTENT_CACHE_TAGS.journey);
    target = listPath({ ok: "created" });
  } catch (error) {
    target = listPath({ error: message(error) });
  }

  redirect(target);
}

export async function updateJourneyAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/journey");

  const parsedId = idSchema.safeParse(formData.get("id"));
  if (!parsedId.success) redirect("/admin/journey");

  let target: string;
  try {
    const parsed = journeySchema.parse(Object.fromEntries(formData));
    await updateJourneyLeg(parsedId.data, toInput(parsed), admin.id);
    updateTag(CONTENT_CACHE_TAGS.journey);
    target = editPath(parsedId.data, { ok: "updated" });
  } catch (error) {
    target = editPath(parsedId.data, { error: message(error) });
  }

  redirect(target);
}

export async function deleteJourneyAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/journey");

  const parsedId = idSchema.safeParse(formData.get("id"));
  if (!parsedId.success) redirect("/admin/journey");

  let target: string;
  try {
    await deleteJourneyLeg(parsedId.data, admin.id);
    updateTag(CONTENT_CACHE_TAGS.journey);
    target = listPath({ ok: "deleted" });
  } catch (error) {
    target = listPath({ error: message(error) });
  }

  redirect(target);
}

export async function restoreJourneyAction() {
  const admin = await requireCapabilityAction("content:write", "/admin/journey");

  let target: string;
  try {
    const count = await restoreDefaultJourneyLegs(admin.id);
    updateTag(CONTENT_CACHE_TAGS.journey);
    target = listPath({ ok: "restored", count: String(count) });
  } catch (error) {
    target = listPath({ error: message(error) });
  }

  redirect(target);
}
