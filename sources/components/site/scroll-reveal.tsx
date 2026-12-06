"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]";

/**
 * Một IntersectionObserver duy nhất cho toàn bộ phần tử có `data-reveal` của
 * trang hiện tại. CSS chỉ ẩn phần tử khi `(scripting: enabled)`, nên tắt JS
 * hoặc giảm chuyển động thì nội dung vẫn hiển thị bình thường.
 */
export function ScrollReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (nodes.length === 0) return;

    const reveal = (node: HTMLElement) => node.classList.add("is-revealed");

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // `top < 0`: phần tử đã ở phía trên khung nhìn (vào trang bằng anchor)
          // — phải hiện ngay, nếu không sẽ kẹt ở trạng thái ẩn khi cuộn lên.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    for (const node of nodes) {
      if (node.getBoundingClientRect().bottom < 0) reveal(node);
      else observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
