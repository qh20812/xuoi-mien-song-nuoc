import { Container } from "@/components/ui/container";
import { ReviewList } from "@/components/reviews/review-list";
import type { PublicReview, RatingSummary } from "@/server/reviews/public-reviews";

type HomeReviewsSectionProps = {
  reviews: PublicReview[];
  summary: RatingSummary;
};

export function HomeReviewsSection({ reviews, summary }: HomeReviewsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <section className="border-y border-line bg-surface py-16 md:py-24">
      <Container>
        <ReviewList
          reviews={reviews}
          summary={summary}
          title="Người đi rồi kể lại"
          description="Những cảm nhận thật từ khách đã đi tour, được duyệt trước khi đăng."
          showTourLink
        />
      </Container>
    </section>
  );
}
