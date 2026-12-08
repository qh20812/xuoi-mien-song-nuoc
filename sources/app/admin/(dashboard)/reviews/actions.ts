"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireCapabilityAction } from "@/lib/auth/session";
import { CONTENT_CACHE_TAGS } from "@/lib/content/cache-tags";
import { isAppError } from "@/server/errors";
import {
  deleteReview,
  isAdminReviewStatus,
  setReviewFeatured,
  setReviewReply,
  setReviewStatus,
} from "@/server/reviews/admin-reviews";

const idSchema = z.coerce.number().int().positive();

function message(error: unknown): string {
  if (isAppError(error)) return error.message;
  if (error instanceof z.ZodError) return error.issues[0]?.message ?? "Dữ liệu không hợp lệ";
  return "Không lưu được, vui lòng thử lại";
}

function back(ok?: string, error?: unknown): string {
  return error !== undefined
    ? `/admin/reviews?error=${encodeURIComponent(message(error))}`
    : ok
      ? `/admin/reviews?ok=${ok}`
      : "/admin/reviews";
}

export async function setReviewStatusAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/reviews");
  const status = formData.get("status");

  let target: string;
  try {
    const id = idSchema.parse(formData.get("reviewId"));
    if (!isAdminReviewStatus(status)) {
      throw new Error("Trạng thái không hợp lệ");
    }
    await setReviewStatus(id, status, admin.id);
    updateTag(CONTENT_CACHE_TAGS.reviews);
    target = back("status");
  } catch (error) {
    target = back(undefined, error);
  }

  redirect(target);
}

export async function toggleReviewFeaturedAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/reviews");

  let target: string;
  try {
    const id = idSchema.parse(formData.get("reviewId"));
    const isFeatured = formData.get("isFeatured") === "true";
    await setReviewFeatured(id, isFeatured, admin.id);
    updateTag(CONTENT_CACHE_TAGS.reviews);
    target = back("featured");
  } catch (error) {
    target = back(undefined, error);
  }

  redirect(target);
}

export async function setReviewReplyAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/reviews");

  let target: string;
  try {
    const id = idSchema.parse(formData.get("reviewId"));
    const reply = String(formData.get("adminReply") ?? "");
    await setReviewReply(id, reply, admin.id);
    updateTag(CONTENT_CACHE_TAGS.reviews);
    target = back("reply");
  } catch (error) {
    target = back(undefined, error);
  }

  redirect(target);
}

export async function deleteReviewAction(formData: FormData) {
  const admin = await requireCapabilityAction("content:write", "/admin/reviews");

  let target: string;
  try {
    const id = idSchema.parse(formData.get("reviewId"));
    await deleteReview(id, admin.id);
    updateTag(CONTENT_CACHE_TAGS.reviews);
    target = back("deleted");
  } catch (error) {
    target = back(undefined, error);
  }

  redirect(target);
}
