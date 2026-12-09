import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { revealAttrs } from "@/components/site/reveal";
import { seasonFiveProgram } from "@/lib/fixtures/program";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

const { eyebrow, title, subtitle, durationLabel, paragraphs, quote, closing } =
  seasonFiveProgram;

export function ProgramIntroSection() {
  return (
    <section
      id="gioi-thieu-chuong-trinh"
      className="scroll-mt-24 py-8 md:py-10"
    >
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" {...revealAttrs(0)}>
          <SectionHeading eyebrow={eyebrow} title={title} />

          <p className="mt-4 font-display text-xl leading-snug font-medium tracking-[-0.01em] text-sage">
            {subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-5 text-sm text-sage">
            <span className="font-semibold text-ink">{durationLabel}</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-sage/50" />
            <span>U Minh Hạ → Đất Mũi Cà Mau</span>
          </div>

          <Link
            href="#tours-noi-bat"
            className="group mt-5 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-clay hover:text-clay"
          >
            Xem lịch trình Mùa 5
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            href={routes.program}
            className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-sage transition-colors hover:text-clay"
          >
            Đọc toàn bộ câu chuyện
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="glass-regular rounded-[24px] p-6 md:p-8 lg:col-span-6 lg:col-start-7">
          <div className="space-y-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                {...revealAttrs(index + 1)}
                className={cn(
                  "max-w-[62ch] text-base leading-[1.7] text-sage text-justify md:text-lg",
                  index === 0 && "text-ink",
                )}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <blockquote
            {...revealAttrs(paragraphs.length + 1)}
            className="mt-8 border-l border-clay/60 pl-5"
          >
            <p className="font-display text-xl leading-snug font-medium text-ink md:text-2xl">
              {quote}
            </p>
          </blockquote>

          <p
            {...revealAttrs(paragraphs.length + 2)}
            className="mt-5 max-w-[62ch] text-base leading-[1.7] text-sage text-justify"
          >
            {closing}
          </p>
        </div>
      </Container>
    </section>
  );
}
