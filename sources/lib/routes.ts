/**
 * Đường dẫn public của storefront — nguồn duy nhất.
 *
 * Quy ước (xem `DESIGN.md` §9): URL public dùng tiếng Anh, label và nội dung UI dùng
 * tiếng Việt. Admin/API cũng dùng tiếng Anh nhưng khai báo riêng trong từng route.
 * Khi đổi một route, sửa ở đây và thêm redirect tương ứng trong `next.config.ts`.
 */
export const routes = {
  tours: "/tours",
  tourDetail: (slug: string) => `/tours/${slug}`,
  destinations: "/destinations",
  destinationDetail: (slug: string) => `/destinations/${slug}`,
  cuisines: "/cuisines",
  cuisineDetail: (slug: string) => `/cuisines/${slug}`,
  posts: "/posts",
  postDetail: (slug: string) => `/posts/${slug}`,
  contact: "/contact",
  booking: "/booking",
  orderLookup: "/order-lookup",
  program: "/program",
} as const;
