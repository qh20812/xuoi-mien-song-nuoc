/**
 * Bố cục 12 cột cho các tour phụ trong danh sách `/tours` (sau tour lead).
 *
 * - Số chẵn: lặp lại cặp 7/5 cột.
 * - Số lẻ: thẻ cuối chiếm cả 12 cột để không chừa khoảng trống bên phải.
 */
export type TourCatalogLayout = "wide" | "compact" | "full";

export function tourCatalogLayout(
  index: number,
  total: number,
): TourCatalogLayout {
  if (total > 0 && total % 2 === 1 && index === total - 1) return "full";
  return index % 2 === 0 ? "wide" : "compact";
}
