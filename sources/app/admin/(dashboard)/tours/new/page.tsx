import Link from "next/link";
import { AccessDenied } from "@/components/admin/access-denied";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { TourDraftForm } from "@/components/admin/tour-draft-form";
import { FirstDepartureFields } from "@/components/admin/first-departure-fields";
import { MediaPickerField } from "@/components/admin/media-picker-field";
import { requireCapabilityPage } from "@/lib/auth/session";
import { makeTourDraftKey } from "@/lib/admin/tour-draft";
import { todayVN } from "@/lib/time";
import { listMediaImages } from "@/server/media/admin-media";
import { getBookingSettings } from "@/server/settings/get-booking-settings";
import { createTourAction } from "../actions";

export const instant = false;

export const metadata = {
  title: "Tạo tour | Quản trị Xuôi Miền Sông Nước",
};

const fieldClass =
  "h-10 w-full rounded-[12px] border border-white/45 bg-white/35 px-3 text-[13px] text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const textareaClass =
  "w-full rounded-[12px] border border-white/45 bg-white/35 px-3 py-2 text-[13px] leading-6 text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const labelClass = "text-[12px] font-semibold text-sage";
const primaryButtonClass =
  "glass-primary h-10 rounded-[14px] px-4 text-[13px] font-semibold text-contrast-on-accent transition-colors hover:bg-clay-hover focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none";
const ghostButtonClass =
  "inline-flex h-10 items-center rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";

export default async function AdminTourCreatePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const admin = await requireCapabilityPage("catalog:write", "/admin/tours/new");
  if (!admin) return <AccessDenied />;

  const [query, mediaImages, bookingSettings] = await Promise.all([
    searchParams,
    listMediaImages(),
    getBookingSettings(),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        breadcrumb={[
          { label: "Quản trị", href: "/admin" },
          { label: "Tour & chuyến", href: "/admin/tours" },
          { label: "Tạo tour" },
        ]}
        title="Tạo tour mới"
        description="Tour mới mặc định là Nháp. Có thể nhập chuyến khởi hành đầu tiên ngay trong form; nếu bỏ trống, thêm sau ở Quản lý chuyến trước khi mở bán."
        actions={
          <Link href="/admin/tours" className={ghostButtonClass}>
            Về danh sách
          </Link>
        }
      />

      {query.error ? (
        <p
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-[13px] text-danger"
        >
          {query.error}
        </p>
      ) : null}

      <TourDraftForm
        action={createTourAction}
        mode="create"
        draftKey={makeTourDraftKey("create", admin.id)}
        className="glass-thick flex flex-col gap-5 rounded-[24px] p-4 md:p-5"
      >
        <fieldset className="flex flex-col gap-3">
          <legend className="text-[15px] font-semibold text-ink">Thông tin chung</legend>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="code" className={labelClass}>
                Mã tour *
              </label>
              <input
                id="code"
                name="code"
                required
                maxLength={20}
                placeholder="XMSN-4N3D"
                className={`${fieldClass} font-mono`}
              />
              <p className="text-[12px] text-sage">Chữ in hoa, số và dấu gạch nối, 3–20 ký tự.</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="slug" className={labelClass}>
                Slug *
              </label>
              <input
                id="slug"
                name="slug"
                required
                maxLength={160}
                placeholder="sai-gon-can-tho-u-minh-ha-dat-mui-4n3d"
                className={`${fieldClass} font-mono`}
              />
              <p className="text-[12px] text-sage">Đường dẫn public: /tour/&lt;slug&gt;.</p>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="name" className={labelClass}>
                Tên tour *
              </label>
              <input id="name" name="name" required maxLength={200} className={fieldClass} />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="tagline" className={labelClass}>
                Tagline
              </label>
              <input id="tagline" name="tagline" maxLength={255} className={fieldClass} />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="summary" className={labelClass}>
                Tóm tắt
              </label>
              <textarea id="summary" name="summary" rows={3} maxLength={2000} className={textareaClass} />
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="description" className={labelClass}>
                Mô tả dài
              </label>
              <textarea id="description" name="description" rows={6} className={textareaClass} />
            </div>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-white/30 pt-4">
          <legend className="text-[15px] font-semibold text-ink">Thời lượng, giá &amp; trạng thái</legend>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="durationDays" className={labelClass}>
                Số ngày *
              </label>
              <input id="durationDays" name="durationDays" type="number" min={1} max={30} required defaultValue={4} className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="durationNights" className={labelClass}>
                Số đêm *
              </label>
              <input id="durationNights" name="durationNights" type="number" min={0} max={29} required defaultValue={3} className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="basePriceAdult" className={labelClass}>
                Giá người lớn *
              </label>
              <input id="basePriceAdult" name="basePriceAdult" type="number" min={0} step={1000} required className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="basePriceChild" className={labelClass}>
                Giá trẻ em (để trống = miễn phí)
              </label>
              <input
                id="basePriceChild"
                name="basePriceChild"
                type="number"
                min={0}
                step={1000}
                placeholder="0"
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="childAgeNote" className={labelClass}>
                Ghi chú độ tuổi trẻ em
              </label>
              <input id="childAgeNote" name="childAgeNote" maxLength={255} className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="sortOrder" className={labelClass}>
                Thứ tự
              </label>
              <input id="sortOrder" name="sortOrder" type="number" min={0} max={999} defaultValue={0} className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="status" className={labelClass}>
                Trạng thái
              </label>
              <select id="status" name="status" defaultValue="draft" className={fieldClass}>
                <option value="draft">Nháp</option>
                <option value="published">Đang bán</option>
                <option value="archived">Lưu trữ</option>
              </select>
            </div>
            <label className="flex items-center gap-2 self-end text-[12px] text-ink">
              <input type="checkbox" name="isFeatured" className="size-4 rounded border-white/40" />
              Tour nổi bật
            </label>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-white/30 pt-4">
          <legend className="text-[15px] font-semibold text-ink">
            Chuyến khởi hành đầu tiên (không bắt buộc)
          </legend>
          <p className="text-[12px] leading-5 text-sage">
            Điền ngày nếu muốn mở bán ngay chuyến đầu tiên. Bỏ trống cả khối để
            thêm sau ở “Quản lý chuyến”. Ngày về được gợi ý = ngày đi + (số ngày
            − 1).
          </p>
          <FirstDepartureFields
            minDate={todayVN()}
            minDaysAhead={bookingSettings.minDaysAhead}
          />
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-white/30 pt-4">
          <legend className="text-[15px] font-semibold text-ink">Ảnh bìa</legend>
          <MediaPickerField
            id="coverImageUrl"
            name="coverImageUrl"
            label="Ảnh bìa"
            images={mediaImages}
            previewAlt="Ảnh bìa tour"
          />
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-white/30 pt-4">
          <legend className="text-[15px] font-semibold text-ink">
            Nội dung nổi bật, gallery &amp; OG
          </legend>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="highlights" className={labelClass}>
                Điểm nổi bật (mỗi dòng một mục)
              </label>
              <textarea id="highlights" name="highlights" rows={5} className={textareaClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="includes" className={labelClass}>
                Bao gồm (mỗi dòng một mục)
              </label>
              <textarea id="includes" name="includes" rows={5} className={textareaClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="excludes" className={labelClass}>
                Không bao gồm (mỗi dòng một mục)
              </label>
              <textarea id="excludes" name="excludes" rows={5} className={textareaClass} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="gallery" className={labelClass}>
                Gallery — mỗi dòng <code>url|alt</code>
              </label>
              <textarea id="gallery" name="gallery" rows={5} className={textareaClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <MediaPickerField
                id="ogImageUrl"
                name="ogImageUrl"
                label="Ảnh OG (mặc định dùng ảnh bìa)"
                images={mediaImages}
                previewAlt="Ảnh chia sẻ mạng xã hội"
                hint="Để trống để dùng ảnh bìa. Hỗ trợ /images/… hoặc URL Cloudinary."
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 border-t border-white/30 pt-4">
          <legend className="text-[15px] font-semibold text-ink">Chính sách, dặn dò &amp; SEO</legend>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cancellationPolicy" className={labelClass}>
                Chính sách huỷ
              </label>
              <textarea id="cancellationPolicy" name="cancellationPolicy" rows={4} maxLength={5000} className={textareaClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="packingNotes" className={labelClass}>
                Dặn dò hành lý
              </label>
              <textarea id="packingNotes" name="packingNotes" rows={4} maxLength={5000} className={textareaClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="seoTitle" className={labelClass}>
                Tiêu đề SEO
              </label>
              <input id="seoTitle" name="seoTitle" maxLength={200} className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="seoDescription" className={labelClass}>
                Mô tả SEO
              </label>
              <input id="seoDescription" name="seoDescription" maxLength={320} className={fieldClass} />
            </div>
          </div>
        </fieldset>

        <div className="flex items-center gap-3 border-t border-white/30 pt-4">
          <button type="submit" className={primaryButtonClass}>
            Tạo tour
          </button>
          <Link href="/admin/tours" className="text-[13px] font-medium text-sage transition-colors hover:text-ink">
            Huỷ
          </Link>
        </div>
      </TourDraftForm>
    </div>
  );
}
