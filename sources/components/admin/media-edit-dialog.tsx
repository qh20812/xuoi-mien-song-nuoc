"use client";

import { X } from "lucide-react";
import type { AdminMediaRow } from "@/server/media/admin-media";
import { useModalFocus } from "@/components/admin/use-modal-focus";

type MediaEditDialogProps = {
  item: AdminMediaRow;
  action: (formData: FormData) => void | Promise<void>;
  onClose: () => void;
};

const MEDIA_TYPES = ["image", "youtube"] as const;

const TYPE_LABEL = {
  image: "Ảnh",
  youtube: "Video YouTube",
} as const;

const fieldClass =
  "h-10 w-full rounded-[12px] border border-white/45 bg-white/35 px-3 text-[13px] text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const labelClass = "text-[12px] font-semibold text-sage";

export function MediaEditDialog({
  item,
  action,
  onClose,
}: MediaEditDialogProps) {
  const panelRef = useModalFocus(onClose);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-edit-title"
        className="glass-thick max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-5 md:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/30 pb-4">
          <div className="min-w-0">
            <span className="text-[10px] font-semibold tracking-[0.12em] text-clay uppercase">
              Quản lý media
            </span>
            <h2
              id="media-edit-title"
              className="mt-1 truncate font-display text-xl font-semibold text-ink"
            >
              {item.title || "Sửa media"}
            </h2>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Đóng sửa media"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-[12px] border border-white/50 bg-white/30 text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <form action={action} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <input type="hidden" name="mediaId" value={item.id} />

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`edit-type-${item.id}`} className={labelClass}>
              Loại
            </label>
            {item.publicId ? (
              <>
                <input type="hidden" name="type" value={item.type} />
                <p className="flex h-10 items-center text-[13px] text-sage">
                  {TYPE_LABEL[item.type]} (Cloudinary)
                </p>
              </>
            ) : (
              <select
                id={`edit-type-${item.id}`}
                name="type"
                defaultValue={item.type}
                className={fieldClass}
              >
                {MEDIA_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {TYPE_LABEL[type]}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`edit-sort-${item.id}`} className={labelClass}>
              Thứ tự
            </label>
            <input
              id={`edit-sort-${item.id}`}
              name="sortOrder"
              type="number"
              min={0}
              max={9999}
              defaultValue={item.sortOrder}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor={`edit-url-${item.id}`} className={labelClass}>
              Đường dẫn
            </label>
            {item.publicId ? (
              <>
                <input type="hidden" name="url" value={item.url} />
                <p className="break-all rounded-[12px] border border-white/40 bg-white/30 px-3 py-2 text-[11px] text-sage">
                  {item.url}
                </p>
                <p className="text-[11px] text-sage">
                  URL do Cloudinary quản lý — xoá và tải lại nếu muốn thay ảnh.
                </p>
              </>
            ) : (
              <input
                id={`edit-url-${item.id}`}
                name="url"
                required
                maxLength={1000}
                defaultValue={item.url}
                className={fieldClass}
              />
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`edit-title-${item.id}`} className={labelClass}>
              Tiêu đề
            </label>
            <input
              id={`edit-title-${item.id}`}
              name="title"
              maxLength={255}
              defaultValue={item.title ?? ""}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={`edit-alt-${item.id}`} className={labelClass}>
              Alt text
            </label>
            <input
              id={`edit-alt-${item.id}`}
              name="alt"
              maxLength={255}
              defaultValue={item.alt ?? ""}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor={`edit-tags-${item.id}`} className={labelClass}>
              Tags (cách nhau dấu phẩy)
            </label>
            <input
              id={`edit-tags-${item.id}`}
              name="tags"
              maxLength={500}
              defaultValue={item.tags.join(", ")}
              className={fieldClass}
            />
          </div>

          <label className="flex items-center gap-2 text-[13px] text-ink md:col-span-2">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={item.isActive}
              className="size-4 rounded border-white/40"
            />
            Đang dùng
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-white/30 pt-4 sm:flex-row sm:justify-end md:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 items-center justify-center rounded-[12px] border border-white/50 bg-white/30 px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
            >
              Huỷ
            </button>
            <button
              type="submit"
              className="glass-primary inline-flex min-h-10 items-center justify-center rounded-[14px] px-4 text-[13px] font-semibold text-contrast-on-accent transition-colors hover:bg-clay-hover focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
            >
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
