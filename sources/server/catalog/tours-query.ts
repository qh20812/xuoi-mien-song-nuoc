import type { Prisma } from "@prisma/client";
import type { ImageAsset } from "@/lib/contracts/home";
import type { PostRelatedTour } from "@/lib/contracts/post";
import type {
  ItinerarySlot,
  TourDetailData,
  TourDepartureOption,
  TourItineraryDay,
  TourItineraryItem,
  TourListingData,
} from "@/lib/contracts/tour";
import { toStringArray } from "@/lib/content/mappers";
import { toImageAsset } from "@/lib/images";
import prisma from "@/lib/prisma";
import { getBookingSettings } from "@/server/settings/get-booking-settings";
import {
  DEPARTURE_SELECT,
  toDepartureOption,
  type CatalogDepartureRow,
} from "./dto";
import {
  bookableFrom,
  isBookableDeparture,
  type BookableWindow,
} from "./is-bookable";

const TOUR_FALLBACK_IMAGE_SRC = "/images/23-xuong-may-tren-kenh-phu-sa.webp";

const TOUR_LIST_SELECT = {
  id: true,
  code: true,
  slug: true,
  name: true,
  tagline: true,
  summary: true,
  durationDays: true,
  durationNights: true,
  basePriceAdult: true,
  basePriceChild: true,
  coverImageUrl: true,
  highlights: true,
  isFeatured: true,
  sortOrder: true,
} satisfies Prisma.TourSelect;

const TOUR_DETAIL_SELECT = {
  ...TOUR_LIST_SELECT,
  description: true,
  childAgeNote: true,
  includes: true,
  excludes: true,
  cancellationPolicy: true,
  packingNotes: true,
  gallery: true,
  seoTitle: true,
  seoDescription: true,
  ogImageUrl: true,
  itineraryDays: {
    orderBy: { dayNumber: "asc" },
    select: {
      dayNumber: true,
      title: true,
      meals: true,
      hotel: true,
      items: {
        orderBy: { sortOrder: "asc" },
        select: { slot: true, title: true, content: true },
      },
    },
  },
} satisfies Prisma.TourSelect;

type TourListRow = Prisma.TourGetPayload<{ select: typeof TOUR_LIST_SELECT }>;
type TourDetailRow = Prisma.TourGetPayload<{ select: typeof TOUR_DETAIL_SELECT }>;
type DepartureRowWithTour = CatalogDepartureRow & { tourId: number };

function coverImage(row: { name: string; coverImageUrl: string | null }): ImageAsset {
  return (
    toImageAsset(row.coverImageUrl, row.name) ?? {
      src: TOUR_FALLBACK_IMAGE_SRC,
      alt: row.name,
    }
  );
}

function toGallery(value: unknown, fallbackAlt: string): ImageAsset[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item): ImageAsset[] => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const src =
      typeof record.url === "string"
        ? record.url
        : typeof record.src === "string"
          ? record.src
          : null;
    const alt =
      typeof record.alt === "string" && record.alt.trim()
        ? record.alt
        : fallbackAlt;
    const asset = toImageAsset(src, alt);
    return asset ? [asset] : [];
  });
}

function toMeals(value: unknown): TourItineraryDay["meals"] {
  const record =
    value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};

  return {
    breakfast: typeof record.breakfast === "string" ? record.breakfast : "",
    lunch: typeof record.lunch === "string" ? record.lunch : "",
    dinner: typeof record.dinner === "string" ? record.dinner : "",
  };
}

function toItineraryDay(row: TourDetailRow["itineraryDays"][number]): TourItineraryDay {
  return {
    dayNumber: row.dayNumber,
    title: row.title,
    meals: toMeals(row.meals),
    hotel: row.hotel,
    items: row.items.map(
      (item): TourItineraryItem => ({
        slot: item.slot as ItinerarySlot,
        title: item.title,
        content: item.content ?? "",
      }),
    ),
  };
}

async function loadWindow(): Promise<BookableWindow> {
  const settings = await getBookingSettings();
  return { minDaysAhead: settings.minDaysAhead, now: new Date() };
}

/**
 * Lấy chuyến của nhiều tour trong **một** query, thay vì gọi
 * `getBookableDepartures` cho từng tour (N+1 round-trip tới DB).
 */
async function loadDeparturesByTour(
  tourIds: number[],
  window: BookableWindow,
): Promise<Map<number, DepartureRowWithTour[]>> {
  const result = new Map<number, DepartureRowWithTour[]>();
  if (tourIds.length === 0) return result;

  const rows = await prisma.tourDeparture.findMany({
    where: {
      tourId: { in: tourIds },
      status: "open",
      departureDate: { gte: bookableFrom(window) },
    },
    orderBy: { departureDate: "asc" },
    select: { ...DEPARTURE_SELECT, tourId: true },
  });

  for (const row of rows) {
    const list = result.get(row.tourId) ?? [];
    list.push(row);
    result.set(row.tourId, list);
  }

  return result;
}

function optionsForTour(
  tour: { basePriceAdult: number; basePriceChild: number },
  rows: DepartureRowWithTour[] | undefined,
  window: BookableWindow,
): TourDepartureOption[] {
  return (rows ?? [])
    .filter((departure) =>
      isBookableDeparture(
        {
          tourStatus: "published",
          status: departure.status,
          departureDate: departure.departureDate,
          seatsTaken: departure.seatsTaken,
          capacityTotal: departure.capacityTotal,
        },
        window,
      ),
    )
    .map((departure) => toDepartureOption(departure, tour));
}

function toListing(
  row: TourListRow,
  departures: TourDepartureOption[],
): TourListingData {
  const next = departures[0] ?? null;

  return {
    code: row.code,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? "",
    summary: row.summary ?? "",
    durationDays: row.durationDays,
    durationNights: row.durationNights,
    priceFrom: next?.priceAdult ?? row.basePriceAdult,
    image: coverImage(row),
    nextDeparture: next
      ? { date: next.date, seatsRemaining: next.seatsRemaining }
      : null,
    highlights: toStringArray(row.highlights),
  };
}

function toDetail(
  row: TourDetailRow,
  departures: TourDepartureOption[],
): TourDetailData {
  return {
    code: row.code,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? "",
    summary: row.summary ?? "",
    description: row.description ?? "",
    durationDays: row.durationDays,
    durationNights: row.durationNights,
    priceAdult: row.basePriceAdult,
    priceChild: row.basePriceChild,
    childAgeNote: row.childAgeNote ?? "",
    highlights: toStringArray(row.highlights),
    includes: toStringArray(row.includes),
    excludes: toStringArray(row.excludes),
    cancellationPolicy: row.cancellationPolicy ?? "",
    packingNotes: row.packingNotes ?? "",
    coverImage: coverImage(row),
    gallery: toGallery(row.gallery, row.name),
    itineraryDays: row.itineraryDays.map(toItineraryDay),
    departures,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    ogImage: toImageAsset(row.ogImageUrl, row.name),
  };
}

/**
 * Query thô, không cache — dùng trong loader `"use cache"` và test DB.
 * Chỉ tour published mới xuất hiện ở storefront.
 */
export async function queryPublicTours(): Promise<TourListingData[]> {
  const window = await loadWindow();
  const rows = await prisma.tour.findMany({
    where: { status: "published" },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { id: "asc" }],
    select: TOUR_LIST_SELECT,
  });

  const departures = await loadDeparturesByTour(
    rows.map((row) => row.id),
    window,
  );

  return rows.map((row) =>
    toListing(row, optionsForTour(row, departures.get(row.id), window)),
  );
}

/** Query thô, không cache. */
export async function queryPublicTourBySlug(
  slug: string,
): Promise<TourDetailData | null> {
  const window = await loadWindow();
  const row = await prisma.tour.findFirst({
    where: { slug, status: "published" },
    select: TOUR_DETAIL_SELECT,
  });

  if (!row) return null;

  const departures = await loadDeparturesByTour([row.id], window);
  return toDetail(row, optionsForTour(row, departures.get(row.id), window));
}

/** Query thô, không cache. */
export async function queryPublicTourDetails(): Promise<TourDetailData[]> {
  const window = await loadWindow();
  const rows = await prisma.tour.findMany({
    where: { status: "published" },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { id: "asc" }],
    select: TOUR_DETAIL_SELECT,
  });

  const departures = await loadDeparturesByTour(
    rows.map((row) => row.id),
    window,
  );

  return rows.map((row) =>
    toDetail(row, optionsForTour(row, departures.get(row.id), window)),
  );
}

/** Query thô, không cache — dùng cho CTA tour liên quan. */
export async function queryPublicTourSummaries(): Promise<PostRelatedTour[]> {
  const tours = await queryPublicTours();

  return tours.map((tour) => ({
    code: tour.code,
    slug: tour.slug,
    name: tour.name,
    summary: tour.summary,
    durationDays: tour.durationDays,
    durationNights: tour.durationNights,
    priceAdult: tour.priceFrom,
    coverImage: tour.image,
    departures: tour.nextDeparture
      ? [{ date: tour.nextDeparture.date, priceAdult: tour.priceFrom }]
      : [],
  }));
}

/** Query thô, không cache. */
export async function queryPublicTourSlugs(): Promise<string[]> {
  const rows = await prisma.tour.findMany({
    where: { status: "published" },
    orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { id: "asc" }],
    select: { slug: true },
  });

  return rows.map((row) => row.slug);
}
