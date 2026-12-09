import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
  MessageCircle,
  Route,
  ShieldCheck,
} from "lucide-react";
import { revealAttrs } from "@/components/site/reveal";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { closingImage, heroMedia } from "@/lib/fixtures/home-media";
import { seasonFiveStory } from "@/lib/fixtures/program-page";
import { siteSettings } from "@/lib/fixtures/site";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Giới thiệu chương trình Mùa 5 | Xuôi Miền Sông Nước",
  description:
    "Gửi thương nhớ từ miền sông nước: về Cà Mau cùng Xuôi Miền Sông Nước – Mùa 5, hành trình 3 ngày 2 đêm qua U Minh Hạ và Đất Mũi.",
};

const {
  eyebrow,
  title,
  subtitle,
  durationLabel,
  routeLabel,
  intro,
  uMinh,
  datMui,
  connection,
  closing,
} = seasonFiveStory;

function StoryImage({
  image,
  aspect,
  sizes,
  priority = false,
}: {
  image: { src: string; alt: string };
  aspect: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[20px] bg-surface-warm/40", aspect)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

function Highlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/30 pt-5 sm:grid-cols-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-6 text-ink">
          <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-clay" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProgramStoryPage() {
  return (
    <>
      <section className="relative isolate -mt-[84px] overflow-hidden lg:-mt-[96px]">
        <Image
          src={heroMedia.poster.src}
          alt={heroMedia.poster.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/70" />

        <Container className="relative flex min-h-[88svh] flex-col justify-end pb-16 pt-32 md:pb-24">
          <div className="max-w-4xl">
            <span className="glass-dark inline-flex rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-surface uppercase">
              {eyebrow} · {durationLabel}
            </span>
            <h1 className="mt-5 max-w-[15ch] font-display text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[1.04] font-semibold tracking-[-0.02em] text-surface">
              {title}
            </h1>
            <p className="mt-5 max-w-[52ch] font-display text-lg leading-snug font-medium text-surface/90 md:text-2xl">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={routes.tours}
                className={cn(
                  buttonVariants({ variant: "site", size: "site" }),
                  "ring-1 ring-white/40",
                )}
              >
                Xem các tuyến tour
              </Link>
              <Link
                href={routes.booking}
                className="inline-flex min-h-12 items-center gap-2 border-b border-white/40 text-sm font-semibold text-surface transition-colors hover:border-aqua hover:text-aqua"
              >
                Đặt giữ chỗ
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4" {...revealAttrs(0)}>
            <SectionHeading
              eyebrow="Lời ngỏ"
              title="Một chuyến đi, hai miền ký ức"
            />

            <div className="glass-static mt-6 rounded-[24px] p-5">
              <dl className="flex flex-col gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-clay" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                      Thời lượng
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink">{durationLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Route aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-clay" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                      Lộ trình
                    </dt>
                    <dd className="mt-0.5 text-ink">{routeLabel}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-clay" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                      Khởi hành
                    </dt>
                    <dd className="mt-0.5 text-ink">TP. Hồ Chí Minh</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-clay" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                      Giữ chỗ
                    </dt>
                    <dd className="mt-0.5 text-ink">
                      {siteSettings.booking.holdHours} giờ · hủy trước{" "}
                      {siteSettings.booking.cancelCutoffDays} ngày
                    </dd>
                  </div>
                </div>
              </dl>

              <Link
                href={routes.booking}
                className={cn(
                  buttonVariants({ variant: "site", size: "site" }),
                  "mt-5 w-full",
                )}
              >
                Giữ chỗ cho chuyến này
              </Link>
            </div>
          </aside>

          <article
            className="glass-thick rounded-[28px] p-6 md:p-10 lg:col-span-8"
            {...revealAttrs(1)}
          >
            <div className="space-y-5">
              {intro.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={cn(
                    "max-w-[68ch] text-base leading-[1.75] text-sage text-justify md:text-lg",
                    index === 0 && "text-ink",
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <figure
            className="glass-regular rounded-[28px] p-2 lg:col-span-5"
            {...revealAttrs(0)}
          >
            <StoryImage
              image={uMinh.image}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
            <figcaption className="px-2 pt-3 pb-1 text-xs leading-5 text-sage">
              {uMinh.image.alt}
            </figcaption>
          </figure>

          <div className="lg:col-span-7" {...revealAttrs(1)}>
            <SectionHeading eyebrow={uMinh.eyebrow} title={uMinh.title} />
            <div className="glass-thick mt-6 rounded-[28px] p-6 md:p-8">
              <div className="space-y-4">
                {uMinh.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-[1.75] text-sage text-justify">
                    {paragraph}
                  </p>
                ))}
              </div>
              <Highlights items={uMinh.highlights} />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:order-1 lg:col-span-7" {...revealAttrs(0)}>
            <SectionHeading eyebrow={datMui.eyebrow} title={datMui.title} />
            <div className="glass-thick mt-6 rounded-[28px] p-6 md:p-8">
              <div className="space-y-4">
                {datMui.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-[1.75] text-sage text-justify">
                    {paragraph}
                  </p>
                ))}
              </div>
              <Highlights items={datMui.highlights} />
            </div>
          </div>

          <figure
            className="glass-regular rounded-[28px] p-2 lg:order-2 lg:col-span-5"
            {...revealAttrs(1)}
          >
            <StoryImage
              image={datMui.image}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
            <figcaption className="px-2 pt-3 pb-1 text-xs leading-5 text-sage">
              {datMui.image.alt}
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <article
            className="glass-thick rounded-[28px] p-6 md:p-10 lg:col-span-7"
            {...revealAttrs(0)}
          >
            <SectionHeading eyebrow={connection.eyebrow} title={connection.title} />
            <div className="mt-5 space-y-5">
              {connection.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-[1.75] text-sage text-justify">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>

          <aside className="flex flex-col gap-4 lg:col-span-5" {...revealAttrs(1)}>
            <blockquote className="glass-static rounded-[24px] p-6">
              <p className="font-display text-xl leading-snug font-semibold text-ink md:text-2xl">
                {connection.quote}
              </p>
            </blockquote>

            <div className="glass-static rounded-[24px] p-6">
              <span className="text-[11px] font-semibold tracking-[0.12em] text-clay uppercase">
                Chương trình
              </span>
              <ul className="mt-3 flex flex-col gap-2.5">
                {connection.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2 text-sm leading-6 text-ink">
                    <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-clay" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[28px]">
            <Image
              src={closingImage.src}
              alt={closingImage.alt}
              fill
              sizes="(min-width: 1024px) 1200px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-ink/60" />
            <div className="relative p-6 md:p-10 lg:p-14">
              <div className="glass-dark max-w-2xl rounded-[24px] p-6 md:p-8">
                <span className="text-[11px] font-semibold tracking-[0.12em] text-aqua uppercase">
                  {closing.eyebrow}
                </span>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-semibold text-surface">
                  {closing.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {closing.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-surface/80 text-justify md:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link
                    href={routes.booking}
                    className={buttonVariants({ variant: "site", size: "site" })}
                  >
                    Đặt giữ chỗ
                  </Link>
                  <Link
                    href={routes.tours}
                    className="inline-flex min-h-11 items-center gap-2 border-b border-white/40 text-sm font-semibold text-surface transition-colors hover:border-aqua hover:text-aqua"
                  >
                    Xem các tuyến tour
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <a
                    href={siteSettings.zaloHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-surface/80 transition-colors hover:text-surface"
                  >
                    <MessageCircle aria-hidden="true" className="size-4 text-aqua" />
                    Zalo: {siteSettings.zalo}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ScrollReveal />
    </>
  );
}
