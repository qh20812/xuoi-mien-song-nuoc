import type { CSSProperties } from "react";

/**
 * Gắn thuộc tính scroll reveal cho một phần tử bất kỳ.
 * `ScrollReveal` sẽ quan sát `[data-reveal]` và thêm `.is-revealed`.
 * Thứ tự càng lớn thì xuất hiện càng trễ (60ms mỗi bậc, theo DESIGN.md §9).
 */
export function revealAttrs(order = 0) {
  return {
    "data-reveal": "",
    style: { "--reveal-order": order } as CSSProperties,
  };
}
