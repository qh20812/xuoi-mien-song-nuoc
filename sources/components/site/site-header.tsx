import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import logo from "@/public/logo-xuoi-mien-song-nuoc.png";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { MobileNavigation } from "@/components/site/mobile-navigation";
import { SiteNav } from "@/components/site/site-nav";
import type { NavigationItem, SiteSettings } from "@/lib/contracts/site";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type SiteHeaderProps = {
  navigation: NavigationItem[];
  settings: SiteSettings;
};

export function SiteHeader({ navigation, settings }: SiteHeaderProps) {
  return (
    <header className="glass-regular fixed inset-x-2 top-2 z-40 mx-auto max-w-[1320px] rounded-[22px] lg:inset-x-3 lg:top-3">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-[14px] py-1.5 text-left focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-4 focus-visible:ring-offset-surface focus-visible:outline-none"
          aria-label={`${settings.name} – Trang chủ`}
        >
          <Image
            src={logo}
            alt=""
            loading="eager"
            sizes="(min-width: 1024px) 40px, 36px"
            className="size-9 shrink-0 object-contain lg:size-10"
          />
          <span className="flex flex-col">
            <span className="font-display text-lg leading-tight font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-clay xl:text-xl">
              {settings.name}
            </span>
            <span className="hidden text-[0.625rem] font-semibold tracking-[0.14em] text-sage uppercase xl:block">
              {settings.tagline}
            </span>
          </span>
        </Link>

        <SiteNav navigation={navigation} />

        <div className="flex items-center gap-3">
          <a
            href={settings.zaloHref}
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-11 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-clay 2xl:flex"
          >
            <MessageCircle aria-hidden="true" className="size-4 text-sage" />
            Zalo: {settings.zalo}
          </a>
          <Link
            href={routes.booking}
            className={cn(
              buttonVariants({ variant: "site", size: "site-sm" }),
              "hidden sm:inline-flex lg:h-11 lg:px-6",
            )}
          >
            Đặt tour
          </Link>
          <MobileNavigation navigation={navigation} settings={settings} />
        </div>
      </Container>
    </header>
  );
}
