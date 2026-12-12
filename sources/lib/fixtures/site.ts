import type { SiteSettings } from "@/lib/contracts/site";

export const siteSettings: SiteSettings = {
  name: "Xuôi Miền Sông Nước",
  tagline: "Hành trình Nam Bộ",
  description:
    "Tour miền Tây từ Sài Gòn: chợ nổi Cái Răng, rừng tràm U Minh Hạ, mốc tọa độ Đất Mũi. Đặt giữ chỗ online, xác nhận qua Zalo.",
  zalo: "0335 052 506",
  zaloHref: "https://zalo.me/0335052506",
  email: "Thu.lla01151@sinhvien.hoasen.edu.vn",
  emailHref: "mailto:Thu.lla01151@sinhvien.hoasen.edu.vn",
  address: "8 Nguyễn Văn Tráng Bến Thành Hồ Chí Minh",
  supportHours: "24/7",
  booking: {
    holdHours: 24,
    cancelCutoffDays: 3,
    maxGuestsPerOrder: 20,
    minDaysAhead: 3,
  },
};
