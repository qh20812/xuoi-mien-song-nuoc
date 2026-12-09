/**
 * Alias giữ tương thích cho trang ẩm thực.
 *
 * Logic nằm ở `lib/layout/asymmetric-rows.ts` để dùng chung với bài viết.
 */
export type {
  AsymmetricRowItem as CuisineRowItem,
  AsymmetricRowSpan as CuisineCardSpan,
} from "@/lib/layout/asymmetric-rows";
export { asymmetricRowLayout as cuisineRowLayout } from "@/lib/layout/asymmetric-rows";
