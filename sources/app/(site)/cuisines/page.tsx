import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Mail, MessageCircle, Utensils } from "lucide-react";
import { CuisineCatalog } from "@/components/cuisines/cuisine-catalog";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteSettings } from "@/lib/fixtures/site";
import { cn } from "@/lib/utils";
import { listPublicTourDetails } from "@/server/catalog/public-tours";
import { listPublicCuisines } from "@/server/content/public-cuisines";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Ẩm thực miền Tây",
  description:
    "Tuyển tập món ăn Cà Mau: lẩu mắm U Minh, cua Năm Căn, hàu nướng mỡ hành, cá thòi lòi nướng và các đặc sản vùng Mũi.",
};

const SEASONS = [
  {
    title: "Mùa khô",
    timing: "Tháng 12 – tháng 4",
    description:
      "Thời điểm thuận tiện để đi rừng tràm và mùa ong rừng cho mật. Nắng khô, đường vào rừng dễ đi hơn.",
  },
  {
    title: "Mùa nước nổi",
    timing: "Tháng 9 – tháng 11",
    description:
      "Kênh đầy cá và cảnh quan xanh mướt. Một số tuyến xuồng có thể thay đổi lịch trình theo con nước.",
  },
  {
    title: "Mùa cua Cà Mau",
    timing: "Tháng 10 – tháng 3 âm lịch",
    description:
      "Giai đoạn cua biển Năm Căn chắc thịt và ngọt tự nhiên nhất theo dữ liệu món ăn hiện có.",
  },
];

export default async function CuisineListingPage() {
  const [cuisines, tours] = await Promise.all([
    listPublicCuisines(),
    listPublicTourDetails(),
  ]);
  const connectedCount = cuisines.filter(
    (cuisine) => cuisine.tourRefs.length > 0,
  ).length;
  const unlinked = cuisines.filter((cuisine) => cuisine.tourRefs.length === 0);
  const tourCount = new Set(
    cuisines.flatMap((cuisine) => cuisine.tourRefs.map((tour) => tour.code)),
  ).size;

  return (
    <>
      <Container className="pt-6 pb-10 md:pt-8 md:pb-14">
        <nav
          aria-label="Đường dẫn trang"
          className="flex flex-wrap items-center gap-1.5 text-xs text-sage"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Trang chủ
          </Link>
          <ChevronRight aria-hidden="true" className="size-3.5" />
          <span className="font-medium text-ink">Ẩm thực Nam Bộ</span>
        </nav>

        <section className="glass-regular mt-6 grid grid-cols-1 items-end gap-8 rounded-[28px] p-6 md:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="text-xs font-semibold tracking-[0.14em] text-clay uppercase">
              Dư hương đồng bằng & mặn mòi sông nước
            </span>
            <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-ink">
              Vị đất, sắc nước trên mâm cơm Nam Bộ
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="border-l-2 border-clay pl-5 text-sm leading-7 text-sage text-justify md:text-base">
              {cuisines.length > 0
                ? `Tuyển tập ${cuisines.length} món ăn Cà Mau, từ lẩu mắm U Minh và cua Năm Căn đến hàu nướng mỡ hành, cá thòi lòi nướng ở Đất Mũi. Mỗi món gắn với một vùng nguyên liệu và mùa con nước.`
                : "Danh sách món ăn đang được cập nhật. Vui lòng quay lại sau hoặc liên hệ để được tư vấn thực đơn."}
            </p>
            {cuisines.length > 0 ? (
              <p className="mt-4 flex items-center gap-2 border-l-2 border-clay pl-5 text-xs text-sage">
                <Utensils aria-hidden="true" className="size-3.5 text-clay" />
                {connectedCount} món hiện có trong {tourCount} tuyến tour
              </p>
            ) : null}
          </div>
        </section>

        <div className="mt-8">
          {cuisines.length > 0 ? (
            <CuisineCatalog cuisines={cuisines} />
          ) : (
            <div className="glass-static rounded-[24px] border-dashed p-10 text-center">
              <Utensils aria-hidden="true" className="mx-auto size-6 text-sage" />
              <p className="mt-3 text-sm text-sage">
                Chưa có món ăn nào trong database.
              </p>
            </div>
          )}
        </div>

        <section className="glass-static mt-10 rounded-[28px] p-6 md:p-9">
          <span className="text-xs font-semibold tracking-[0.14em] text-clay uppercase">
            Quy luật tự nhiên của phù sa
          </span>
          <h2 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.75rem)] leading-tight font-semibold text-ink">
            Ẩm thực theo con nước
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-sage text-justify">
            Người miền Tây chọn món theo mùa và theo con nước. Lịch trình thực tế
            có thể điều chỉnh tùy nguyên liệu tại điểm dừng.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-line pt-6 md:grid-cols-3">
            {SEASONS.map((season) => (
              <div key={season.title}>
                <h3 className="text-sm font-semibold text-ink">{season.title}</h3>
                <span className="mt-1 block font-mono text-[0.7rem] text-clay">
                  {season.timing}
                </span>
                <p className="mt-2 text-xs leading-5 text-sage text-justify">
                  {season.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      <section className="pb-10 lg:pb-14">
        <Container>
          <div className="glass-regular grid grid-cols-1 items-start gap-10 rounded-[28px] p-6 md:p-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-[0.14em] text-clay uppercase">
              Hành trình trải nghiệm thực tế
            </span>
            <h2 className="mt-3 max-w-[22ch] font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.015em] text-ink">
              Muốn thưởng thức những món này trong chuyến đi?
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-sage text-justify md:text-base">
              {cuisines.length > 0
                ? `${connectedCount}/${cuisines.length} món hiện có trong ${tours.length} hành trình.`
                : "Các hành trình hiện có vẫn sẵn sàng phục vụ; thực đơn sẽ được cập nhật khi dữ liệu món ăn đầy đủ."}{" "}
              {unlinked.length > 0
                ? `${unlinked.map((item) => item.name).join(", ")} chưa nằm trong lịch trình hiện tại.`
                : ""}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={routes.tours}
                className={cn(
                  buttonVariants({ variant: "site", size: "site" }),
                  "w-full sm:w-auto",
                )}
              >
                Xem {tours.length} hành trình
              </Link>
              <Link
                href={routes.orderLookup}
                className={cn(
                  buttonVariants({ variant: "site-outline", size: "site" }),
                  "w-full sm:w-auto",
                )}
              >
                Tra cứu đơn giữ chỗ
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {tours.map((tour) => (
                <Link
                  key={tour.code}
                  href={routes.tourDetail(tour.slug)}
                  className="rounded-[12px] border border-white/40 bg-white/30 p-3 transition-colors hover:border-clay/40"
                >
                  <span className="block font-mono text-[0.65rem] text-clay">
                    {tour.code}
                  </span>
                  <span className="mt-1 block text-xs leading-5 font-medium text-ink">
                    {tour.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-white/40 bg-white/30 p-6 lg:col-span-5 md:p-8">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-sage uppercase">
              Tư vấn khẩu vị riêng
            </span>
            <h3 className="mt-2 font-display text-xl font-semibold text-ink">
              Đi cùng người lớn tuổi hoặc có nhu cầu ăn kiêng?
            </h3>
            <p className="mt-3 text-sm leading-6 text-sage">
              Bạn có thể ghi chú nhu cầu ăn chay, dị ứng hoặc hạn chế gia vị khi
              đặt tour. Nhân viên sẽ ghi nhận để trao đổi lại trước chuyến đi.
            </p>
            <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
              <a
                href={siteSettings.zaloHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-clay"
              >
                <MessageCircle aria-hidden="true" className="size-4 text-sage" />
                Zalo: {siteSettings.zalo}
              </a>
              <a
                href={siteSettings.emailHref}
                className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-clay"
              >
                <Mail aria-hidden="true" className="size-4 text-sage" />
                {siteSettings.email}
              </a>
            </div>
          </div>
          </div>
        </Container>
      </section>
    </>
  );
}
