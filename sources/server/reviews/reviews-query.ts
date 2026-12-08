import type { Prisma } from "@prisma/client";
import prisma from "@/lib/prisma";

export type PublicReview = {
  id: number;
  authorName: string;
  rating: number;
  comment: string;
  adminReply: string | null;
  isFeatured: boolean;
  tourName: string | null;
  tourSlug: string | null;
  createdAt: string;
};

export type RatingSummary = {
  average: number;
  count: number;
};

const PUBLIC_REVIEW_SELECT = {
  id: true,
  authorName: true,
  rating: true,
  comment: true,
  adminReply: true,
  isFeatured: true,
  createdAt: true,
  tour: { select: { name: true, slug: true } },
} satisfies Prisma.ReviewSelect;

type ReviewRow = Prisma.ReviewGetPayload<{ select: typeof PUBLIC_REVIEW_SELECT }>;

function toPublicReview(row: ReviewRow): PublicReview {
  return {
    id: row.id,
    authorName: row.authorName,
    rating: row.rating,
    comment: row.comment ?? "",
    adminReply: row.adminReply,
    isFeatured: row.isFeatured,
    tourName: row.tour?.name ?? null,
    tourSlug: row.tour?.slug ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}

function clampLimit(limit: number): number {
  return Math.min(50, Math.max(1, Math.trunc(limit)));
}

function roundRating(value: number | null): number {
  return value === null ? 0 : Math.round(value * 10) / 10;
}

/** Query thô, không cache — dùng trong loader `"use cache"` và test DB. */
export async function queryApprovedReviewsForTour(
  tourId: number,
  limit = 10,
): Promise<PublicReview[]> {
  const rows = await prisma.review.findMany({
    where: { tourId, status: "approved", comment: { not: null } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: clampLimit(limit),
    select: PUBLIC_REVIEW_SELECT,
  });

  return rows.filter((row) => row.comment?.trim()).map(toPublicReview);
}

/** Query thô, không cache — dùng khi trang public chỉ có slug tour. */
export async function queryApprovedReviewsForTourSlug(
  slug: string,
  limit = 10,
): Promise<PublicReview[]> {
  const rows = await prisma.review.findMany({
    where: { tour: { slug }, status: "approved", comment: { not: null } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: clampLimit(limit),
    select: PUBLIC_REVIEW_SELECT,
  });

  return rows.filter((row) => row.comment?.trim()).map(toPublicReview);
}

/** Query thô, không cache. */
export async function queryHomeReviews(limit = 6): Promise<PublicReview[]> {
  const rows = await prisma.review.findMany({
    where: { status: "approved", comment: { not: null } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: clampLimit(limit),
    select: PUBLIC_REVIEW_SELECT,
  });

  return rows.filter((row) => row.comment?.trim()).map(toPublicReview);
}

/** Query thô, không cache. */
export async function queryTourRatingSummary(
  tourId: number,
): Promise<RatingSummary> {
  const result = await prisma.review.aggregate({
    where: { tourId, status: "approved" },
    _avg: { rating: true },
    _count: { _all: true },
  });

  return {
    average: roundRating(result._avg.rating),
    count: result._count._all,
  };
}

/** Query thô, không cache. */
export async function queryTourRatingSummaryBySlug(
  slug: string,
): Promise<RatingSummary> {
  const result = await prisma.review.aggregate({
    where: { tour: { slug }, status: "approved" },
    _avg: { rating: true },
    _count: { _all: true },
  });

  return {
    average: roundRating(result._avg.rating),
    count: result._count._all,
  };
}

/** Query thô, không cache. */
export async function querySiteRatingSummary(): Promise<RatingSummary> {
  const result = await prisma.review.aggregate({
    where: { status: "approved" },
    _avg: { rating: true },
    _count: { _all: true },
  });

  return {
    average: roundRating(result._avg.rating),
    count: result._count._all,
  };
}
