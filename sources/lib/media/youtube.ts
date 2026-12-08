/**
 * Nhận diện URL YouTube và tạo thumbnail/watch URL.
 *
 * Chỉ dùng cho media library admin: thumbnail lấy từ `img.youtube.com`, còn
 * video mở ở tab mới — không nhúng iframe.
 */

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtu.be",
  "www.youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

function validId(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && YOUTUBE_ID.test(trimmed) ? trimmed : null;
}

export function getYouTubeId(url: string | null | undefined): string | null {
  if (!url) return null;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;

  const host = parsed.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.has(host)) return null;

  if (host === "youtu.be" || host === "www.youtu.be") {
    return validId(parsed.pathname.split("/").filter(Boolean)[0]);
  }

  if (parsed.pathname === "/watch") {
    return validId(parsed.searchParams.get("v"));
  }

  const segments = parsed.pathname.split("/").filter(Boolean);
  if (["embed", "shorts", "live", "v"].includes(segments[0] ?? "")) {
    return validId(segments[1]);
  }

  return null;
}

export function getYouTubeThumbnail(
  url: string | null | undefined,
): string | null {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

export function getYouTubeWatchUrl(
  url: string | null | undefined,
): string | null {
  const id = getYouTubeId(url);
  return id ? `https://www.youtube.com/watch?v=${id}` : null;
}
