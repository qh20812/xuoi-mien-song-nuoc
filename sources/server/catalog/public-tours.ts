import { cacheLife, cacheTag } from "next/cache";
import { CONTENT_CACHE_TAGS } from "@/lib/content/cache-tags";
import type { PostRelatedTour } from "@/lib/contracts/post";
import type { TourDetailData, TourListingData } from "@/lib/contracts/tour";
import {
  queryPublicTourBySlug,
  queryPublicTourDetails,
  queryPublicTourSlugs,
  queryPublicTours,
  queryPublicTourSummaries,
} from "./tours-query";

export type { TourDetailData, TourListingData };

export async function listPublicTours(): Promise<TourListingData[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.tours);

  return queryPublicTours();
}

export async function getPublicTourBySlug(
  slug: string,
): Promise<TourDetailData | null> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.tours);

  return queryPublicTourBySlug(slug);
}

export async function listPublicTourDetails(): Promise<TourDetailData[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.tours);

  return queryPublicTourDetails();
}

export async function listPublicTourSummaries(): Promise<PostRelatedTour[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.tours);

  return queryPublicTourSummaries();
}

export async function listPublicTourSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.tours);

  return queryPublicTourSlugs();
}
