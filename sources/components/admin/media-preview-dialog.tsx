"use client";

import Image from "next/image";
import { ExternalLink, ImageOff, Play, X } from "lucide-react";
import type { AdminMediaRow } from "@/server/media/admin-media";
import { toImageAsset } from "@/lib/images";
import {
  getYouTubeThumbnail,
  getYouTubeWatchUrl,
} from "@/lib/media/youtube";
import { useModalFocus } from "@/components/admin/use-modal-focus";
import { CopyUrlButton } from "@/components/admin/copy-url-button";

type MediaPreviewDialogProps = {
  item: AdminMediaRow;
  onClose: () => void;
};

const TYPE_LABEL = {
  image: "Ảnh",
  youtube: "Video YouTube",
} as const;

export function MediaPreviewDialog({ item, onClose }: MediaPreviewDialogProps) {
  const panelRef = useModalFocus(onClose);
  const title = item.title || item.alt || "Media chưa đặt tên";
  const alt = item.alt || item.title || "Media thư viện";
  const image =
    item.type === "image" ? toImageAsset(item.url, alt) : null;
  const youtubeThumb =
    item.type === "youtube" ? getYouTubeThumbnail(item.url) : null;
  const youtubeUrl = item.type === "youtube" ? getYouTubeWatchUrl(item.url) : null;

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
        aria-labelledby="media-preview-title"
        className="glass-thick flex max-h-[90dvh] w-full max-w-[1100px] flex-col overflow-hidden rounded-[28px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/30 p-4 md:p-5">
          <div className="min-w-0">
            <span className="text-[10px] font-semibold tracking-[0.12em] text-clay uppercase">
              {TYPE_LABEL[item.type]}
            </span>
            <h2
              id="media-preview-title"
              className="mt-1 truncate font-display text-xl font-semibold text-ink"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Đóng xem trước"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-[12px] border border-white/50 bg-white/30 text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
          <div className="rounded-[20px] border border-white/40 bg-ink/5 p-2">
            {item.type === "image" && image ? (
              <div className="relative mx-auto aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-[16px] bg-surface-warm/30">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 900px, 95vw"
                  className="object-contain"
                />
              </div>
            ) : null}

            {item.type === "image" && !image ? (
              <div className="flex aspect-[4/3] max-h-[65dvh] flex-col items-center justify-center gap-3 rounded-[16px] border border-dashed border-white/40 bg-white/20 p-8 text-center">
                <ImageOff aria-hidden="true" className="size-8 text-sage" />
                <p className="text-sm font-semibold text-ink">Ảnh không hợp lệ hoặc không tải được</p>
                <p className="max-w-[60ch] break-all text-xs leading-5 text-sage">{item.url}</p>
              </div>
            ) : null}

            {item.type === "youtube" ? (
              <div className="relative mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-[16px] bg-ink">
                {youtubeThumb ? (
                  <Image
                    src={youtubeThumb}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 900px, 95vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-surface/70">
                    Không đọc được thumbnail YouTube
                  </div>
                )}
                {youtubeUrl ? (
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Mở video trên YouTube"
                    className="absolute inset-0 flex items-center justify-center bg-ink/25 transition-colors hover:bg-ink/40 focus-visible:ring-2 focus-visible:ring-aqua focus-visible:outline-none"
                  >
                    <span className="flex size-16 items-center justify-center rounded-full bg-ink/75 text-surface shadow-lg">
                      <Play aria-hidden="true" className="ml-1 size-7" />
                    </span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                Kích thước
              </dt>
              <dd className="mt-0.5 text-ink">
                {item.width && item.height ? `${item.width} × ${item.height}` : "Chưa rõ"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                Nguồn
              </dt>
              <dd className="mt-0.5 text-ink">
                {item.publicId ? "Cloudinary" : "URL nhập tay"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                Trạng thái
              </dt>
              <dd className="mt-0.5 text-ink">
                {item.isActive ? "Đang dùng" : "Đã tắt"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                Thứ tự
              </dt>
              <dd className="mt-0.5 text-ink tabular-nums">{item.sortOrder}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                Đường dẫn
              </dt>
              <dd className="mt-0.5 break-all font-mono text-[11px] leading-5 text-sage">
                {item.url}
              </dd>
            </div>
            {item.alt ? (
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                  Alt text
                </dt>
                <dd className="mt-0.5 text-ink">{item.alt}</dd>
              </div>
            ) : null}
            {item.tags.length > 0 ? (
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-sage uppercase">
                  Tags
                </dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/40 bg-white/35 px-2 py-0.5 text-[11px] text-sage"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-white/30 pt-4">
            <CopyUrlButton
              url={item.url}
              title={title}
              className="min-h-10 gap-2 rounded-[12px] px-3 text-[12px]"
            />
            {item.type === "image" && image ? (
              <a
                href={image.src}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
                Mở ảnh gốc
              </a>
            ) : null}
            {item.type === "youtube" && youtubeUrl ? (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-[12px] border border-white/50 bg-white/30 px-3 text-[12px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
                Mở trên YouTube
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
