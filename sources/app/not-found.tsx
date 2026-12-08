import type { Metadata } from "next";
import { NotFoundContent } from "@/components/site/not-found-content";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { primaryNavigation } from "@/lib/navigation";
import { siteSettings } from "@/lib/fixtures/site";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-canvas font-sans text-ink">
      <div className="site-ambient" aria-hidden="true" />
      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        <SiteHeader navigation={primaryNavigation} settings={siteSettings} />
        <main className="flex-1 pt-[84px] lg:pt-[96px]">
          <NotFoundContent />
        </main>
        <SiteFooter settings={siteSettings} />
      </div>
    </div>
  );
}
