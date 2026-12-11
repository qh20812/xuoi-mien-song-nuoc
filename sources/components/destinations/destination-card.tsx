import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images, Sun } from "lucide-react";
import { ExpandableText } from "@/components/ui/expandable-text";
import type { DestinationListingData } from "@/lib/contracts/destination";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type DestinationCardProps = {
  destination: DestinationListingData;
  variant: "lead" | "wide" | "compact";
};

function visualClass(variant: DestinationCardProps["variant"]) {
  if (variant === "lead") return "aspect-[4/3] lg:aspect-auto lg:min-h-[440px]";
  if (variant === "wide") return "aspect-[16/9]";
  return "aspect-[4/3]";
}

function imageSizes(variant: DestinationCardProps["variant"]) {
  if (variant === "lead") return "(min-width: 1024px) 56vw, 100vw";
  if (variant === "wide") return "(min-width: 1024px) 45vw, 100vw";
  return "(min-width: 1024px) 28vw, 100vw";
}

function DestinationVisual({
  destination,
  variant,
}: {
  destination: DestinationListingData;
  variant: DestinationCardProps["variant"];
}) {
  return (
    <div
      className={cn(
        "relative h-full overflow-hidden bg-surface-warm/40",
        visualClass(variant),
      )}
    >
      {destination.image ? (
        <Image
          src={destination.image.src}
          alt={destination.image.alt}
          fill
          priority={variant === "lead"}
          sizes={imageSizes(variant)}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full min-h-56 flex-col items-center justify-center gap-3 p-8 text-center">
          <Images aria-hidden="true" className="size-7 text-sage" />
          <span className="font-mono text-[0.68rem] tracking-[0.1em] text-sage uppercase">
            Chưa có ảnh thực địa
          </span>
          <span className="max-w-56 text-sm leading-6 text-sage">
            {destination.name}
          </span>
        </div>
      )}
    </div>
  );
}

function RelatedTours({ destination }: { destination: DestinationListingData }) {
  if (destination.tourRefs.length === 0) {
    return <span className="text-xs text-sage">Ngoài tuyến tour hiện tại</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[0.68rem] text-sage">Có trong:</span>
      {destination.tourRefs.map((tour) => (
        <Link
          key={tour.code}
          href={routes.tourDetail(tour.slug)}
          className="rounded-[8px] border border-white/40 bg-white/30 px-2 py-0.5 font-mono text-[0.65rem] text-clay transition-colors hover:border-clay/40 hover:bg-clay-soft/40"
          title={tour.name}
        >
          {tour.code}
        </Link>
      ))}
    </div>
  );
}

function DestinationTags({ destination }: { destination: DestinationListingData }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-full border border-white/40 bg-white/35 px-2.5 py-1 text-[0.68rem] font-medium text-ink">
        {destination.province}
      </span>
      <span className="rounded-full border border-white/30 bg-clay-soft/60 px-2.5 py-1 text-[0.68rem] font-medium text-ink">
        {destination.categoryGroupLabel}
      </span>
    </div>
  );
}

function DetailLink({
  destination,
  className,
}: {
  destination: DestinationListingData;
  className?: string;
}) {
  return (
    <Link
      href={routes.destinationDetail(destination.slug)}
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-clay transition-colors hover:text-clay-hover",
        className,
      )}
    >
      Xem điểm đến
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

export function DestinationCard({
  destination,
  variant,
}: DestinationCardProps) {
  const isLead = variant === "lead";

  if (isLead) {
    return (
      <article className="glass-regular group overflow-hidden rounded-[24px] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/80">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {destination.image ? (
            <Link
              href={routes.destinationDetail(destination.slug)}
              className="block lg:col-span-7"
              aria-label={`Xem ${destination.name}`}
            >
              <DestinationVisual destination={destination} variant={variant} />
            </Link>
          ) : null}

          <div
            className={cn(
              "flex flex-col justify-between p-6 lg:p-9",
              destination.image ? "lg:col-span-5" : "lg:col-span-12",
            )}
          >
            <div>
              <DestinationTags destination={destination} />
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.65rem)] leading-[1.08] font-semibold text-ink">
                <Link
                  href={routes.destinationDetail(destination.slug)}
                  className="transition-colors hover:text-clay"
                >
                  {destination.name}
                </Link>
              </h2>
              <ExpandableText
                text={destination.shortDescription}
                lines={3}
                className="mt-4"
                textClassName="text-sm leading-7 text-sage md:text-base"
              />

              <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-ink">
                <Sun
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-clay"
                />
                <span>
                  <span className="font-semibold">Mùa đẹp:</span>{" "}
                  {destination.bestSeason}
                </span>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/30 pt-4">
              <RelatedTours destination={destination} />
              <DetailLink destination={destination} />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="glass-static group flex h-full flex-col overflow-hidden rounded-[24px] transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/80">
      <div className="p-4 pb-0">
        <DestinationTags destination={destination} />
      </div>

      <Link
        href={routes.destinationDetail(destination.slug)}
        className="mx-4 mt-3 block overflow-hidden rounded-[18px]"
        aria-label={`Xem ${destination.name}`}
      >
        <DestinationVisual destination={destination} variant={variant} />
      </Link>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3
          className={cn(
            "font-display leading-snug font-semibold text-ink",
            variant === "wide" ? "text-xl md:text-2xl" : "text-lg",
          )}
        >
          <Link
            href={routes.destinationDetail(destination.slug)}
            className="transition-colors hover:text-clay"
          >
            {destination.name}
          </Link>
        </h3>
        {variant === "compact" ? (
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-sage">
            {destination.shortDescription}
          </p>
        ) : (
          <ExpandableText
            text={destination.shortDescription}
            lines={3}
            className="mt-2"
            textClassName="text-sm leading-6 text-sage"
          />
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-white/30 pt-4">
          <RelatedTours destination={destination} />
          <DetailLink destination={destination} className="ml-auto" />
        </div>
      </div>
    </article>
  );
}
