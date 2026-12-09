import type { Metadata } from "next";
import { CuisineSection } from "@/components/home/cuisine-section";
import { DestinationsSection } from "@/components/home/destinations-section";
import { FaqSection } from "@/components/home/faq-section";
import { FeaturedToursSection } from "@/components/home/featured-tours-section";
import { HeroSection } from "@/components/home/hero-section";
import { HomeCtaSection } from "@/components/home/home-cta-section";
import { JourneySection } from "@/components/home/journey-section";
import { ProgramIntroSection } from "@/components/home/program-intro-section";
import { PromiseStrip } from "@/components/home/promise-strip";
import { HomeReviewsSection } from "@/components/home/reviews-section";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { closingImage, heroMedia } from "@/lib/fixtures/home-media";
import { showProgramIntroOnHome } from "@/lib/fixtures/program";
import { siteSettings } from "@/lib/fixtures/site";
import { listPublicTours } from "@/server/catalog/public-tours";
import { listHomeCuisines } from "@/server/content/public-cuisines";
import { listHomeDestinations } from "@/server/content/public-destinations";
import { listHomeFaqs } from "@/server/content/public-faqs";
import { listJourneyLegs } from "@/server/content/public-journey";
import {
  getSiteRatingSummary,
  listHomeReviews,
} from "@/server/reviews/public-reviews";

export const metadata: Metadata = {
  title: {
    absolute: "Xuôi Miền Sông Nước – Mùa 5 | U Minh Hạ – Đất Mũi",
  },
  description:
    "Mùa 5: 3 ngày 2 đêm khám phá U Minh Hạ – Đất Mũi Cà Mau. Tour miền Tây từ Sài Gòn: chợ nổi Cái Răng, rừng tràm, mốc tọa độ cực Nam. Đặt giữ chỗ online, xác nhận qua Zalo.",
};

export default async function HomePage() {
  const [destinations, cuisines, faqs, reviews, reviewSummary, journey, tours] =
    await Promise.all([
      listHomeDestinations(4),
      listHomeCuisines(6),
      listHomeFaqs(),
      listHomeReviews(3),
      getSiteRatingSummary(),
      listJourneyLegs(),
      listPublicTours(),
    ]);

  const homeTours = tours.slice(0, 3).map((tour) => ({
    code: tour.code,
    slug: tour.slug,
    name: tour.name,
    summary: tour.summary,
    durationDays: tour.durationDays,
    durationNights: tour.durationNights,
    priceFrom: tour.priceFrom,
    image: tour.image,
    nextDeparture: tour.nextDeparture,
    highlights: tour.highlights,
  }));

  return (
    <>
      <HeroSection media={heroMedia} />
      {showProgramIntroOnHome ? <ProgramIntroSection /> : null}
      <PromiseStrip />
      <FeaturedToursSection tours={homeTours} />
      <JourneySection legs={journey} />
      <DestinationsSection destinations={destinations} />
      <CuisineSection cuisines={cuisines} />
      <HomeReviewsSection reviews={reviews} summary={reviewSummary} />
      <FaqSection faqs={faqs} settings={siteSettings} />
      <HomeCtaSection image={closingImage} settings={siteSettings} />
      <ScrollReveal />
    </>
  );
}
