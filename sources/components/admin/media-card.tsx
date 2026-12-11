"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, ImageOff, Pencil, Play, Trash2 } from "lucide-react";
import type { AdminMediaRow } from "@/server/media/admin-media";
import { toImageAsset } from "@/lib/images";
import { getYouTubeThumbnail } from "@/lib/media/youtube";
import { cn } from "@/lib/utils";
import { MediaEditDialog } from "@/components/admin/media-edit-dialog";
import { MediaPreviewDialog } from "@/components/admin/media-preview-dialog";
import { CopyUrlButton } from "@/components/admin/copy-url-button";

type MediaCardProps = {
  item: AdminMediaRow;
  updateAction: (formData: FormData) => void | Promise<void>;
  deleteAction: (formData: FormData) => void | Promise<void>;
};

const TYPE_LABEL = {
  image: "Ảnh",
  youtube: "Video",
} as const;

export function MediaCard({ item, updateAction, deleteAction }: MediaCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const title = item.title || "(chưa đặt tiêu đề)";
  const alt = item.alt || item.title || "Media thư viện";
  const image =
    item.type === "image"
      ? toImageAsset(item.thumbnailUrl, alt) ?? toImageAsset(item.url, alt)
      : null;
  const youtubeThumb =
    item.type === "youtube" ? getYouTubeThumbnail(item.url) : null;
  const previewSrc = item.type === "image" ? image?.src : youtubeThumb;
  const dimensions =
    item.width && item.height ? `${item.width} × ${item.height}` : "Chưa rõ kích thước";
  const source = item.publicId ? "Cloudinary" : "URL nhập tay";

  return (
    <>
      <article className="glass-static flex h-full flex-col rounded-[20px] p-3">
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label={`Xem trước ${title}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-white/40 bg-surface-warm/40 text-left focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
        >
          {previewSrc ? (
            <Image
              src={previewSrc}
              alt={alt}
              fill
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
              className={cn(
                "object-cover transition-transform duration-500 group-hover:scale-[1.02]",
                !item.isActive && "opacity-55",
              )}
            />
          ) : (
            <span className="flex h-full flex-col items-center justify-center gap-2 p-5 text-center">
              <ImageOff aria-hidden="true" className="size-6 text-sage" />
              <span className="text-[11px] leading-4 text-sage">
                {item.type === "image" ? "Ảnh lỗi hoặc không tải được" : "Video YouTube"}
              </span>
            </span>
          )}

          <span className="absolute top-2 left-2 rounded-full bg-ink/75 px-2 py-0.5 text-[10px] font-semibold text-surface">
            {TYPE_LABEL[item.type]}
          </span>
          <span
            className={cn(
              "absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-semibold",
              item.isActive ? "bg-success text-white" : "bg-ink/75 text-surface/80",
            )}
          >
            {item.isActive ? "Đang dùng" : "Đã tắt"}
          </span>

          {item.type === "youtube" ? (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-ink/75 text-surface shadow-lg">
                <Play aria-hidden="true" className="ml-0.5 size-5" />
              </span>
            </span>
          ) : null}
        </button>

        <div className="flex flex-1 flex-col px-1 pt-3">
          <h3 className="truncate text-[13px] font-semibold text-ink">{title}</h3>
          <p className="mt-0.5 truncate text-[11px] text-sage">
            {dimensions} · {source} · thứ tự {item.sortOrder}
          </p>

          {item.tags.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/40 bg-white/35 px-2 py-0.5 text-[10px] text-sage"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-auto flex items-center gap-1.5 border-t border-white/30 pt-3">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-[10px] border border-white/50 bg-white/30 px-2.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
            >
              <Eye aria-hidden="true" className="size-3.5" />
              Xem
            </button>
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-[10px] border border-white/50 bg-white/30 px-2.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
            >
              <Pencil aria-hidden="true" className="size-3.5" />
              Sửa
            </button>
            <CopyUrlButton url={item.url} title={item.title ?? undefined} iconOnly />
            <form action={deleteAction} className="ml-auto">
              <input type="hidden" name="mediaId" value={item.id} />
              <button
                type="submit"
                aria-label={`Xoá ${title}`}
                className="inline-flex size-9 items-center justify-center rounded-[10px] border border-danger/30 bg-danger/5 text-danger transition-colors hover:bg-danger/10 focus-visible:ring-2 focus-visible:ring-danger/40 focus-visible:outline-none"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
              </button>
            </form>
          </div>
        </div>
      </article>

      {previewOpen ? (
        <MediaPreviewDialog item={item} onClose={() => setPreviewOpen(false)} />
      ) : null}

      {editOpen ? (
        <MediaEditDialog
          item={item}
          action={updateAction}
          onClose={() => setEditOpen(false)}
        />
      ) : null}
    </>
  );
}
