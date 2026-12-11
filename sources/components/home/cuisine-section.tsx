import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { revealAttrs } from "@/components/site/reveal";
import { Container } from "@/components/ui/container";
import { ExpandableText } from "@/components/ui/expandable-text";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CuisineData } from "@/lib/contracts/home";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type CuisineSectionProps = {
  cuisines: CuisineData[];
};

function CuisineMeta({
  cuisine,
  index,
}: {
  cuisine: CuisineData;
  index: number;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-mono text-[0.7rem] tracking-[0.08em] text-clay tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      {cuisine.province ? (
        <span className="text-[0.7rem] font-semibold tracking-[0.1em] text-sage uppercase">
          {cuisine.province}
        </span>
      ) : null}
    </div>
  );
}

function WhereToEat({ whereToEat }: { whereToEat: string | null }) {
  if (!whereToEat) return null;

  return (
    <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-sage">
      <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-clay" />
      <span>
        <span className="font-semibold text-ink">Thử tại:</span> {whereToEat}
      </span>
    </p>
  );
}

function CuisineName({
  cuisine,
  className,
}: {
  cuisine: CuisineData;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "font-display leading-snug font-semibold text-ink",
        className,
      )}
    >
      <Link
        href={routes.cuisineDetail(cuisine.slug)}
        className="inline-flex items-start gap-2 transition-colors hover:text-clay"
      >
        {cuisine.name}
        <ArrowRight
          aria-hidden="true"
          className="mt-1 size-4 shrink-0 text-clay opacity-60 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 md:opacity-0"
        />
      </Link>
    </h3>
  );
}

function CuisineImage({
  cuisine,
  sizes,
  aspectClassName,
  className,
}: {
  cuisine: CuisineData;
  sizes: string;
  aspectClassName: string;
  className?: string;
}) {
  if (!cuisine.image) return null;

  return (
    <Link
      href={routes.cuisineDetail(cuisine.slug)}
      aria-label={`Xem món ${cuisine.name}`}
      className={cn(
        "group/img relative shrink-0 overflow-hidden rounded-[14px] border border-white/40 bg-surface-warm/40 md:rounded-[18px]",
        aspectClassName,
        className,
      )}
    >
      <Image
        src={cuisine.image.src}
        alt={cuisine.image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover/img:scale-[1.02]"
      />
    </Link>
  );
}

function CuisineLead({ cuisine }: { cuisine: CuisineData }) {
  return (
    <li className="group border-t border-line py-7 first:border-t-0 first:pt-0 md:grid md:grid-cols-12 md:items-center md:gap-8 md:py-9 lg:gap-12">
      {cuisine.image ? (
        <CuisineImage
          cuisine={cuisine}
          aspectClassName="aspect-[16/10] md:aspect-[4/3]"
          sizes="(min-width: 768px) 38vw, calc(100vw - 80px)"
          className="w-full md:col-span-6"
        />
      ) : null}

      <div
        className={cn(
          "mt-5 min-w-0 md:mt-0",
          cuisine.image ? "md:col-span-6" : "md:col-span-12",
        )}
      >
        <CuisineMeta cuisine={cuisine} index={0} />
        <CuisineName
          cuisine={cuisine}
          className="mt-2 text-2xl md:text-3xl"
        />
        <ExpandableText
          text={cuisine.description}
          lines={3}
          className="mt-3"
          textClassName="max-w-[62ch] text-sm leading-6 text-sage md:text-base md:leading-7"
          extra={<WhereToEat whereToEat={cuisine.whereToEat} />}
        />
      </div>
    </li>
  );
}

function CuisineRow({
  cuisine,
  index,
}: {
  cuisine: CuisineData;
  index: number;
}) {
  const reversed = index % 2 === 1;

  return (
    <li
      className={cn(
        "group grid items-start gap-4 border-t border-line py-6 md:items-center md:gap-8 md:py-8 lg:gap-12",
        cuisine.image ? "grid-cols-[auto_1fr]" : "grid-cols-1",
        "md:grid-cols-12",
      )}
    >
      {cuisine.image ? (
        <CuisineImage
          cuisine={cuisine}
          aspectClassName="aspect-[4/3]"
          sizes="(min-width: 768px) 32vw, 104px"
          className={cn(
            "w-[104px] md:col-span-5 md:w-auto",
            reversed && "md:order-2",
          )}
        />
      ) : null}

      <div
        className={cn(
          "min-w-0 md:col-span-7",
          reversed && "md:order-1",
          !cuisine.image && "md:col-span-12",
        )}
      >
        <CuisineMeta cuisine={cuisine} index={index} />
        <CuisineName cuisine={cuisine} className="mt-1.5 text-lg md:text-xl" />
        <ExpandableText
          text={cuisine.description}
          lines={2}
          className="mt-2"
          textClassName="text-sm leading-6 text-sage md:leading-7"
          extra={<WhereToEat whereToEat={cuisine.whereToEat} />}
        />
      </div>
    </li>
  );
}

export function CuisineSection({ cuisines }: CuisineSectionProps) {
  if (cuisines.length === 0) return null;

  const [lead, ...rest] = cuisines;

  return (
    <section id="am-thuc" className="scroll-mt-24 py-8 md:py-10">
      <Container>
        <div className="glass-static rounded-[28px] p-5 md:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Hương vị đồng bằng"
              title="Ẩm thực miền sông nước"
              revealOrder={0}
            />
            <p
              {...revealAttrs(1)}
              className="max-w-md text-sm leading-6 text-sage md:text-right"
            >
              Những món ăn mộc mạc từ cá đồng, cua biển, rau rừng và mắm cá theo
              con nước mùa.
            </p>
          </div>

          <ol className="mt-8">
            {lead ? <CuisineLead cuisine={lead} /> : null}
            {rest.map((cuisine, index) => (
              <CuisineRow
                key={cuisine.slug}
                cuisine={cuisine}
                index={index + 1}
              />
            ))}
          </ol>

          <div className="mt-6 flex justify-end border-t border-line pt-5">
            <Link
              href={routes.cuisines}
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-clay transition-colors hover:text-clay-hover focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Xem toàn bộ ẩm thực
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
