import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { ExpandableText } from "@/components/ui/expandable-text";
import type { PostListingData } from "@/lib/contracts/post";
import { formatDateVN } from "@/lib/format";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type PostCardProps = {
  post: PostListingData;
  variant: "lead" | "standard" | "compact";
};

export function PostCard({ post, variant }: PostCardProps) {
  const isLead = variant === "lead";
  const isCompact = variant === "compact";
  const articleHref = routes.postDetail(post.slug);

  const meta = (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-sage">
      <span className="rounded-full border border-white/40 bg-white/35 px-2.5 py-1 font-medium text-ink">
        {post.topicLabel}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays aria-hidden="true" className="size-3.5" />
        {formatDateVN(post.publishedDate)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock3 aria-hidden="true" className="size-3.5" />
        {post.readingMinutes} phút đọc
      </span>
    </div>
  );

  const image = (
    <div
      className={cn(
        "relative overflow-hidden bg-surface-warm/40",
        isLead
          ? "aspect-[4/3] lg:h-full lg:min-h-[440px] lg:aspect-auto"
          : isCompact
            ? "aspect-[4/3]"
            : "aspect-[16/9]",
      )}
    >
      <Image
        src={post.coverImage.src}
        alt={post.coverImage.alt}
        fill
        priority={isLead}
        sizes={
          isLead
            ? "(min-width: 1024px) 58vw, 100vw"
            : isCompact
              ? "(min-width: 1024px) 34vw, 100vw"
              : "(min-width: 1024px) 42vw, 100vw"
        }
        className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />
    </div>
  );

  if (isLead) {
    return (
      <article className="glass-regular group overflow-hidden rounded-[24px] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/80">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <Link
            href={articleHref}
            className="block lg:col-span-7"
            aria-label={`Đọc ${post.title}`}
          >
            {image}
          </Link>

          <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-9">
            {meta}
            <div className="mt-5">
              <h2 className="font-display text-[clamp(1.9rem,3.8vw,2.8rem)] leading-[1.06] font-semibold text-ink">
                <Link href={articleHref} className="transition-colors hover:text-clay">
                  {post.title}
                </Link>
              </h2>
              <ExpandableText
                text={post.excerpt}
                lines={3}
                className="mt-4"
                textClassName="text-sm leading-7 text-sage md:text-base"
              />
            </div>
            <Link
              href={articleHref}
              className="mt-6 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-clay transition-colors hover:text-clay-hover"
            >
              Đọc toàn bộ bài viết
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="glass-static group flex h-full flex-col overflow-hidden rounded-[24px] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/80">
      <Link href={articleHref} aria-label={`Đọc ${post.title}`}>
        {image}
      </Link>
      <div className={cn("flex flex-1 flex-col", isCompact ? "p-4 md:p-5" : "p-5 md:p-6")}>
        {meta}
        <h3
          className={cn(
            "mt-4 font-display leading-snug font-semibold text-ink",
            isCompact ? "text-lg md:text-xl" : "text-xl md:text-2xl",
          )}
        >
          <Link href={articleHref} className="transition-colors hover:text-clay">
            {post.title}
          </Link>
        </h3>
        <ExpandableText
          text={post.excerpt}
          lines={3}
          className="mt-2 flex-1"
          textClassName="text-sm leading-6 text-sage"
        />
        <Link
          href={articleHref}
          className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-clay transition-colors hover:text-clay-hover"
        >
          Đọc bài viết
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
