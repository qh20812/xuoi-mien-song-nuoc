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
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { homePageData } from "@/lib/fixtures/home";
import { closingImage, heroImage } from "@/lib/fixtures/home-media";
import { siteSettings } from "@/lib/fixtures/site";
import { listHomeCuisines } from "@/server/content/public-cuisines";
import { listHomeDestinations } from "@/server/content/public-destinations";
import { listHomeFaqs } from "@/server/content/public-faqs";

export const metadata: Metadata = {
  title: {
    absolute: "Xuôi Miền Sông Nước – Mùa 5 | U Minh Hạ – Đất Mũi",
  },
  description:
    "Mùa 5: 3 ngày 2 đêm khám phá U Minh Hạ – Đất Mũi Cà Mau. Tour miền Tây từ Sài Gòn: chợ nổi Cái Răng, rừng tràm, mốc tọa độ cực Nam. Đặt giữ chỗ online, xác nhận qua điện thoại/Zalo.",
};

export default async function HomePage() {
  const [destinations, cuisines, faqs] = await Promise.all([
    listHomeDestinations(4),
    listHomeCuisines(6),
    listHomeFaqs(),
  ]);

  return (
    <>
      <HeroSection image={heroImage} />
      <ProgramIntroSection />
      <PromiseStrip />
      <FeaturedToursSection tours={homePageData.tours} />
      <JourneySection legs={homePageData.journey} />
      <DestinationsSection destinations={destinations} />
      <CuisineSection cuisines={cuisines} />
      <FaqSection faqs={faqs} settings={siteSettings} />
      <HomeCtaSection image={closingImage} settings={siteSettings} />
      <ScrollReveal />
    </>
  );
}
