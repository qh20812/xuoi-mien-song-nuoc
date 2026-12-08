import { cacheLife, cacheTag } from "next/cache";
import { CONTENT_CACHE_TAGS } from "@/lib/content/cache-tags";
import type { JourneyLegData } from "@/lib/contracts/home";
import { queryJourneyLegs } from "./journey-query";

export async function listJourneyLegs(): Promise<JourneyLegData[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_CACHE_TAGS.journey);

  return queryJourneyLegs();
}
