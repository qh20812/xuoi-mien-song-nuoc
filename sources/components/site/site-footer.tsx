import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { SiteSettings } from "@/lib/contracts/site";
import { routes } from "@/lib/routes";

const exploreLinks = [
  { label: "Giới thiệu chương trình Mùa 5", href: routes.program },
  { label: "Tất cả tour sông nước", href: routes.tours },
  { label: "Hành trình đò dọc", href: "/#hanh-trinh" },
  { label: "Điểm đến tiêu biểu", href: routes.destinations },
  { label: "Ẩm thực miền Tây", href: routes.cuisines },
  { label: "Kinh nghiệm con nước", href: routes.posts },
];

const bookingLinks = [
  { label: "Quy trình giữ chỗ & đặt cọc", href: routes.booking },
  { label: "Hủy và dời lịch", href: `${routes.contact}#contact-faq` },
  { label: "Điểm đón khách", href: routes.booking },
  { label: "Câu hỏi thường gặp", href: `${routes.contact}#contact-faq` },
];

const supportLinks = [
  { label: "Tra cứu tình trạng đơn", href: routes.orderLookup },
  { label: "Liên hệ & hỗ trợ", href: routes.contact },
];

type SiteFooterProps = {
  settings: SiteSettings;
};

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter({ settings }: SiteFooterProps) {
  const copyrightYear = await getCopyrightYear();

  return (
    <footer className="glass-dark relative mt-8 rounded-t-[28px] border-x-0 border-b-0 border-t border-white/10 pt-12 pb-8 text-contrast-on-accent md:pt-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4 lg:pr-10">
            <span className="font-display text-2xl font-semibold text-surface">
              {settings.name}
            </span>
            <span className="mt-2 mb-5 block text-xs font-semibold tracking-[0.14em] text-aqua uppercase">
              Du khảo văn hóa & sinh thái Cửu Long
            </span>
            <p className="max-w-md text-sm leading-7 text-surface/70">
              Những chuyến đi chậm qua miệt vườn, rừng tràm và vùng cửa sông Nam Bộ,
              với lịch trình rõ ràng và người điều phối trực tiếp.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] text-aqua uppercase">
              Khám phá
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-surface/70">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-surface">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] text-aqua uppercase">
              Thông tin đặt tour
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-surface/70">
              {bookingLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="transition-colors hover:text-surface">
                    {link.label}
                  </Link>
                </li>
              ))}
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-surface">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] text-aqua uppercase">
              Liên hệ
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-surface/70">
              <li>
                <a
                  href={settings.zaloHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-surface"
                >
                  <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-aqua" />
                  Zalo: {settings.zalo}
                </a>
              </li>
              <li>
                <a
                  href={settings.emailHref}
                  className="inline-flex items-start gap-2.5 break-all transition-colors hover:text-surface"
                >
                  <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-aqua" />
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-aqua" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-surface/50 md:flex-row md:items-center md:justify-between">
          <span>
            © {copyrightYear} {settings.name}. Bản quyền thuộc về đội ngũ du khảo
            Nam Bộ.
          </span>
          <div className="flex flex-wrap gap-5">
            <Link href={`${routes.contact}#contact-faq`} className="transition-colors hover:text-surface">
              Câu hỏi thường gặp
            </Link>
            <Link href={routes.contact} className="transition-colors hover:text-surface">
              Liên hệ &amp; hỗ trợ
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
