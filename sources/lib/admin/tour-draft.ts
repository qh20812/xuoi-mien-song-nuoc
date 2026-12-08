/**
 * Draft localStorage cho form tour admin.
 *
 * Không chứa secret; chỉ snapshot FormData của form tạo/sửa tour. `base` là
 * snapshot server lúc mở form để phát hiện dữ liệu đã đổi ở tab/máy khác.
 */

export type TourDraftMode = "create" | "edit";

export type TourDraftValues = Record<string, string>;

export type TourDraft = {
  version: 1;
  savedAt: string;
  base?: TourDraftValues;
  values: TourDraftValues;
};

export type DraftStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const DRAFT_VERSION = 1;

export function makeTourDraftKey(
  mode: TourDraftMode,
  adminId: number,
  slug?: string,
): string {
  return mode === "create"
    ? `xmsn:tour-draft:new:${adminId}`
    : `xmsn:tour-draft:edit:${adminId}:${slug ?? "unknown"}`;
}

export function formDataToValues(formData: FormData): TourDraftValues {
  const values: TourDraftValues = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") values[key] = value;
  }
  return values;
}

export function sameValues(a: TourDraftValues, b: TourDraftValues): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) {
    if ((a[key] ?? "") !== (b[key] ?? "")) return false;
  }
  return true;
}

function isValues(value: unknown): value is TourDraftValues {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((item) => typeof item === "string")
  );
}

function isTourDraft(value: unknown): value is TourDraft {
  if (typeof value !== "object" || value === null) return false;
  const draft = value as Partial<TourDraft>;
  return (
    draft.version === DRAFT_VERSION &&
    typeof draft.savedAt === "string" &&
    isValues(draft.values) &&
    (draft.base === undefined || isValues(draft.base))
  );
}

function browserStorage(): DraftStorage | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readTourDraft(
  key: string,
  storage: DraftStorage | null = browserStorage(),
): TourDraft | null {
  if (!storage) return null;

  try {
    const raw = storage.getItem(key);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isTourDraft(parsed)) {
      storage.removeItem(key);
      return null;
    }

    return parsed;
  } catch {
    try {
      storage.removeItem(key);
    } catch {
      // Storage bị chặn: không có gì để làm thêm.
    }
    return null;
  }
}

export function writeTourDraft(
  key: string,
  draft: TourDraft,
  storage: DraftStorage | null = browserStorage(),
): boolean {
  if (!storage) return false;

  try {
    storage.setItem(key, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function clearTourDraft(
  key: string,
  storage: DraftStorage | null = browserStorage(),
): void {
  if (!storage) return;

  try {
    storage.removeItem(key);
  } catch {
    // Storage bị chặn: không có gì để làm thêm.
  }
}
