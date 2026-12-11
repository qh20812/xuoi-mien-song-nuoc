"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { suggestReturnDate } from "@/lib/admin/tour-first-departure";

type ReturnDateSuggestionOptions = {
  /** Thời lượng cố định (form thêm/sửa chuyến). */
  durationDays?: number;
  /** Hoặc tên input số ngày trong cùng form (form tạo tour). */
  durationInputName?: string;
};

/**
 * Tự gợi ý ngày về = ngày đi + (số ngày − 1).
 *
 * - Không ghi đè ngày về admin đã sửa tay.
 * - Form sửa: nếu ngày về hiện tại khớp công thức thì coi là "tự tính" và cập nhật
 *   khi đổi ngày đi; nếu đã tùy chỉnh thì giữ nguyên.
 * - Input không controlled để form server action nhận đúng FormData.
 */
export function useReturnDateSuggestion({
  durationDays,
  durationInputName,
}: ReturnDateSuggestionOptions = {}) {
  const departureRef = useRef<HTMLInputElement>(null);
  const returnRef = useRef<HTMLInputElement>(null);
  const autoReturnRef = useRef("");
  const returnEditedRef = useRef(false);
  const [departureDate, setDepartureDate] = useState("");

  const getDuration = useCallback(() => {
    if (durationDays !== undefined && Number.isFinite(durationDays)) {
      return Math.max(1, Math.trunc(durationDays));
    }

    if (!durationInputName) return 0;

    const input = departureRef.current?.form?.elements.namedItem(
      durationInputName,
    );
    if (!(input instanceof HTMLInputElement)) return 0;

    const parsed = Number(input.value);
    return Number.isFinite(parsed) && parsed >= 1 ? Math.trunc(parsed) : 0;
  }, [durationDays, durationInputName]);

  const syncSuggestion = useCallback(() => {
    const departure = departureRef.current?.value ?? "";
    setDepartureDate(departure);

    if (!departure) {
      if (!returnEditedRef.current && returnRef.current) {
        returnRef.current.value = "";
      }
      autoReturnRef.current = "";
      return;
    }

    // Admin đã tự chọn ngày về thì không ghi đè.
    if (returnEditedRef.current) return;

    const duration = getDuration();
    if (duration < 1) return;

    const current = returnRef.current?.value ?? "";
    if (!returnRef.current) return;
    if (current !== "" && current !== autoReturnRef.current) return;

    const suggestion = suggestReturnDate(departure, duration);
    returnRef.current.value = suggestion;
    autoReturnRef.current = suggestion;
  }, [getDuration]);

  useEffect(() => {
    const departure = departureRef.current;
    const form = departure?.form;
    if (!form) return;

    const initialDeparture = departure.value;
    const initialReturn = returnRef.current?.value ?? "";

    if (initialDeparture) setDepartureDate(initialDeparture);

    // Form sửa: nếu ngày về đang đúng công thức, đánh dấu là "tự tính" để còn
    // cập nhật khi admin đổi ngày đi.
    if (initialDeparture && initialReturn) {
      const duration = getDuration();
      if (
        duration >= 1 &&
        initialReturn === suggestReturnDate(initialDeparture, duration)
      ) {
        autoReturnRef.current = initialReturn;
      }
    }

    if (!durationInputName) return;

    function handleInput(event: Event) {
      const target = event.target;
      if (
        target instanceof HTMLInputElement &&
        target.name === durationInputName
      ) {
        syncSuggestion();
      }
    }

    form.addEventListener("input", handleInput);
    return () => form.removeEventListener("input", handleInput);
  }, [durationInputName, getDuration, syncSuggestion]);

  return {
    departureRef,
    returnRef,
    departureDate,
    syncSuggestion,
    onReturnChange: (event: ChangeEvent<HTMLInputElement>) => {
      returnEditedRef.current = event.target.value !== "";
    },
  };
}
