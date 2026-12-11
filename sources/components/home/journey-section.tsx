import { MapPin } from "lucide-react";
import { revealAttrs } from "@/components/site/reveal";
import { Container } from "@/components/ui/container";
import { ExpandableText } from "@/components/ui/expandable-text";
import { SectionHeading } from "@/components/ui/section-heading";
import type { JourneyLegData } from "@/lib/contracts/home";
import { cn } from "@/lib/utils";

type JourneySectionProps = {
  legs: JourneyLegData[];
};

export function JourneySection({ legs }: JourneySectionProps) {
  if (legs.length === 0) return null;

  return (
    <section
      id="hanh-trinh"
      className="scroll-mt-24 py-8 md:py-10"
    >
      <Container>
        <div className="glass-static rounded-[28px] p-6 md:p-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Sơ đồ dòng chảy"
            title="Dọc theo triền sông phương Nam"
            revealOrder={0}
          />
          <p
            {...revealAttrs(1)}
            className="max-w-md text-sm leading-6 text-sage md:text-right"
          >
            Hành trình từ vùng đệm rừng tràm U Minh Hạ vào rừng nguyên sinh, rồi
            xuôi về Đất Mũi Cà Mau.
          </p>
        </div>

        <ol className="relative mx-auto mt-10 max-w-5xl">
          <div
            aria-hidden="true"
            {...revealAttrs(0)}
            className="absolute top-0 bottom-0 left-4 w-px bg-line md:left-1/2"
          />
          {legs.map((leg, index) => {
            const isEven = index % 2 === 0;

            return (
              <li
                key={leg.sortOrder}
                {...revealAttrs(index)}
                className="relative py-7 pl-12 md:grid md:grid-cols-2 md:gap-12 md:py-8 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-9 left-4 z-10 size-3.5 -translate-x-1/2 rounded-full border-[3px] bg-aqua md:left-1/2",
                    isEven ? "border-ink" : "border-clay",
                  )}
                />
                <div
                  className={cn(
                    isEven
                      ? "md:col-start-1 md:pr-8 md:text-right"
                      : "md:col-start-2 md:pl-8",
                  )}
                >
                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.7rem] tracking-[0.04em] text-clay uppercase",
                      isEven && "md:justify-end",
                    )}
                  >
                    <span>Chặng {String(leg.sortOrder).padStart(2, "0")}</span>
                    {leg.distanceKm ? <span>· {leg.distanceKm} km</span> : null}
                    {leg.durationText ? <span>· {leg.durationText}</span> : null}
                  </div>
                  <h3 className="mt-2 font-display text-2xl leading-tight font-semibold text-ink">
                    {leg.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 flex items-center gap-1.5 text-xs font-medium text-sage",
                      isEven && "md:justify-end",
                    )}
                  >
                    <MapPin aria-hidden="true" className="size-3.5 text-clay" />
                    {leg.fromPlace} → {leg.toPlace}
                  </p>
                  <ExpandableText
                    text={leg.description}
                    lines={3}
                    className="mt-3"
                    textClassName="text-sm leading-6 text-sage"
                  />
                  {leg.foodNote ? (
                    <p className="mt-3 text-xs leading-5 text-sage">
                      <span className="font-semibold text-ink">Dọc đường:</span>{" "}
                      {leg.foodNote}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </Container>
    </section>
  );
}
