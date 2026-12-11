"use client";

import {
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { Check, ImageOff, Images, Search, Upload, X } from "lucide-react";
import { useModalFocus } from "@/components/admin/use-modal-focus";
import type { MediaImageOption } from "@/lib/contracts/media";
import { toImageAsset } from "@/lib/images";
import { MAX_UPLOAD_LABEL } from "@/lib/media/limits";
import {
  ImageUploadError,
  prepareImageForUpload,
} from "@/lib/media/resize-for-upload";
import { cn } from "@/lib/utils";

type MediaPickerFieldProps = {
  id: string;
  name: string;
  label: string;
  defaultValue?: string | null;
  images: MediaImageOption[];
  placeholder?: string;
  hint?: string;
  previewAlt?: string;
  className?: string;
};

type UploadedMedia = {
  id: number;
  url: string;
  thumbnailUrl: string | null;
  title: string | null;
  alt: string | null;
};

type UploadResponse = {
  ok?: boolean;
  media?: UploadedMedia;
  error?: { message?: string };
};

const fieldClass =
  "h-10 w-full rounded-[12px] border border-white/45 bg-white/35 px-3 text-[13px] text-ink focus-visible:border-clay focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none";
const labelClass = "text-[12px] font-semibold text-sage";
const smallButtonClass =
  "inline-flex min-h-9 items-center gap-1.5 rounded-[10px] border border-white/50 bg-white/30 px-2.5 text-[11px] font-semibold text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60";

function optionImage(item: MediaImageOption) {
  return toImageAsset(
    item.thumbnailUrl ?? item.url,
    item.alt ?? item.title ?? "Ảnh thư viện",
  );
}

function fileName(url: string) {
  const clean = url.split("?")[0] ?? url;
  const parts = clean.split("/");
  const last = parts[parts.length - 1] ?? clean;

  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
}

function MediaPickerDialog({
  options,
  current,
  onSelect,
  onClose,
}: {
  options: MediaImageOption[];
  current: string;
  onSelect: (url: string) => void;
  onClose: () => void;
}) {
  const panelRef = useModalFocus(onClose);
  const titleId = useId();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return options;

    return options.filter((item) =>
      [item.title ?? "", item.alt ?? "", item.url]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [options, query]);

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
        aria-labelledby={titleId}
        className="glass-thick flex max-h-[85dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/30 p-4 md:p-5">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.12em] text-clay uppercase">
              Thư viện ảnh
            </span>
            <h2
              id={titleId}
              className="mt-1 font-display text-xl font-semibold text-ink"
            >
              Chọn ảnh
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chọn ảnh"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-[12px] border border-white/50 bg-white/30 text-ink transition-colors hover:bg-white/50 focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="border-b border-white/30 p-4 md:px-5">
          <label htmlFor="media-picker-search" className="sr-only">
            Tìm ảnh theo tiêu đề hoặc đường dẫn
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-sage"
            />
            <input
              id="media-picker-search"
              data-autofocus
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                // Tránh Enter trong dialog submit nhầm form chứa nó.
                if (event.key === "Enter") event.preventDefault();
              }}
              placeholder="Tìm theo tiêu đề hoặc đường dẫn…"
              className={`${fieldClass} pl-9`}
            />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-5">
          {options.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <Images aria-hidden="true" className="size-7 text-sage" />
              <p className="text-[13px] font-semibold text-ink">
                Thư viện chưa có ảnh nào
              </p>
              <p className="max-w-md text-[12px] leading-5 text-sage">
                Đóng hộp thoại và dùng nút “Tải ảnh mới” để thêm ảnh JPEG/PNG/WebP/AVIF.
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <p className="py-10 text-center text-[13px] text-sage">
              Không tìm thấy ảnh phù hợp.
            </p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const selected = item.url === current;
                const image = optionImage(item);

                return (
                  <li key={item.url}>
                    <button
                      type="button"
                      onClick={() => onSelect(item.url)}
                      aria-label={`Chọn ảnh ${item.title || fileName(item.url)}`}
                      className={cn(
                        "group flex h-full w-full flex-col gap-2 rounded-[16px] border p-2 text-left transition-colors focus-visible:ring-2 focus-visible:ring-clay/40 focus-visible:outline-none",
                        selected
                          ? "border-clay/50 bg-clay-soft/50"
                          : "border-white/45 bg-white/30 hover:border-white/70 hover:bg-white/50",
                      )}
                    >
                      <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-white/40 bg-surface-warm/40">
                        {image ? (
                          <Image
                            src={image.src}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 190px, 45vw"
                            className="object-cover"
                          />
                        ) : (
                          <span className="flex h-full items-center justify-center">
                            <ImageOff aria-hidden="true" className="size-5 text-sage" />
                          </span>
                        )}
                        {selected ? (
                          <span className="absolute top-1.5 right-1.5 inline-flex size-6 items-center justify-center rounded-full bg-clay text-surface">
                            <Check aria-hidden="true" className="size-3.5" />
                          </span>
                        ) : null}
                      </span>

                      <span className="line-clamp-2 min-h-10 text-[12px] leading-5 font-medium text-ink">
                        {item.title || fileName(item.url)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function MediaPickerField({
  id,
  name,
  label,
  defaultValue,
  images,
  placeholder = "/images/… hoặc https://res.cloudinary.com/…",
  hint,
  previewAlt,
  className,
}: MediaPickerFieldProps) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [previewFailed, setPreviewFailed] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState<MediaImageOption[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const options = useMemo(() => {
    const byUrl = new Map<string, MediaImageOption>();
    for (const item of [...uploaded, ...images]) {
      if (!byUrl.has(item.url)) byUrl.set(item.url, item);
    }
    return [...byUrl.values()];
  }, [images, uploaded]);

  const preview = toImageAsset(value, previewAlt || "Ảnh bìa");

  /*
   * Chọn từ thư viện/upload cập nhật state nên không phát sinh input event.
   * Báo cho form cha (tour draft autosave) sau khi DOM đã nhận value mới.
   */
  function notifyFormChange() {
    window.setTimeout(() => {
      inputRef.current?.dispatchEvent(new Event("input", { bubbles: true }));
    }, 0);
  }

  function updateValue(next: string) {
    if (next === value) return;
    setValue(next);
    setPreviewFailed(false);
    setError(null);
    setSuccess(null);
  }

  async function uploadFile(file: File | undefined) {
    if (!file) return;

    setUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const prepared = await prepareImageForUpload(file);
      const data = new FormData();
      data.set("file", prepared);
      data.set("title", file.name.replace(/\.[^./\\]+$/, "").slice(0, 255));
      if (previewAlt) data.set("alt", previewAlt.slice(0, 255));

      const response = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: data,
      });
      const payload = (await response.json().catch(() => null)) as
        | UploadResponse
        | null;

      if (!response.ok || !payload?.ok || !payload.media) {
        setError(
          payload?.error?.message ?? "Tải ảnh thất bại, vui lòng thử lại",
        );
        return;
      }

      const media = payload.media;
      const item: MediaImageOption = {
        id: media.id,
        url: media.url,
        thumbnailUrl: media.thumbnailUrl,
        title: media.title,
        alt: media.alt,
      };

      setUploaded((items) =>
        items.some((current) => current.url === item.url)
          ? items
          : [item, ...items],
      );
      updateValue(media.url);
      notifyFormChange();
      setSuccess("Đã tải ảnh lên và chọn ảnh.");
    } catch (uploadError) {
      setError(
        uploadError instanceof ImageUploadError
          ? uploadError.message
          : "Không kết nối được máy chủ, vui lòng thử lại",
      );
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px]">
        <div className="flex flex-col gap-2">
          <input
            ref={inputRef}
            id={id}
            name={name}
            value={value}
            maxLength={500}
            placeholder={placeholder}
            onChange={(event) => updateValue(event.target.value)}
            className={fieldClass}
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              disabled={uploading}
              className={smallButtonClass}
            >
              <Images aria-hidden="true" className="size-3.5" />
              Chọn từ thư viện
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              aria-busy={uploading}
              className={smallButtonClass}
            >
              <Upload aria-hidden="true" className="size-3.5" />
              {uploading ? "Đang tải ảnh…" : "Tải ảnh mới"}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              aria-label={`Chọn tệp cho ${label.toLowerCase()}`}
              onChange={(event) => void uploadFile(event.target.files?.[0])}
            />
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] border border-white/40 bg-surface-warm/40">
          {value && preview && !previewFailed ? (
            <Image
              key={value}
              src={preview.src}
              alt={preview.alt}
              fill
              sizes="(min-width: 640px) 180px, 100vw"
              className="object-cover"
              onError={() => setPreviewFailed(true)}
            />
          ) : (
            <span className="flex h-full flex-col items-center justify-center gap-1.5 p-3 text-center">
              <ImageOff aria-hidden="true" className="size-5 text-sage" />
              <span className="text-[11px] leading-4 text-sage">
                {value && !preview
                  ? "URL ảnh chưa hợp lệ"
                  : previewFailed
                    ? "Không tải được ảnh"
                    : "Chưa chọn ảnh"}
              </span>
            </span>
          )}
        </div>
      </div>

      <p className="text-[12px] leading-5 text-sage">
        {hint ??
          `JPEG, PNG, WebP hoặc AVIF · tối đa ${MAX_UPLOAD_LABEL}. Ảnh tải lên được tự resize và chuyển WebP để tối ưu tốc độ; có thể dán /images/… hoặc URL Cloudinary.`}
      </p>

      {error ? (
        <p
          role="alert"
          className="rounded-[10px] border border-danger/20 bg-danger/10 px-3 py-2 text-[12px] leading-5 font-medium text-danger"
        >
          {error}
        </p>
      ) : null}

      {success ? (
        <p
          role="status"
          className="rounded-[10px] border border-success/30 bg-success/10 px-3 py-2 text-[12px] leading-5 font-medium text-success"
        >
          {success}
        </p>
      ) : null}

      {pickerOpen ? (
        <MediaPickerDialog
          options={options}
          current={value}
          onSelect={(url) => {
            updateValue(url);
            notifyFormChange();
            setPickerOpen(false);
          }}
          onClose={() => setPickerOpen(false)}
        />
      ) : null}
    </div>
  );
}
