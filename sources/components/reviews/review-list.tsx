import Link from "next/link";
import { ExpandableText } from "@/components/ui/expandable-text";
import type { PublicReview, RatingSummary } from "@/server/reviews/public-reviews";
import { formatDateVN } from "@/lib/format";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type ReviewListProps = {
  reviews: PublicReview[];
  summary: RatingSummary;
  title?: string;
  description?: string;
  showTourLink?: boolean;
  className?: string;
};

function Stars({ rating }: { rating: number }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span aria-label={`${rating} trên 5 sao`} className="text-clay">
      {"★".repeat(rounded)}
      <span className="text-line">{"★".repeat(5 - rounded)}</span>
    </span>
  );
}

export function ReviewList({
  reviews,
  summary,
  title = "Khách đánh giá",
  description = "Đánh giá đã được duyệt trước khi hiển thị.",
  showTourLink = false,
  className,
}: ReviewListProps) {
  if (reviews.length === 0) return null;

  return (
    <section id="danh-gia" className={cn("scroll-mt-24", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-clay uppercase">
            Cảm nhận
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.5rem,3vw,2rem)] leading-tight font-semibold text-ink">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-sage">{description}</p>
        </div>

        {summary.count > 0 ? (
          <div className="rounded-[14px] border border-white/50 bg-white/40 px-4 py-3 text-right">
            <p className="font-display text-2xl leading-none font-semibold text-ink tabular-nums">
              {summary.average.toFixed(1)}
              <span className="text-sm font-normal text-sage">/5</span>
            </p>
            <p className="mt-1 text-[12px] text-sage">
              {summary.count} đánh giá đã duyệt
            </p>
          </div>
        ) : null}
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex flex-col rounded-[16px] border border-white/45 bg-white/35 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-ink">
                  {review.authorName}
                </p>
                <p className="mt-1 text-[12px] text-sage">
                  {formatDateVN(review.createdAt.slice(0, 10))}
                  {showTourLink && review.tourSlug && review.tourName ? (
                    <>
                      {" · "}
                      <Link
                        href={routes.tourDetail(review.tourSlug)}
                        className="font-medium text-clay underline-offset-4 hover:underline"
                      >
                        {review.tourName}
                      </Link>
                    </>
                  ) : null}
                </p>
              </div>
              <Stars rating={review.rating} />
            </div>

            <ExpandableText
              text={review.comment}
              lines={4}
              clampOnDesktop
              className="mt-3"
              textClassName="text-[13px] leading-6 whitespace-pre-line text-sage md:text-left"
            />

            {review.adminReply ? (
              <div className="mt-3 rounded-[10px] border border-white/40 bg-white/35 p-3">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                  Phản hồi từ Xuôi Miền Sông Nước
                </p>
                <p className="mt-1 text-[13px] leading-6 whitespace-pre-line text-ink text-justify">
                  {review.adminReply}
                </p>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
