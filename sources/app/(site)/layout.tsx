import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { primaryNavigation } from "@/lib/navigation";
import { siteSettings } from "@/lib/fixtures/site";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-canvas font-sans text-ink">
      <div className="site-ambient" aria-hidden="true" />
      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        <SiteHeader navigation={primaryNavigation} settings={siteSettings} />
        <main className="flex-1 pt-[84px] lg:pt-[96px]">{children}</main>
        <SiteFooter settings={siteSettings} />
      </div>
    </div>
  );
}
