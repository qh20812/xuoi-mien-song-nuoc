import { cacheLife, cacheTag } from "next/cache";
import { CONTENT_CACHE_TAGS } from "@/lib/content/cache-tags";
import {
  queryApprovedReviewsForTour,
  queryApprovedReviewsForTourSlug,
  queryHomeReviews,
  querySiteRatingSummary,
  queryTourRatingSummary,
  queryTourRatingSummaryBySlug,
  type PublicReview,
  type RatingSummary,
} from "./reviews-query";

export type { PublicReview, RatingSummary } from "./reviews-query";

export async function listApprovedReviewsForTour(
  tourId: number,
  limit = 10,
): Promise<PublicReview[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.reviews);

  return queryApprovedReviewsForTour(tourId, limit);
}

export async function listApprovedReviewsForTourSlug(
  slug: string,
  limit = 10,
): Promise<PublicReview[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.reviews);

  return queryApprovedReviewsForTourSlug(slug, limit);
}

export async function getTourRatingSummaryBySlug(
  slug: string,
): Promise<RatingSummary> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.reviews);

  return queryTourRatingSummaryBySlug(slug);
}

export async function listHomeReviews(limit = 6): Promise<PublicReview[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.reviews);

  return queryHomeReviews(limit);
}

export async function getTourRatingSummary(
  tourId: number,
): Promise<RatingSummary> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.reviews);

  return queryTourRatingSummary(tourId);
}

export async function getSiteRatingSummary(): Promise<RatingSummary> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.reviews);

  return querySiteRatingSummary();
}
