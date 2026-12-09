"use client";

import { useMemo, useState } from "react";
import { SearchX, Utensils } from "lucide-react";
import { CuisineCard } from "@/components/cuisines/cuisine-card";
import type { CuisineListingData } from "@/lib/contracts/cuisine";
import { cn } from "@/lib/utils";

type CuisineCatalogProps = {
  cuisines: CuisineListingData[];
};

const CURATED = {
  lead: "laumamuminh",
  rows: [
    { slug: "cuacamau", span: "lg:col-span-7", variant: "wide" },
    { slug: "hau-nuong-mo-hanh", span: "lg:col-span-5", variant: "compact" },
    { slug: "calocnuong", span: "lg:col-span-5", variant: "compact" },
    { slug: "ca-thoi-loi-nuong", span: "lg:col-span-7", variant: "wide" },
    { slug: "oc-len-xao-dua", span: "lg:col-span-7", variant: "wide" },
    { slug: "cum-num", span: "lg:col-span-5", variant: "compact" },
    { slug: "ga-ham-xa", span: "lg:col-span-5", variant: "compact" },
    { slug: "lau-ca-duoi", span: "lg:col-span-7", variant: "wide" },
    { slug: "ca-ro-kho-to", span: "lg:col-span-12", variant: "wide" },
  ],
} as const;

type RowVariant = "wide" | "compact";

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
      return { lead: undefined, rows: [] as Array<{
        cuisine: CuisineListingData;
        span: string;
        variant: RowVariant;
      }> };
    }

    const lead = bySlug.get(CURATED.lead) ?? cuisines[0]!;
    const used = new Set<string>([lead.slug, ...CURATED.rows.map((row) => row.slug)]);

    const rows = CURATED.rows.flatMap((item) => {
      const cuisine = bySlug.get(item.slug);
      if (!cuisine || cuisine.slug === lead.slug) return [];
      return [{ cuisine, span: item.span, variant: item.variant as RowVariant }];
    });

    // Món admin thêm mới vẫn phải xuất hiện, xếp sau các món curated.
    const extras = cuisines
      .filter((cuisine) => !used.has(cuisine.slug))
      .map((cuisine, index) => ({
        cuisine,
        span:
          index % 3 === 2
            ? "lg:col-span-12"
            : index % 2 === 0
              ? "lg:col-span-7"
              : "lg:col-span-5",
        variant: (index % 3 === 2 ? "wide" : "compact") as RowVariant,
      }));

    return { lead, rows: [...rows, ...extras] };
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

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {curated.rows.map((item) => (
              <div key={item.cuisine.slug} className={item.span}>
                <CuisineCard
                  cuisine={item.cuisine}
                  total={cuisines.length}
                  variant={item.variant}
                />
              </div>
            ))}
          </div>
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
          <div
            className={cn(
              "grid grid-cols-1 gap-6",
              visibleCuisines.length === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-2",
            )}
          >
            {visibleCuisines.map((cuisine) => (
              <CuisineCard
                key={cuisine.slug}
                cuisine={cuisine}
                total={cuisines.length}
                variant={visibleCuisines.length === 3 ? "compact" : "wide"}
              />
            ))}
          </div>
        )
      ) : null}
    </div>
  );
}
