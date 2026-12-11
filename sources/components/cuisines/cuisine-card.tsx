import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images, MapPin } from "lucide-react";
import { ExpandableText } from "@/components/ui/expandable-text";
import type { CuisineListingData } from "@/lib/contracts/cuisine";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type CuisineCardProps = {
  cuisine: CuisineListingData;
  total: number;
  variant: "lead" | "wide" | "compact";
};

function visualClass(variant: CuisineCardProps["variant"]) {
  if (variant === "lead") return "aspect-[4/3] lg:aspect-auto lg:min-h-[420px]";
  if (variant === "wide") return "aspect-[16/9]";
  return "aspect-[4/3]";
}

function imageSizes(variant: CuisineCardProps["variant"]) {
  if (variant === "lead") return "(min-width: 1024px) 56vw, 100vw";
  if (variant === "wide") return "(min-width: 1024px) 45vw, 100vw";
  return "(min-width: 1024px) 28vw, 100vw";
}

function CuisineVisual({
  cuisine,
  variant,
}: {
  cuisine: CuisineListingData;
  variant: CuisineCardProps["variant"];
}) {
  return (
    <div
      className={cn(
        "relative h-full overflow-hidden bg-surface-warm/40",
        visualClass(variant),
      )}
    >
      {cuisine.image ? (
        <Image
          src={cuisine.image.src}
          alt={cuisine.image.alt}
          fill
          priority={variant === "lead"}
          sizes={imageSizes(variant)}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full min-h-40 flex-col items-center justify-center gap-3 p-8 text-center">
          <Images aria-hidden="true" className="size-7 text-sage" />
          <span className="font-mono text-[0.68rem] tracking-[0.1em] text-sage uppercase">
            Chưa có ảnh món
          </span>
          <span className="max-w-56 text-sm leading-6 text-sage">
            {cuisine.name}
          </span>
        </div>
      )}
    </div>
  );
}

function RelatedTours({ cuisine }: { cuisine: CuisineListingData }) {
  if (cuisine.tourRefs.length === 0) {
    return <span className="text-xs text-sage">Ngoài lịch trình hiện tại</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[0.68rem] text-sage">Có trong:</span>
      {cuisine.tourRefs.map((tour) => (
        <Link
          key={tour.code}
          href={routes.tourDetail(tour.slug)}
          title={tour.name}
          className="rounded-[8px] border border-white/40 bg-white/30 px-2 py-0.5 font-mono text-[0.65rem] text-clay transition-colors hover:border-clay/40 hover:bg-clay-soft/40"
        >
          {tour.code}
        </Link>
      ))}
    </div>
  );
}

function DetailLink({ cuisine }: { cuisine: CuisineListingData }) {
  return (
    <Link
      href={routes.cuisineDetail(cuisine.slug)}
      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-clay transition-colors hover:text-clay-hover"
    >
      Xem chi tiết món ăn
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

function WhereToEat({ cuisine }: { cuisine: CuisineListingData }) {
  return (
    <div>
      <span className="text-[0.68rem] font-semibold tracking-[0.1em] text-sage uppercase">
        Nơi thưởng thức
      </span>
      <p className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-ink">
        <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-clay" />
        {cuisine.whereToEat}
      </p>
    </div>
  );
}

function CuisineTags({ cuisine }: { cuisine: CuisineListingData }) {
  const serial = `${String(cuisine.sortOrder).padStart(2, "0")}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-mono text-xl font-medium text-clay">{serial}</span>
      <span className="rounded-full border border-white/40 bg-white/35 px-2.5 py-1 text-[0.68rem] font-medium text-ink">
        {cuisine.province}
      </span>
    </div>
  );
}

export function CuisineCard({ cuisine, total, variant }: CuisineCardProps) {
  const serial = `${String(cuisine.sortOrder).padStart(2, "0")} / ${String(
    total,
  ).padStart(2, "0")}`;

  if (variant === "lead") {
    return (
      <article className="glass-regular group grid grid-cols-1 overflow-hidden rounded-[28px] lg:grid-cols-12">
        {cuisine.image ? (
          <Link
            href={routes.cuisineDetail(cuisine.slug)}
            className="block lg:col-span-7"
            aria-label={`Xem ${cuisine.name}`}
          >
            <CuisineVisual cuisine={cuisine} variant={variant} />
          </Link>
        ) : null}

        <div
          className={cn(
            "flex flex-col justify-between p-6 md:p-9 lg:p-11",
            cuisine.image ? "lg:col-span-5" : "lg:col-span-12",
          )}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-2xl font-medium tracking-tight text-clay">
                {serial}
              </span>
              <span className="rounded-full border border-white/50 bg-white/40 px-3 py-1 text-xs font-medium text-ink">
                {cuisine.province}
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] font-semibold text-ink">
              <Link
                href={routes.cuisineDetail(cuisine.slug)}
                className="transition-colors hover:text-clay"
              >
                {cuisine.name}
              </Link>
            </h2>
            <ExpandableText
              text={cuisine.description}
              lines={3}
              className="mt-4"
              textClassName="max-w-[62ch] text-base leading-7 text-ink md:text-lg"
            />
          </div>

          <div className="mt-6 border-t border-white/30 pt-4">
            <WhereToEat cuisine={cuisine} />
          </div>

          <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-white/30 pt-4">
            <RelatedTours cuisine={cuisine} />
            <DetailLink cuisine={cuisine} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="glass-static group flex h-full flex-col rounded-[24px] p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/80 md:p-7">
      <CuisineTags cuisine={cuisine} />

      <Link
        href={routes.cuisineDetail(cuisine.slug)}
        className="mt-3 block overflow-hidden rounded-[18px]"
        aria-label={`Xem ${cuisine.name}`}
      >
        <CuisineVisual cuisine={cuisine} variant={variant} />
      </Link>

      <h3
        className={cn(
          "mt-4 font-display leading-tight font-semibold text-ink",
          variant === "wide" ? "text-2xl md:text-[1.7rem]" : "text-xl",
        )}
      >
        <Link
          href={routes.cuisineDetail(cuisine.slug)}
          className="transition-colors hover:text-clay"
        >
          {cuisine.name}
        </Link>
      </h3>

      <ExpandableText
        text={cuisine.description}
        lines={3}
        className="mt-3 flex-1"
        textClassName="text-sm leading-6 text-sage"
      />

      <div className="mt-5 border-t border-white/30 pt-4">
        <WhereToEat cuisine={cuisine} />
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/30 pt-4">
        <RelatedTours cuisine={cuisine} />
        <DetailLink cuisine={cuisine} />
      </div>
    </article>
  );
}
