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
    <section className="py-16 md:py-24">
      <Container>
        <div className="glass-static rounded-[28px] p-6 md:p-10">
          <ReviewList
            reviews={reviews}
            summary={summary}
            title="Người đi rồi kể lại"
            description="Những cảm nhận thật từ khách đã đi tour, được duyệt trước khi đăng."
            showTourLink
          />
        </div>
      </Container>
    </section>
  );
}
