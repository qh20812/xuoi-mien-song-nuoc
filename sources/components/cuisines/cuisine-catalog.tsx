"use client";

import { useMemo, useState } from "react";
import { SearchX, Utensils } from "lucide-react";
import { CuisineCard } from "@/components/cuisines/cuisine-card";
import type { CuisineListingData } from "@/lib/contracts/cuisine";
import { cuisineRowLayout } from "@/lib/cuisines/layout";
import { cn } from "@/lib/utils";

type CuisineCatalogProps = {
  cuisines: CuisineListingData[];
};

const CURATED = {
  lead: "laumamuminh",
  order: [
    "cuacamau",
    "hau-nuong-mo-hanh",
    "calocnuong",
    "cathoiloinuong",
    "oc-len-xao-dua",
    "cum-num",
    "ga-ham-xa",
    "lau-ca-duoi",
    "ca-ro-kho-to",
  ],
} as const;

const SPAN_CLASS = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
} as const;

function CuisineRows({
  cuisines,
  total,
}: {
  cuisines: CuisineListingData[];
  total: number;
}) {
  if (cuisines.length === 0) return null;

  if (cuisines.length === 1) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <CuisineCard cuisine={cuisines[0]!} total={total} variant="wide" />
      </div>
    );
  }

  const layout = cuisineRowLayout(cuisines.length);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {cuisines.map((cuisine, index) => {
        const item = layout[index]!;

        return (
          <div key={cuisine.slug} className={SPAN_CLASS[item.span]}>
            <CuisineCard
              cuisine={cuisine}
              total={total}
              variant={item.variant}
            />
          </div>
        );
      })}
    </div>
  );
}

export function CuisineCatalog({ cuisines }: CuisineCatalogProps) {
  const [activeRegion, setActiveRegion] = useState("all");

  const regionOptions = useMemo(() => {
    const regions = new Map<string, { label: string; count: number }>();
    for (const cuisine of cuisines) {
      const current = regions.get(cuisine.provinceSlug);
      regions.set(cuisine.provinceSlug, {
        label: cuisine.province,
        count: (current?.count ?? 0) + 1,
      });
    }

    return [
      { value: "all", label: "Tất cả", count: cuisines.length },
      ...Array.from(regions.entries()).map(([value, item]) => ({
        value,
        label: item.label,
        count: item.count,
      })),
    ];
  }, [cuisines]);

  const visibleCuisines = useMemo(
    () =>
      activeRegion === "all"
        ? cuisines
        : cuisines.filter((cuisine) => cuisine.provinceSlug === activeRegion),
    [activeRegion, cuisines],
  );

  const bySlug = useMemo(
    () => new Map(cuisines.map((cuisine) => [cuisine.slug, cuisine])),
    [cuisines],
  );

  const isDefault = activeRegion === "all";

  const curated = useMemo(() => {
    if (cuisines.length === 0) {
      return {
        lead: undefined as CuisineListingData | undefined,
        rows: [] as CuisineListingData[],
      };
    }

    const lead = bySlug.get(CURATED.lead) ?? cuisines[0]!;
    const used = new Set<string>([lead.slug, ...CURATED.order]);

    const rows = [
      ...CURATED.order.flatMap((slug) => {
        const cuisine = bySlug.get(slug);
        return cuisine && cuisine.slug !== lead.slug ? [cuisine] : [];
      }),
      ...cuisines.filter((cuisine) => !used.has(cuisine.slug)),
    ];

    return { lead, rows };
  }, [bySlug, cuisines]);

  function resetFilter() {
    setActiveRegion("all");
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="glass-thin flex flex-col justify-between gap-4 rounded-[22px] p-4 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Lọc món ăn theo vùng"
          className="flex flex-wrap gap-2"
        >
          {regionOptions.map((option) => {
            const active = option.value === activeRegion;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveRegion(option.value)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none",
                  active
                    ? "glass-primary text-contrast-on-accent"
                    : "bg-white/35 text-ink hover:bg-white/55",
                )}
              >
                {option.label}
                <span
                  className={cn(
                    "text-[0.68rem]",
                    active ? "text-surface/60" : "text-sage",
                  )}
                >
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="flex items-center gap-2 text-xs text-sage">
          <Utensils aria-hidden="true" className="size-3.5 text-clay" />
          Thực đơn có thể thay đổi theo mùa và nguyên liệu địa phương
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visibleCuisines.length} món ăn phù hợp.
      </p>

      {visibleCuisines.length === 0 ? (
        <section className="glass-static mx-auto flex max-w-xl flex-col items-center rounded-[24px] border-dashed p-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-white/40 text-sage">
            <SearchX aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 font-display text-xl font-semibold text-ink">
            Không có món ăn theo vùng đã chọn
          </h2>
          <p className="mt-2 text-sm leading-6 text-sage">
            Hiện có {cuisines.length} món trong tuyển tập. Chọn lại khu vực khác
            hoặc xem tất cả.
          </p>
          <button
            type="button"
            onClick={resetFilter}
            className="glass-primary mt-5 inline-flex min-h-11 items-center justify-center rounded-[14px] px-5 text-sm font-semibold text-contrast-on-accent transition-colors hover:bg-clay-hover"
          >
            Xem tất cả {cuisines.length} món
          </button>
        </section>
      ) : null}

      {isDefault && curated.lead ? (
        <div className="flex flex-col gap-8">
          <CuisineCard
            cuisine={curated.lead}
            total={cuisines.length}
            variant="lead"
          />

          <CuisineRows cuisines={curated.rows} total={cuisines.length} />
        </div>
      ) : null}

      {!isDefault && visibleCuisines.length > 0 ? (
        visibleCuisines.length === 1 ? (
          <CuisineCard
            cuisine={visibleCuisines[0]!}
            total={cuisines.length}
            variant="lead"
          />
        ) : (
          <CuisineRows
            cuisines={visibleCuisines}
            total={cuisines.length}
          />
        )
      ) : null}
    </div>
  );
}
