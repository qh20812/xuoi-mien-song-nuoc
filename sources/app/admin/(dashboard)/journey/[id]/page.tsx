import Link from "next/link";
import { notFound } from "next/navigation";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { JourneyForm } from "@/components/admin/journey-form";
import { requireCapabilityPage } from "@/lib/auth/session";
import { getAdminJourneyLeg } from "@/server/content/admin-journey";
import { isAppError } from "@/server/errors";
import { deleteJourneyAction, updateJourneyAction } from "../actions";

export const instant = false;

export const metadata = {
  title: "Sửa chặng hành trình | Quản trị Xuôi Miền Sông Nước",
};

const OK_MESSAGE: Record<string, string> = {
  updated: "Đã lưu chặng hành trình.",
};

const ghostButtonClass =
  "h-9 rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";

export default async function AdminJourneyEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const admin = await requireCapabilityPage(
    "content:write",
    `/admin/journey/${rawId}`,
  );
  if (!admin) return <AccessDenied title="Không có quyền quản lý hành trình" />;

  const leg = await getAdminJourneyLeg(id).catch((error: unknown) => {
    if (isAppError(error) && error.status === 404) notFound();
    throw error;
  });

  const query = await searchParams;
  const okMessage = query.ok ? OK_MESSAGE[query.ok] : null;

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        breadcrumb={[
          { label: "Quản trị", href: "/admin" },
          { label: "Hành trình", href: "/admin/journey" },
          { label: leg.title },
        ]}
        title={leg.title}
        description={`${leg.fromPlace} → ${leg.toPlace} · thứ tự ${leg.sortOrder}${
          leg.distanceKm ? ` · ${leg.distanceKm} km` : ""
        }`}
        actions={
          <Link href="/admin/journey" className={ghostButtonClass}>
            Về danh sách
          </Link>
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

      <section className="glass-thick rounded-[24px] p-4 md:p-5">
        <JourneyForm
          action={updateJourneyAction}
          leg={leg}
          submitLabel="Lưu thay đổi"
        />
      </section>

      <details className="rounded-[20px] border border-danger/30 bg-danger/5 p-4">
        <summary className="cursor-pointer text-[13px] font-semibold text-danger">
          Xoá chặng hành trình
        </summary>
        <p className="mt-2 text-[13px] leading-6 text-sage">
          Xoá chặng này khỏi sơ đồ hành trình trên trang chủ. Hành động không thể
          hoàn tác.
        </p>
        <form action={deleteJourneyAction} className="mt-3">
          <input type="hidden" name="id" value={leg.id} />
          <button
            type="submit"
            className="h-9 rounded-[12px] bg-danger px-3 text-[12px] font-semibold text-white transition-colors hover:bg-danger/90 focus-visible:ring-2 focus-visible:ring-danger/40 focus-visible:outline-none"
          >
            Xoá chặng
          </button>
        </form>
      </details>
    </div>
  );
}
