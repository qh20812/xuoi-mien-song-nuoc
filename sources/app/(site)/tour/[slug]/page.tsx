import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingPolicy } from "@/components/tour-detail/booking-policy";
import { IncludedExcluded } from "@/components/tour-detail/included-excluded";
import { ItineraryTimeline } from "@/components/tour-detail/itinerary-timeline";
import { PackingNotes } from "@/components/tour-detail/packing-notes";
import { TourBooking } from "@/components/tour-detail/tour-booking";
import { TourCuisines } from "@/components/tour-detail/tour-cuisines";
import { TourDestinations } from "@/components/tour-detail/tour-destinations";
import { TourGallery } from "@/components/tour-detail/tour-gallery";
import { TourHeading } from "@/components/tour-detail/tour-heading";
import { TourOverview } from "@/components/tour-detail/tour-overview";
import { ReviewList } from "@/components/reviews/review-list";
import { Container } from "@/components/ui/container";
import { getPublicTourBySlug } from "@/server/catalog/public-tours";
import { listCuisinesForTour } from "@/server/content/public-cuisines";
import { listDestinationsForTour } from "@/server/content/public-destinations";
import { getSiteSettings } from "@/server/settings/get-site-settings";
import {
  getTourRatingSummaryBySlug,
  listApprovedReviewsForTourSlug,
} from "@/server/reviews/public-reviews";

type TourDetailPageProps = {
  params: Promise<{ slug: string }>;
};

// Trang chi tiết phụ thuộc trực tiếp vào slug; render động để DB trống vẫn build được.
export const instant = false;

export async function generateMetadata({
  params,
}: TourDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = await getPublicTourBySlug(slug);

  if (!tour) {
    return { title: "Không tìm thấy tour" };
  }

  const image = tour.ogImage ?? tour.coverImage;

  return {
    title: tour.seoTitle ?? tour.name,
    description: tour.seoDescription ?? tour.summary,
    openGraph: {
      title: tour.seoTitle ?? tour.name,
      description: tour.seoDescription ?? tour.summary,
      images: [{ url: image.src, alt: image.alt }],
      locale: "vi_VN",
      type: "website",
    },
  };
}

export default async function TourDetailPage({ params }: TourDetailPageProps) {
  const { slug } = await params;
  const tour = await getPublicTourBySlug(slug);

  if (!tour) notFound();

  const galleryImages = [
    tour.coverImage,
    ...tour.gallery.filter((image) => image.src !== tour.coverImage.src),
  ];

  // Nội dung, lịch khởi hành và cấu hình đặt tour đều đọc từ MySQL.
  const [settings, destinations, cuisines, reviews, reviewSummary] =
    await Promise.all([
      getSiteSettings(),
      listDestinationsForTour(tour.slug),
      listCuisinesForTour(tour.slug),
      listApprovedReviewsForTourSlug(tour.slug),
      getTourRatingSummaryBySlug(tour.slug),
    ]);

  return (
    <Container className="pt-6 pb-16 md:pt-8 md:pb-24">
      <TourHeading tour={tour} />
      <TourGallery images={galleryImages} />

      <TourBooking tour={tour} departures={tour.departures} settings={settings}>
        <div className="flex flex-col gap-12 md:gap-16">
          <TourOverview tour={tour} />
          <ItineraryTimeline tour={tour} />
          <TourDestinations destinations={destinations} />
          <TourCuisines cuisines={cuisines} />
          <ReviewList
            reviews={reviews}
            summary={reviewSummary}
            title={`Khách nói về ${tour.name}`}
          />
          <IncludedExcluded tour={tour} />
          <PackingNotes tour={tour} />
          <BookingPolicy settings={settings} />
        </div>
      </TourBooking>
    </Container>
  );
}
