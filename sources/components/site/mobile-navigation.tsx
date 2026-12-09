"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { NavigationItem, SiteSettings } from "@/lib/contracts/site";
import { cn } from "@/lib/utils";
import { routes } from "@/lib/routes";

type MobileNavigationProps = {
  navigation: NavigationItem[];
  settings: SiteSettings;
};

export function MobileNavigation({
  navigation,
  settings,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-[14px] border border-line text-ink transition-colors hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Đóng menu"
                className="fixed inset-0 z-40 bg-ink/45 lg:hidden"
                onClick={() => setOpen(false)}
              />
              <div
                id="mobile-navigation"
                role="dialog"
                aria-modal="true"
                aria-label="Điều hướng chính"
                className="glass-thick fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-[28px] border-x-0 border-b-0 px-5 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] lg:hidden"
              >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-ink/20" aria-hidden="true" />

            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-[0.14em] text-sage uppercase">
                Điều hướng
              </span>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-[14px] border border-line text-ink transition-colors hover:bg-ink/5 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
                aria-label="Đóng menu"
                onClick={() => setOpen(false)}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <nav className="mt-2 flex w-full flex-col">
              {navigation.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-[52px] items-center justify-between rounded-[12px] border-b border-line/70 px-3 text-lg font-medium transition-colors focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none",
                      active
                        ? "bg-clay-soft/55 text-ink"
                        : "text-sage hover:bg-white/30 hover:text-ink",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-clay" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <Link
              href={routes.booking}
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ variant: "site", size: "site" }),
                "mt-6 w-full",
              )}
            >
              Đặt tour
            </Link>

            <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4 text-sm text-sage">
              <a
                href={settings.zaloHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-3 hover:text-ink"
              >
                <MessageCircle aria-hidden="true" className="size-4 text-clay" />
                Zalo: {settings.zalo}
              </a>
            </div>
          </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}
