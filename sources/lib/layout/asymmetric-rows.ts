/**
 * Bố cục bất đối xứng dùng chung cho các danh sách card 12 cột
 * (món ăn, bài viết, ...).
 *
 * - Hàng 2 card: xen kẽ 7 + 5 và 5 + 7.
 * - Tổng số card lẻ: 3 card cuối xếp 4 + 4 + 4 để lấp đầy hàng.
 * - Không bao giờ trả span 12 (một card chiếm cả hàng).
 *
 * `total = 1` do component xử lý riêng (card đặt giữa), nên hàm trả mảng rỗng.
 */
export type AsymmetricRowSpan = 4 | 5 | 7;

export type AsymmetricRowItem = {
  span: AsymmetricRowSpan;
  variant: "wide" | "compact";
};

export function asymmetricRowLayout(total: number): AsymmetricRowItem[] {
  if (total < 2) return [];

  const paired = total % 2 === 0 ? total : total - 3;
  const layout: AsymmetricRowItem[] = [];

  for (let index = 0; index < paired; index += 2) {
    const wideFirst = (index / 2) % 2 === 0;
    layout.push(
      wideFirst
        ? { span: 7, variant: "wide" }
        : { span: 5, variant: "compact" },
      wideFirst
        ? { span: 5, variant: "compact" }
        : { span: 7, variant: "wide" },
    );
  }

  if (total % 2 === 1) {
    layout.push(
      { span: 4, variant: "compact" },
      { span: 4, variant: "compact" },
      { span: 4, variant: "compact" },
    );
  }

  return layout;
}
