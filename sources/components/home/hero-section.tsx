import Link from "next/link";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import { HeroTitle } from "@/components/home/hero-title";
import { HeroVideo } from "@/components/home/hero-video";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { HeroMedia } from "@/lib/contracts/home";
import { seasonFiveProgram } from "@/lib/fixtures/program";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type HeroSectionProps = {
  media: HeroMedia;
};

export function HeroSection({ media }: HeroSectionProps) {
  return (
    <section className="relative isolate -mt-[84px] overflow-hidden bg-canvas lg:-mt-[96px]">
      <HeroVideo videoSrc={media.videoSrc} poster={media.poster} />

      <Container className="relative flex min-h-[100svh] flex-col justify-center py-20 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span aria-hidden="true" className="h-px w-6 bg-white/40" />
            <span className="text-xs font-semibold tracking-[0.14em] text-surface uppercase">
              Sài Gòn · U Minh Hạ · Đất Mũi Cà Mau
            </span>
            <span className="glass-dark rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-surface uppercase">
              {seasonFiveProgram.seasonLabel} · {seasonFiveProgram.durationLabel}
            </span>
          </div>

          <h1
            aria-label={seasonFiveProgram.heroTitle}
            className="hero-lift max-w-[10.5ch] font-display text-[clamp(2.75rem,6.2vw,5.75rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-surface"
          >
            <HeroTitle text={seasonFiveProgram.heroTitle} />
          </h1>

          <p className="hero-rise mt-6 max-w-[56ch] text-base leading-[1.7] text-surface md:text-lg">
            Hành trình đưa người lữ khách đi từ nhịp sống Sài Gòn qua những vạt rừng
            tràm U Minh Hạ, lắng nghe tiếng đờn ca tài tử và chạm vào mốc tọa độ Đất
            Mũi. Không ồn ào vội vã, chỉ có thiên nhiên hoang sơ và tình người Nam Bộ.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href={routes.booking}
              className={cn(
                buttonVariants({ variant: "site", size: "site" }),
                "ring-1 ring-white/40",
              )}
            >
              Đặt giữ chỗ
            </Link>
            <Link
              href="#tours-noi-bat"
              className="inline-flex min-h-11 items-center gap-2 border-b border-white/40 text-sm font-semibold text-surface transition-colors hover:border-aqua hover:text-aqua"
            >
              Xem hành trình
            </Link>
          </div>

          <Link
            href={routes.program}
            className="group mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-surface transition-colors hover:text-aqua"
          >
            Đọc về chương trình {seasonFiveProgram.seasonLabel}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <div className="glass-dark mt-10 grid grid-cols-1 gap-3 rounded-[16px] p-4 text-sm text-surface sm:grid-cols-2">
            <span className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-aqua" />
              Đón tại Quận 1 & Bến xe Miền Tây
            </span>
            <span className="flex items-center gap-2">
              <Clock3 aria-hidden="true" className="size-4 shrink-0 text-aqua" />
              Giữ chỗ 24 giờ, chưa thu tiền online
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
