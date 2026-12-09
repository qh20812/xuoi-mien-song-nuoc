"use client";

import { useMemo, useState } from "react";
import { RotateCcw, SearchX } from "lucide-react";
import { PostCard } from "@/components/posts/post-card";
import type { PostListingData, PostTopic } from "@/lib/contracts/post";
import { asymmetricRowLayout } from "@/lib/layout/asymmetric-rows";
import { POST_TOPICS } from "@/lib/posts/listing";
import { cn } from "@/lib/utils";

type PostCatalogProps = {
  posts: PostListingData[];
};

const SPAN_CLASS = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
} as const;

function PostRows({ posts }: { posts: PostListingData[] }) {
  if (posts.length === 0) return null;

  if (posts.length === 1) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <PostCard post={posts[0]!} variant="standard" />
      </div>
    );
  }

  const layout = asymmetricRowLayout(posts.length);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {posts.map((post, index) => {
        const item = layout[index]!;

        return (
          <div key={post.slug} className={SPAN_CLASS[item.span]}>
            <PostCard
              post={post}
              variant={item.variant === "compact" ? "compact" : "standard"}
            />
          </div>
        );
      })}
    </div>
  );
}

export function PostCatalog({ posts }: PostCatalogProps) {
  const [activeTopic, setActiveTopic] = useState<"all" | PostTopic>("all");

  const filters = useMemo(
    () => [
      { value: "all" as const, label: "Tất cả bài viết", count: posts.length },
      ...POST_TOPICS.map((topic) => ({
        value: topic.value,
        label: topic.label,
        count: posts.filter((post) => post.topic === topic.value).length,
      })),
    ],
    [posts],
  );

  const visiblePosts = useMemo(
    () =>
      activeTopic === "all"
        ? posts
        : posts.filter((post) => post.topic === activeTopic),
    [activeTopic, posts],
  );

  const lead =
    visiblePosts.find((post) => post.isFeatured === true) ??
    visiblePosts[0] ??
    null;
  const secondary =
    activeTopic === "all"
      ? posts.filter((post) => post.slug !== lead?.slug)
      : [];

  return (
    <div className="flex flex-col gap-8">
      <div className="glass-thin flex flex-wrap items-center justify-between gap-4 rounded-[22px] p-4">
        <div
          role="group"
          aria-label="Lọc bài viết theo chủ đề"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const active = filter.value === activeTopic;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTopic(filter.value)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-[8px] px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none",
                  active
                    ? "glass-primary text-contrast-on-accent"
                    : "bg-white/35 text-ink hover:bg-white/55",
                )}
              >
                {filter.label}
                <span
                  className={cn(
                    "text-[0.65rem]",
                    active ? "text-surface/60" : "text-sage",
                  )}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-sage">
          {visiblePosts.length} bài viết theo chủ đề đang chọn
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visiblePosts.length} bài viết phù hợp.
      </p>

      {visiblePosts.length === 0 ? (
        <section className="glass-static mx-auto flex max-w-xl flex-col items-center rounded-[24px] border-dashed p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-white/40 text-sage">
            <SearchX aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 font-display text-xl font-semibold text-ink">
            Không có bài viết theo chủ đề này
          </h2>
          <p className="mt-2 text-sm leading-6 text-sage">
            Hiện có {posts.length} bài viết trong cẩm nang.
          </p>
          <button
            type="button"
            onClick={() => setActiveTopic("all")}
            className="glass-primary mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-[14px] px-5 text-sm font-semibold text-contrast-on-accent transition-colors hover:bg-clay-hover"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Xem tất cả {posts.length} bài
          </button>
        </section>
      ) : null}

      {visiblePosts.length > 0 && activeTopic === "all" && lead ? (
        <div className="flex flex-col gap-8">
          <PostCard post={lead} variant="lead" />
          <PostRows posts={secondary} />
        </div>
      ) : null}

      {visiblePosts.length > 0 && activeTopic !== "all" ? (
        visiblePosts.length === 1 ? (
          <PostCard post={visiblePosts[0]!} variant="lead" />
        ) : (
          <PostRows posts={visiblePosts} />
        )
      ) : null}
    </div>
  );
}
