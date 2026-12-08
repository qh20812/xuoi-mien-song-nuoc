import type { JourneyLegData } from "@/lib/contracts/home";
import prisma from "@/lib/prisma";

/** Query thô, không cache — dùng trong loader `"use cache"` và test DB. */
export async function queryJourneyLegs(): Promise<JourneyLegData[]> {
  const rows = await prisma.journeyLeg.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({
    sortOrder: row.sortOrder,
    fromPlace: row.fromPlace,
    toPlace: row.toPlace,
    title: row.title,
    description: row.description ?? "",
    durationText: row.durationText,
    distanceKm: row.distanceKm,
    foodNote: row.foodNote,
  }));
}
