import type { JourneyLegInput } from "@/server/content/admin-journey";

/**
 * Bộ chặng mặc định của sơ đồ "Dọc theo triền sông phương Nam" — hành trình
 * trong lòng Cà Mau: vùng đệm rừng tràm U Minh Hạ → vườn quốc gia → rừng
 * tràm nguyên sinh → Đất Mũi.
 *
 * Trùng với `JOURNEY_LEGS` trong `prisma/seed.mjs` — giữ hai nơi khớp nhau để
 * admin có thể nạp lại bộ mẫu khi bảng `journey_legs` đang trống.
 */
export const defaultJourneyLegs: readonly JourneyLegInput[] = [
  {
    sortOrder: 1,
    fromPlace: "TP. Cà Mau",
    toPlace: "Rừng tràm kinh tế U Minh Hạ",
    title: "Qua vùng đệm rừng tràm",
    description:
      "Rời trung tâm TP. Cà Mau, men theo đường về hướng Bắc chừng 30 km để vào vùng đệm U Minh Hạ — nơi Công ty TNHH MTV Lâm nghiệp U Minh Hạ quản lý những cánh rừng tràm, keo lai trồng kê liếp.",
    durationText: "chưa đầy 1 giờ",
    distanceKm: 30,
    foodNote: "Mật ong rừng, cá đồng, bồn bồn",
  },
  {
    sortOrder: 2,
    fromPlace: "Rừng tràm kinh tế U Minh Hạ",
    toPlace: "Vườn quốc gia U Minh Hạ",
    title: "Chạm cửa ngõ vùng lõi UNESCO",
    description:
      "Từ rừng sản xuất bước vào Vườn quốc gia U Minh Hạ, vùng lõi của Khu dự trữ sinh quyển thế giới Mũi Cà Mau, nơi hệ sinh thái rừng tràm trên đất than bùn được bảo vệ nghiêm ngặt.",
    durationText: null,
    distanceKm: null,
    foodNote: null,
  },
  {
    sortOrder: 3,
    fromPlace: "Vườn quốc gia U Minh Hạ",
    toPlace: "Rừng tràm nguyên sinh",
    title: "Lạc vào rừng tràm nguyên sinh",
    description:
      "Đi xuồng len qua những kênh tràm thẳng tắp để vào Phân khu bảo tồn hệ sinh thái rừng tràm trên đất than bùn rộng 2.593,7 ha — mảng rừng nguyên sinh còn lại của U Minh Hạ.",
    durationText: null,
    distanceKm: null,
    foodNote: "Cá lóc đồng nướng, ong rừng",
  },
  {
    sortOrder: 4,
    fromPlace: "Rừng tràm nguyên sinh",
    toPlace: "Đất Mũi Cà Mau",
    title: "Xuôi về cực Nam Tổ quốc",
    description:
      "Rời U Minh Hạ, theo Quốc lộ 1 về Năm Căn rồi tiếp tục ra Đất Mũi. Điểm kết là Vườn quốc gia Mũi Cà Mau với cột mốc tọa độ GPS 0001, cột cờ Hà Nội và rừng ngập mặn nguyên sinh lớn nhất cả nước.",
    durationText: "khoảng 3 giờ",
    distanceKm: 130,
    foodNote: "Cua Cà Mau, vọp nướng, ba khía muối",
  },
];
