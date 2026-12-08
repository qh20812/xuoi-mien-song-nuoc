"use client";

import { useEffect } from "react";
import { clearTourDraft } from "@/lib/admin/tour-draft";

type TourDraftCleanerProps = {
  keys: string[];
};

/** Xoá draft sau khi server action redirect về trang có `?ok=created|saved`. */
export function TourDraftCleaner({ keys }: TourDraftCleanerProps) {
  useEffect(() => {
    for (const key of keys) clearTourDraft(key);
  }, [keys]);

  return null;
}
