import Link from "next/link";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { JourneyForm } from "@/components/admin/journey-form";
import { requireCapabilityPage } from "@/lib/auth/session";
import { listAdminJourneyLegs } from "@/server/content/admin-journey";
import { createJourneyAction, restoreJourneyAction } from "./actions";

export const instant = false;

export const metadata = {
  title: "Hành trình | Quản trị Xuôi Miền Sông Nước",
};

const OK_MESSAGE: Record<string, string> = {
  created: "Đã thêm chặng hành trình.",
  deleted: "Đã xoá chặng hành trình.",
  restored: "Đã nạp bộ chặng mẫu.",
};

const linkClass =
  "inline-flex min-h-9 items-center rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";

export default async function AdminJourneyPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const admin = await requireCapabilityPage("content:write", "/admin/journey");
  if (!admin) return <AccessDenied title="Không có quyền quản lý hành trình" />;

  const query = await searchParams;
  const legs = await listAdminJourneyLegs();
  const okMessage = query.ok ? OK_MESSAGE[query.ok] : null;

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        breadcrumb={[{ label: "Quản trị", href: "/admin" }, { label: "Hành trình" }]}
        title="Hành trình"
        description="Quản lý các chặng của sơ đồ dòng chảy trên trang chủ: thứ tự, điểm đi/đến, mô tả, thời gian, khoảng cách và ghi chú ẩm thực. Thay đổi áp dụng ngay."
        actions={
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-sage">{legs.length} chặng</span>
            <Link
              href="/#hanh-trinh"
              className="text-[13px] font-medium text-sage transition-colors hover:text-ink"
            >
              Xem trên trang chủ
            </Link>
          </div>
        }
      />

      {okMessage ? (
        <p
          role="status"
          className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-[13px] text-success"
        >
          {okMessage}
        </p>
      ) : null}

      {query.error ? (
        <p
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-[13px] text-danger"
        >
          {query.error}
        </p>
      ) : null}

      <details className="glass-thick rounded-[24px] p-4 md:p-5">
        <summary className="cursor-pointer text-[15px] font-semibold text-ink">
          Thêm chặng hành trình
        </summary>
        <div className="mt-4">
          <JourneyForm action={createJourneyAction} submitLabel="Thêm chặng" />
        </div>
      </details>

      {legs.length === 0 ? (
        <div className="glass-static rounded-[20px] py-12 text-center">
          <p className="text-[13px] text-sage">
            Chưa có chặng nào. Thêm chặng đầu tiên để sơ đồ hành trình hiện trên
            trang chủ.
          </p>
          <form action={restoreJourneyAction} className="mt-4">
            <button
              type="submit"
              className="h-9 rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
            >
              Nạp bộ chặng mẫu
            </button>
          </form>
        </div>
      ) : (
        <div className="glass-static overflow-x-auto rounded-[20px]">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-white/30 bg-white/25">
                <th scope="col" className="px-4 py-3 text-[12px] font-semibold text-sage">
                  Thứ tự
                </th>
                <th scope="col" className="px-4 py-3 text-[12px] font-semibold text-sage">
                  Chặng
                </th>
                <th scope="col" className="px-4 py-3 text-[12px] font-semibold text-sage">
                  Tiêu đề
                </th>
                <th scope="col" className="px-4 py-3 text-[12px] font-semibold text-sage">
                  Thời gian
                </th>
                <th scope="col" className="px-4 py-3 text-right text-[12px] font-semibold text-sage">
                  Km
                </th>
                <th scope="col" className="px-4 py-3 text-right text-[12px] font-semibold text-sage">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {legs.map((leg) => (
                <tr key={leg.id} className="border-b border-white/30 last:border-b-0">
                  <td className="px-4 py-3 text-ink tabular-nums">{leg.sortOrder}</td>
                  <td className="px-4 py-3">
                    <span className="block font-medium text-ink">
                      {leg.fromPlace} → {leg.toPlace}
                    </span>
                    <span className="text-[12px] text-sage">{leg.title}</span>
                  </td>
                  <td className="max-w-md px-4 py-3 text-ink">
                    <span className="line-clamp-2">{leg.description || "—"}</span>
                  </td>
                  <td className="px-4 py-3 text-sage">{leg.durationText || "—"}</td>
                  <td className="px-4 py-3 text-right text-ink tabular-nums">
                    {leg.distanceKm ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/journey/${leg.id}`} className={linkClass}>
                      Sửa
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
