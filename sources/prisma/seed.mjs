/**
 * Seed dữ liệu THẬT cho Xuôi Miền Sông Nước.
 *
 * Nguồn dữ liệu (truy cập 21/10/2026):
 * - Toạ độ điểm đến: Wikidata / OpenStreetMap (Nominatim)
 * - Khoảng cách & thời gian di chuyển: OSRM (router.project-osrm.org), đường bộ thực tế
 * - Giá vé Mũi Cà Mau: camautourism.vn + muicamau.camau.gov.vn (30.000đ NL / 15.000đ TE 6–12 tuổi)
 * - Giá vé U Minh Hạ: bangoaihomestay.vn (10.000đ NL / 5.000đ TE; xuồng 150.000đ/khách)
 * - Nhà công tử Bạc Liêu: congtubaclieu.com.vn + các nguồn du lịch (30.000đ NL / 20.000đ TE)
 * - Nhà cổ Bình Thủy: canthotourism.vn (144 Bùi Hữu Nghĩa; vé 15.000–20.000đ)
 * - Chợ nổi Cái Răng: họp 4h–8h sáng
 * - Nhà thờ Tắc Sậy: ấp 2, QL1A, xã Phong Thạnh, Cà Mau; mở 4h–21h
 * - Giá tour 4N3Đ Sài Gòn – Cà Mau: tham khảo Viet Fun Travel (từ 4.190.000đ/khách)
 * - Ảnh: Wikimedia Commons (giấy phép tự do), URL gốc của từng file
 *
 * Chạy: npm run db:seed
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  CAMAU_DESTINATIONS,
  LEGACY_DESTINATION_SLUGS,
} from "./destinations-camau.mjs";
import {
  CAMAU_CUISINES,
  LEGACY_CUISINE_SLUGS,
} from "./cuisines-camau.mjs";

process.loadEnvFile(".env");

const prisma = new PrismaClient({ log: ["warn", "error"] });

// ---------------------------------------------------------------------------
// Ảnh thật từ Wikimedia Commons
// ---------------------------------------------------------------------------
const IMG = {
  // Ảnh điểm đến tải từ Wikimedia Commons (nguồn & giấy phép: public/images/CREDITS.md)
  vinhTrang: "/images/chua-vinh-trang.webp",
  thoiSon: "/images/cu-lao-thoi-son.webp",
  caiRang: "/images/cho-noi-cai-rang.webp",
  binhThuy: "/images/nha-co-binh-thuy.webp",
  chuaDoi: "/images/chua-doi-soc-trang.webp",
  congTu: "/images/nha-cong-tu-bac-lieu.webp",
  dienGio: "/images/canh-dong-dien-gio-bac-lieu.webp",
  tacSay: "/images/nha-tho-tac-say.webp",
  // Ảnh chụp trong chuyến Cà Mau – Đất Mũi
  uMinh: "/images/65-mui-ghe-dtc-kenh-rung-tram.webp",
  muiCaMau: "/images/50-cot-moc-mui-ca-mau-co-do.webp",
  cotCo: "/images/69-tuong-cua-bien-ca-mau.webp",
  gacKeo: "/images/66-dan-ong-mat-tren-gian-tre.webp",
  gheRungDuoc: "/images/71-khach-tren-ghe-may-rung-duoc.webp",
  loiKenh: "/images/79-nhom-tre-ngam-minh-duoi-kenh.webp",
  hoangHon: "/images/47-du-khach-ghe-may-hoang-hon.webp",
  tuongMe: "/images/51-tuong-dai-me-mui-ca-mau.webp",
  kenhNho: "/images/58-kenh-nho-in-bong-cay.webp",
  ongCanh: "/images/55-dan-ong-mat-bu-tren-canh.webp",
  nhaSan: "/images/62-xuong-go-ben-nha-san-beo.webp",
  gheHang: "/images/21-ghe-cho-hang-tren-kenh-2.webp",
  xuongMay: "/images/23-xuong-may-tren-kenh-phu-sa.webp",
  kenhBeo: "/images/63-mui-ghe-dtc-kenh-beo.webp",
  rungTram: "/images/36-nguoi-dan-luoi-trong-rung-tram.webp",
};

const gallery = (items) => items.map(([url, alt]) => ({ url, alt }));

// ---------------------------------------------------------------------------
// Helpers ngày tháng
// ---------------------------------------------------------------------------
const utcDate = (d) =>
  new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));

/** Ngày (UTC) của thứ `weekday` (0=CN … 6=T7) sắp tới, tính từ hôm nay. */
function nextWeekday(weekday, from = new Date()) {
  const d = utcDate(new Date(Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())));
  const diff = (weekday - d.getUTCDay() + 7) % 7 || 7;
  d.setUTCDate(d.getUTCDate() + diff);
  return d;
}

/** Chuỗi ngày khởi hành cách nhau `stepWeeks` tuần. */
function weeklyDates(weekday, weeks, stepWeeks = 1) {
  const first = nextWeekday(weekday);
  return Array.from({ length: weeks }, (_, i) => {
    const d = new Date(first);
    d.setUTCDate(d.getUTCDate() + i * 7 * stepWeeks);
    return d;
  });
}

// ---------------------------------------------------------------------------
// ĐIỂM ĐẾN (toạ độ thật)
// ---------------------------------------------------------------------------
const DESTINATIONS = CAMAU_DESTINATIONS;

// ---------------------------------------------------------------------------
// HÀNH TRÌNH LỚN (khoảng cách thật từ OSRM)
// ---------------------------------------------------------------------------
const JOURNEY_LEGS = [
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
    imageUrl: null,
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
    imageUrl: null,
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
    imageUrl: null,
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
    imageUrl: null,
  },
];

// ---------------------------------------------------------------------------
// ẨM THỰC
// ---------------------------------------------------------------------------
const CUISINES = CAMAU_CUISINES;

// ---------------------------------------------------------------------------
// TOUR + LỊCH TRÌNH
// ---------------------------------------------------------------------------
const TOURS = [
  {
    code: "XMSN-4N3D",
    slug: "sai-gon-can-tho-u-minh-ha-dat-mui-4n3d",
    name: "Sài Gòn – Cần Thơ – U Minh Hạ – Đất Mũi (4N3Đ)",
    tagline: "Trọn vẹn miền Tây: chợ nổi, rừng tràm, cực Nam Tổ quốc",
    summary:
      "Tour chủ lực 4 ngày 3 đêm đi qua 5 tỉnh/thành: Sài Gòn – Mỹ Tho – Cần Thơ – Sóc Trăng – Bạc Liêu – U Minh Hạ – Đất Mũi. Đi xuồng xuyên rừng tràm, ăn ong rừng, ngắm hoàng hôn ở mũi Cà Mau.",
    description:
      "Hành trình dành cho khách muốn đi một lần trọn miền Tây Nam Bộ. Ngày 1 rời Sài Gòn về Mỹ Tho – Cần Thơ; ngày 2 đi chợ nổi Cái Răng, nhà cổ Bình Thủy, chùa Dơi Sóc Trăng và nhà công tử Bạc Liêu; ngày 3 vào rừng tràm U Minh Hạ bằng xuồng máy; ngày 4 ra Đất Mũi chạm mốc toạ độ quốc gia và cột cờ Hà Nội trước khi về lại Sài Gòn. Xe du lịch đời mới, hướng dẫn viên tiếng Việt, lưu trú khách sạn 3 sao tại Cần Thơ – Bạc Liêu – Cà Mau.",
    durationDays: 4,
    durationNights: 3,
    basePriceAdult: 4190000,
    basePriceChild: 2930000,
    childAgeNote: "Trẻ em 5–10 tuổi: 70% giá người lớn; dưới 5 tuổi miễn phí nhưng vẫn tính 1 chỗ ngồi.",
    highlights: [
      "Chợ nổi Cái Răng lúc 5–7 giờ sáng",
      "Xuồng máy xuyên rừng tràm U Minh Hạ, câu cá, ăn ong rừng",
      "Mốc toạ độ quốc gia và cột cờ Hà Nội tại Mũi Cà Mau",
      "Nhà công tử Bạc Liêu và cánh đồng quạt gió",
    ],
    includes: [
      "Xe du lịch đời mới có máy lạnh suốt tuyến",
      "3 đêm khách sạn 3 sao (2 khách/phòng)",
      "Các bữa ăn theo chương trình (3 sáng, 4 trưa, 3 tối)",
      "Vé tham quan, xuồng máy U Minh Hạ, cano/xe điện Đất Mũi",
      "Hướng dẫn viên tiếng Việt, bảo hiểm du lịch",
      "Nước uống, khăn lạnh hằng ngày",
    ],
    excludes: [
      "Chi phí cá nhân, đồ uống ngoài chương trình",
      "Phụ thu phòng đơn (nếu ở 1 mình)",
      "Phụ thu lễ, Tết theo bảng giá của đơn vị lưu trú",
      "VAT (nếu khách cần hoá đơn)",
    ],
    cancellationPolicy:
      "Huỷ miễn phí trước 3 ngày khởi hành. Sát ngày hơn, vui lòng liên hệ Zalo để được hỗ trợ. Trường hợp bất khả kháng (thiên tai, dịch bệnh, lệnh cấm đi lại) được bảo lưu hoặc hoàn theo thoả thuận.",
    packingNotes:
      "Giày bám tốt hoặc dép quai hậu, áo chống nắng, mũ rộng vành, kem chống muỗi, thuốc say sóng, pin dự phòng. Nên mang áo mưa mỏng vì miền Tây mưa rào bất chợt.",
    coverImageUrl: IMG.xuongMay,
    gallery: gallery([
      [IMG.muiCaMau, "Cột mốc Mũi Cà Mau"],
      [IMG.gacKeo, "Giàn ong gác kèo trong rừng tràm"],
      [IMG.gheRungDuoc, "Đoàn khách trên ghe máy giữa rừng đước"],
      [IMG.loiKenh, "Ngâm mình dưới kênh rừng đước"],
    ]),
    seoTitle: "Tour Sài Gòn – Cần Thơ – U Minh Hạ – Đất Mũi 4N3Đ",
    seoDescription:
      "Tour 4 ngày 3 đêm Sài Gòn – Cần Thơ – U Minh Hạ – Đất Mũi: chợ nổi Cái Răng, rừng tràm, mốc toạ độ quốc gia. Giá từ 4.190.000đ/khách.",
    isFeatured: true,
    sortOrder: 1,
    itinerary: [
      {
        dayNumber: 1,
        title: "Sài Gòn – Mỹ Tho – Cần Thơ",
        meals: { breakfast: "Tự túc", lunch: "Hủ tiếu Mỹ Tho", dinner: "Lẩu mắm Cần Thơ" },
        hotel: "Khách sạn 3 sao tại Cần Thơ",
        items: [
          {
            slot: "morning",
            title: "Đón khách và khởi hành",
            content:
              "Xe và hướng dẫn viên đón khách tại trung tâm TP.HCM từ 6:00, theo cao tốc Trung Lương về Mỹ Tho (72 km, khoảng 1 giờ 30 phút).",
          },
          {
            slot: "afternoon",
            title: "Chùa Vĩnh Tràng – cù lao Thới Sơn",
            content:
              "Tham quan chùa Vĩnh Tràng, sau đó ra bến thuyền qua cồn Lân. Đi xuồng nhỏ trong mương vườn, nghe đờn ca tài tử, thưởng thức trái cây và mật ong.",
          },
          {
            slot: "evening",
            title: "Về Cần Thơ, dạo bến Ninh Kiều",
            content:
              "Tiếp tục 109 km về Cần Thơ (khoảng 2 giờ). Nhận phòng, ăn tối đặc sản và tự do dạo bến Ninh Kiều, chợ đêm.",
          },
        ],
      },
      {
        dayNumber: 2,
        title: "Cần Thơ – Sóc Trăng – Bạc Liêu",
        meals: { breakfast: "Hủ tiếu trên sông", lunch: "Bún nước lèo Sóc Trăng", dinner: "Hải sản Bạc Liêu" },
        hotel: "Khách sạn 3 sao tại Bạc Liêu",
        items: [
          {
            slot: "morning",
            title: "Chợ nổi Cái Răng lúc bình minh",
            content:
              "Khởi hành 5:15, lên tàu nhỏ len giữa các ghe trái cây, rau củ. Ăn sáng hủ tiếu/bún riêu ngay trên sông rồi ghé nhà cổ Bình Thủy (vé 15.000–20.000đ).",
          },
          {
            slot: "afternoon",
            title: "Chùa Dơi Sóc Trăng",
            content:
              "Di chuyển 64 km (khoảng 1 giờ 15 phút) tới Sóc Trăng. Tham quan chùa Dơi (Mahatup) – ngôi chùa Khmer với hàng vạn con dơi quạ, tìm hiểu văn hoá Khmer Nam Bộ.",
          },
          {
            slot: "evening",
            title: "Nhà công tử Bạc Liêu – cánh đồng quạt gió",
            content:
              "Tiếp tục 50 km tới Bạc Liêu. Tham quan nhà công tử Bạc Liêu (vé 30.000đ), ra cánh đồng điện gió ngắm hoàng hôn. Ăn tối hải sản, nghỉ đêm tại Bạc Liêu.",
          },
        ],
      },
      {
        dayNumber: 3,
        title: "Bạc Liêu – U Minh Hạ – Cà Mau",
        meals: { breakfast: "Tại khách sạn", lunch: "Cơm đồng quê U Minh", dinner: "Lẩu mắm U Minh" },
        hotel: "Khách sạn 3 sao tại TP Cà Mau",
        items: [
          {
            slot: "morning",
            title: "Vào rừng tràm U Minh Hạ",
            content:
              "Rời Bạc Liêu 95 km (khoảng 1 giờ 45 phút) tới Vườn quốc gia U Minh Hạ. Đổi sang xuồng máy, xuyên kênh tràm, nghe kể chuyện gác kèo ong và nghề làm mật ong rừng.",
          },
          {
            slot: "afternoon",
            title: "Câu cá, ăn ong rừng",
            content:
              "Câu cá đồng trên kênh, thử mật ong rừng nguyên chất, ăn trưa với cá lóc nướng và rau rừng. Thời gian tự do chụp ảnh dưới tán tràm.",
          },
          {
            slot: "evening",
            title: "Về TP Cà Mau",
            content:
              "Khoảng 35 km về TP Cà Mau. Ăn tối lẩu mắm, dạo chợ đêm Cà Mau và nghỉ đêm.",
          },
        ],
      },
      {
        dayNumber: 4,
        title: "Cà Mau – Đất Mũi – Sài Gòn",
        meals: { breakfast: "Tại khách sạn", lunch: "Hải sản Đất Mũi", dinner: "Tự túc trên đường về" },
        hotel: null,
        items: [
          {
            slot: "morning",
            title: "Mốc toạ độ quốc gia – cột cờ Hà Nội",
            content:
              "Đi khoảng 100 km ra Đất Mũi. Tham quan mốc toạ độ quốc gia, cột cờ Hà Nội (hơn 41 m), đi bộ xuyên rừng đước hoặc thuê cano ra bãi bồi. Vé vào cổng 30.000đ/người lớn.",
          },
          {
            slot: "afternoon",
            title: "Hải sản Đất Mũi và lên đường về",
            content:
              "Ăn trưa hải sản (cua, vọp nướng, ba khía). Khởi hành về Sài Gòn, dự kiến 6–7 giờ di chuyển, có dừng nghỉ giữa đường.",
          },
          {
            slot: "evening",
            title: "Về lại Sài Gòn",
            content:
              "Dự kiến có mặt tại TP.HCM khoảng 20:00–21:00. Kết thúc tour, chia tay đoàn.",
          },
        ],
      },
    ],
    departures: { weekday: 6, weeks: 10, capacity: 24 },
  },
  {
    code: "XMSN-3N2D",
    slug: "sai-gon-can-tho-dat-mui-3n2d",
    name: "Sài Gòn – Cần Thơ – Đất Mũi (3N2Đ)",
    tagline: "Bản gọn của hành trình, vẫn đủ chợ nổi và cực Nam",
    summary:
      "3 ngày 2 đêm cho khách có ít thời gian: chợ nổi Cái Răng, Sóc Trăng, Bạc Liêu và Đất Mũi. Bỏ chặng rừng tràm U Minh Hạ.",
    description:
      "Tour 3N2Đ lược bớt chặng U Minh Hạ để phù hợp khách gia đình hoặc khách đi cuối tuần. Ngày 1 Sài Gòn – Mỹ Tho – Cần Thơ; ngày 2 chợ nổi Cái Răng – Sóc Trăng – Bạc Liêu – Cà Mau; ngày 3 Đất Mũi rồi về Sài Gòn.",
    durationDays: 3,
    durationNights: 2,
    basePriceAdult: 3190000,
    basePriceChild: 2230000,
    childAgeNote: "Trẻ em 5–10 tuổi: 70% giá người lớn; dưới 5 tuổi miễn phí nhưng vẫn tính 1 chỗ ngồi.",
    highlights: [
      "Chợ nổi Cái Răng",
      "Chùa Dơi và nhà công tử Bạc Liêu",
      "Mốc toạ độ quốc gia và cột cờ Hà Nội",
    ],
    includes: [
      "Xe du lịch máy lạnh",
      "2 đêm khách sạn 3 sao",
      "Các bữa ăn theo chương trình",
      "Vé tham quan, tàu chợ nổi, xe điện Đất Mũi",
      "Hướng dẫn viên, bảo hiểm du lịch",
    ],
    excludes: ["Chi phí cá nhân", "Phụ thu phòng đơn", "Phụ thu lễ Tết", "VAT"],
    cancellationPolicy:
      "Huỷ miễn phí trước 3 ngày khởi hành. Sát ngày hơn, vui lòng liên hệ Zalo để được hỗ trợ.",
    packingNotes:
      "Áo chống nắng, mũ, kem chống muỗi, thuốc say sóng, giày bám tốt. Mang theo áo mưa mỏng.",
    coverImageUrl: IMG.gheHang,
    gallery: gallery([
      [IMG.tuongMe, "Tượng đài Mẹ tại Mũi Cà Mau"],
      [IMG.hoangHon, "Đoàn khách trên ghe máy lúc hoàng hôn"],
      [IMG.cotCo, "Tượng cua biển và cột cờ Mũi Cà Mau"],
    ]),
    seoTitle: "Tour Sài Gòn – Cần Thơ – Đất Mũi 3N2Đ",
    seoDescription:
      "Tour 3 ngày 2 đêm Sài Gòn – Cần Thơ – Đất Mũi: chợ nổi Cái Răng, nhà công tử Bạc Liêu, mốc toạ độ quốc gia. Giá từ 3.190.000đ/khách.",
    isFeatured: true,
    sortOrder: 2,
    itinerary: [
      {
        dayNumber: 1,
        title: "Sài Gòn – Mỹ Tho – Cần Thơ",
        meals: { breakfast: "Tự túc", lunch: "Đặc sản Mỹ Tho", dinner: "Lẩu mắm Cần Thơ" },
        hotel: "Khách sạn 3 sao tại Cần Thơ",
        items: [
          { slot: "morning", title: "Khởi hành về Mỹ Tho", content: "Đón khách 6:00, đi cao tốc Trung Lương 72 km." },
          { slot: "afternoon", title: "Chùa Vĩnh Tràng – cồn Lân", content: "Tham quan chùa và cù lao Thới Sơn, nghe đờn ca tài tử." },
          { slot: "evening", title: "Cần Thơ về đêm", content: "Nhận phòng, ăn tối, dạo bến Ninh Kiều." },
        ],
      },
      {
        dayNumber: 2,
        title: "Cần Thơ – Sóc Trăng – Bạc Liêu – Cà Mau",
        meals: { breakfast: "Hủ tiếu trên sông", lunch: "Bún nước lèo", dinner: "Hải sản Cà Mau" },
        hotel: "Khách sạn 3 sao tại TP Cà Mau",
        items: [
          { slot: "morning", title: "Chợ nổi Cái Răng", content: "Đi tàu từ 5:15, ăn sáng trên sông, ghé nhà cổ Bình Thủy." },
          { slot: "afternoon", title: "Chùa Dơi – nhà công tử Bạc Liêu", content: "64 km tới Sóc Trăng, sau đó 50 km tới Bạc Liêu." },
          { slot: "evening", title: "Điện gió Bạc Liêu – Cà Mau", content: "Ngắm hoàng hôn ở cánh đồng quạt gió, ăn tối và về Cà Mau nghỉ." },
        ],
      },
      {
        dayNumber: 3,
        title: "Đất Mũi – Sài Gòn",
        meals: { breakfast: "Tại khách sạn", lunch: "Hải sản Đất Mũi", dinner: "Tự túc" },
        hotel: null,
        items: [
          { slot: "morning", title: "Mốc toạ độ – cột cờ Hà Nội", content: "100 km ra Đất Mũi, tham quan mốc toạ độ, cột cờ, rừng đước." },
          { slot: "afternoon", title: "Ăn trưa và về Sài Gòn", content: "Ăn hải sản, khởi hành về TP.HCM." },
          { slot: "evening", title: "Kết thúc tour", content: "Dự kiến về TP.HCM 20:00–21:00." },
        ],
      },
    ],
    departures: { weekday: 5, weeks: 10, capacity: 20 },
  },
  {
    code: "XMSN-2N1D",
    slug: "trai-nghiem-u-minh-ha-2n1d",
    name: "Trải nghiệm U Minh Hạ (2N1Đ)",
    tagline: "Một đêm giữa rừng tràm, xuồng, cá đồng và mật ong rừng",
    summary:
      "Tour ngắn tập trung vào rừng tràm U Minh Hạ: xuồng máy xuyên kênh, câu cá, ăn ong rừng, ngủ homestay trong rừng. Phù hợp khách thích sinh thái, tránh ồn ào.",
    description:
      "Tour 2N1Đ dành riêng cho U Minh Hạ. Ngày 1 từ Sài Gòn về Cà Mau rồi vào rừng, đi xuồng, câu cá, ăn tối trong rừng và nghỉ homestay. Ngày 2 tiếp tục đi kênh nhỏ, thử mật ong rừng, ăn trưa với cá đồng rồi về lại Sài Gòn.",
    durationDays: 2,
    durationNights: 1,
    basePriceAdult: 1890000,
    basePriceChild: 1320000,
    childAgeNote: "Trẻ em 5–10 tuổi: 70% giá người lớn; dưới 5 tuổi miễn phí nhưng vẫn tính 1 chỗ ngồi.",
    highlights: [
      "Xuồng máy xuyên rừng tràm",
      "Câu cá đồng, ăn ong rừng",
      "Ngủ homestay trong rừng",
    ],
    includes: [
      "Xe du lịch khứ hồi Sài Gòn – Cà Mau",
      "1 đêm homestay trong rừng",
      "3 bữa chính, 1 bữa sáng",
      "Vé vào cổng, xuồng máy, hướng dẫn viên",
    ],
    excludes: ["Đồ uống", "Chi phí cá nhân", "Phụ thu lễ Tết"],
    cancellationPolicy:
      "Huỷ miễn phí trước 3 ngày khởi hành. Sát ngày hơn, vui lòng liên hệ Zalo để được hỗ trợ.",
    packingNotes:
      "Quần áo dài tay, kem chống muỗi, đèn pin, dép quai hậu, thuốc dị ứng. Rừng tràm ẩm và nhiều muỗi vào chiều tối.",
    coverImageUrl: IMG.nhaSan,
    gallery: gallery([
      [IMG.kenhNho, "Kênh nhỏ in bóng cây"],
      [IMG.ongCanh, "Đàn ong mật bám trên cành"],
    ]),
    seoTitle: "Tour trải nghiệm U Minh Hạ 2N1Đ",
    seoDescription:
      "Tour 2 ngày 1 đêm U Minh Hạ: xuồng xuyên rừng tràm, câu cá, ăn ong rừng, ngủ homestay. Giá từ 1.890.000đ/khách.",
    isFeatured: true,
    sortOrder: 3,
    itinerary: [
      {
        dayNumber: 1,
        title: "Sài Gòn – U Minh Hạ",
        meals: { breakfast: "Tự túc", lunch: "Cơm đồng quê", dinner: "Lẩu mắm U Minh" },
        hotel: "Homestay trong Vườn quốc gia U Minh Hạ",
        items: [
          { slot: "morning", title: "Khởi hành đi Cà Mau", content: "Đón khách 5:30, đi khoảng 6 giờ theo QL1A." },
          { slot: "afternoon", title: "Vào rừng tràm", content: "Tới U Minh Hạ, nhận phòng homestay, lên xuồng máy xuyên kênh tràm." },
          { slot: "evening", title: "Đêm trong rừng", content: "Câu cá, ăn tối lẩu mắm, nghe kể chuyện gác kèo ong, ngắm đom đóm." },
        ],
      },
      {
        dayNumber: 2,
        title: "U Minh Hạ – Sài Gòn",
        meals: { breakfast: "Tại homestay", lunch: "Cá đồng nướng", dinner: "Tự túc" },
        hotel: null,
        items: [
          { slot: "morning", title: "Kênh nhỏ và mật ong rừng", content: "Đi xuồng kênh nhỏ, thử mật ong rừng, chụp ảnh dưới tán tràm." },
          { slot: "afternoon", title: "Về TP Cà Mau", content: "Ăn trưa với cá đồng, ghé chợ Cà Mau mua đặc sản." },
          { slot: "evening", title: "Về Sài Gòn", content: "Khởi hành về TP.HCM, dự kiến 20:00." },
        ],
      },
    ],
    departures: { weekday: 6, weeks: 6, capacity: 16, stepWeeks: 2 },
  },
];

// ---------------------------------------------------------------------------
// BÀI VIẾT
// ---------------------------------------------------------------------------
const POSTS = [
  {
    slug: "mua-nao-di-u-minh-ha-dep-nhat",
    title: "Mùa nào đi U Minh Hạ đẹp nhất?",
    excerpt:
      "Mùa khô cho bạn rừng tràm khô ráo, mùa nước nổi cho bạn kênh đầy cá. Mỗi mùa một kiểu đẹp – chọn theo thứ bạn muốn trải nghiệm.",
    content: `U Minh Hạ có hai mùa rõ rệt, và mỗi mùa cho một trải nghiệm khác hẳn.

**Mùa khô (tháng 12 – tháng 4)** là thời điểm dễ đi nhất. Trời ít mưa, kênh rạch cạn hơn, đường vào rừng thuận tiện. Đây cũng là mùa ong rừng cho mật, nên các homestay thường tổ chức hoạt động gác kèo ong, thử mật. Nếu bạn sợ muỗi và ẩm, đây là lựa chọn tốt hơn.

**Mùa nước nổi (tháng 9 – tháng 11)** biến U Minh Hạ thành một vùng nước mênh mông. Kênh đầy cá, cảnh quan xanh mướt, nhưng một số tuyến xuồng có thể thay đổi lịch trình. Đi mùa này nhớ mang áo mưa và giày chống trượt.

**Mùa mưa (tháng 5 – tháng 8)** ít khách hơn, giá dịch vụ dễ chịu hơn, nhưng mưa rào thường đến buổi chiều. Nếu đi, hãy xếp hoạt động ngoài trời vào buổi sáng.

Một lưu ý thực tế: rừng tràm rất ẩm và nhiều muỗi vào chiều tối. Bất kể mùa nào, kem chống muỗi và quần áo dài tay là thứ không thể thiếu.`,
    category: "kinh-nghiem",
    tags: ["u-minh-ha", "mua-nao", "sinh-thai"],
    topic: "thoi-tiet",
    relatedTourCodes: ["XMSN-4N3D", "XMSN-2N1D"],
    isFeatured: false,
    coverImageUrl: IMG.kenhBeo,
    publishedAt: new Date("2026-09-15T08:00:00Z"),
  },
  {
    slug: "mang-gi-khi-vao-rung-tram",
    title: "Mang gì khi vào rừng tràm U Minh Hạ?",
    excerpt:
      "Danh sách thực dụng từ người đi thật: chống muỗi, chống nước, chống nắng và một chút pin dự phòng.",
    content: `Rừng tràm không phải nơi để mặc đẹp. Đây là danh sách tối thiểu nên có trong balo.

**Chống muỗi là ưu tiên số 1.** Kem chống muỗi (có DEET hoặc picaridin), quần dài, áo dài tay sáng màu. Rừng tràm ẩm quanh năm, muỗi hoạt động mạnh nhất lúc chiều tối và sáng sớm.

**Chống nước.** Dép quai hậu hoặc giày bám tốt, một bộ quần áo khô để thay, túi chống nước cho điện thoại. Xuồng nhỏ có thể té nước khi qua kênh hẹp.

**Chống nắng.** Mũ rộng vành, áo chống nắng, kính râm. Trên kênh gần như không có bóng râm vào giữa trưa.

**Y tế cơ bản.** Thuốc say sóng (nếu đi cano ra Đất Mũi), thuốc dị ứng, băng cá nhân, men tiêu hoá. Trong rừng không có hiệu thuốc gần.

**Thiết bị.** Pin dự phòng, đèn pin nhỏ, túi rác để mang rác ra ngoài. Sóng điện thoại trong rừng yếu, nên tải trước bản đồ offline.

Cuối cùng: mang theo tiền mặt. Nhiều homestay và quán nhỏ trong vùng không quét thẻ.`,
    category: "kinh-nghiem",
    tags: ["u-minh-ha", "hanh-ly", "an-toan"],
    topic: "hanh-ly",
    relatedTourCodes: ["XMSN-4N3D", "XMSN-2N1D"],
    checklist: [
      "Kem chống muỗi có DEET hoặc picaridin",
      "Quần dài và áo dài tay sáng màu",
      "Dép quai hậu hoặc giày bám tốt",
      "Một bộ quần áo khô và túi chống nước",
      "Mũ rộng vành, áo chống nắng, kính râm",
      "Thuốc say sóng, thuốc dị ứng, băng cá nhân",
      "Pin dự phòng, đèn pin nhỏ, bản đồ offline",
      "Tiền mặt cho homestay và quán nhỏ",
    ],
    isFeatured: true,
    coverImageUrl: IMG.rungTram,
    publishedAt: new Date("2026-09-28T08:00:00Z"),
  },
  {
    slug: "kinh-nghiem-check-in-dat-mui-trong-ngay",
    title: "Kinh nghiệm check-in Đất Mũi trong ngày",
    excerpt:
      "Đi – ăn – chụp ảnh – về trong một ngày: vé 30.000đ, cano 800.000đ/chuyến và khung giờ hoàng hôn đẹp nhất.",
    content: `Đất Mũi nằm ở xã Đất Mũi, cách TP Cà Mau khoảng 100 km. Nếu chỉ có một ngày, bạn vẫn đi được nếu xuất phát sớm.

**Lịch trình gợi ý.** 5:30 rời Cà Mau, 8:00 tới khu du lịch. Tham quan mốc toạ độ quốc gia, cột cờ Hà Nội (cao hơn 41 m), đi bộ hoặc xe điện ra bãi bồi. Ăn trưa hải sản, 14:00 lên đường về, 17:00 có mặt lại TP Cà Mau.

**Chi phí thực tế.** Vé vào cổng 30.000đ/người lớn, 15.000đ/trẻ em 6–12 tuổi, miễn phí dưới 6 tuổi. Xe điện trung chuyển 10.000–15.000đ/lượt. Nếu muốn ra bãi bồi hoặc xuyên rừng đước, thuê cano khoảng 800.000–1.200.000đ/chuyến (6–10 khách) cho tuyến ngắn.

**Chụp ảnh.** Buổi sáng ánh sáng mềm, ít người. Hoàng hôn khoảng 17:30–18:00 rất đẹp nhưng về Cà Mau sẽ muộn – nếu ở lại, nên ngủ một đêm.

**Lưu ý.** Nắng và gió biển mạnh, không có nhiều bóng râm. Mang nước, mũ, kem chống nắng. Cuối tuần đông hơn ngày thường, nên đi sớm để tránh xếp hàng mua vé.`,
    category: "kinh-nghiem",
    tags: ["dat-mui", "ca-mau", "mot-ngay"],
    topic: "dat-mui",
    relatedTourCodes: ["XMSN-4N3D", "XMSN-3N2D"],
    isFeatured: false,
    coverImageUrl: IMG.tuongMe,
    publishedAt: new Date("2026-10-10T08:00:00Z"),
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
const FAQS = [
  {
    question: "Tour có bao gồm vé máy bay hoặc tàu không?",
    answer:
      "Không. Tất cả tour đều khởi hành từ TP.HCM bằng xe du lịch. Khách ở tỉnh khác tự túc di chuyển đến điểm hẹn.",
    category: "transport",
    placement: "contact",
    sortOrder: 1,
  },
  {
    question: "Trẻ em mấy tuổi được miễn phí?",
    answer:
      "Trẻ dưới 5 tuổi miễn phí khi ngồi cùng bố mẹ (không tính suất ăn và giường riêng). Trẻ 5–10 tuổi tính 70% giá người lớn. Từ 11 tuổi tính như người lớn.",
    category: "booking",
    sortOrder: 2,
  },
  {
    question: "Đi U Minh Hạ có nguy hiểm cho trẻ nhỏ không?",
    answer:
      "Đường xuồng an toàn nếu trẻ mặc áo phao (đơn vị cung cấp) và ngồi yên. Tuy nhiên rừng ẩm, nhiều muỗi, nên cân nhắc với trẻ dưới 3 tuổi hoặc trẻ dễ say sóng.",
    category: "safety",
    placement: "contact",
    sortOrder: 3,
  },
  {
    question: "Đi chợ nổi Cái Răng có say sóng không?",
    answer:
      "Tàu nhỏ đi trên sông êm, ít say. Chặng dễ say nhất là cano ra Đất Mũi nếu biển động. Mang thuốc say sóng nếu bạn nhạy cảm.",
    category: "safety",
    sortOrder: 4,
  },
  {
    question: "Nên đi vào mùa mưa hay mùa khô?",
    answer:
      "Mùa khô (tháng 12–4) dễ chịu nhất. Mùa nước nổi (tháng 9–11) đẹp và nhiều cá nhưng có mưa rào. Mùa mưa (tháng 5–8) vắng khách, giá mềm hơn.",
    category: "weather",
    sortOrder: 5,
  },
  {
    question: "Đặt tour có cần thanh toán trước không?",
    answer:
      "Không. Website chỉ giữ chỗ, không thu tiền online. Sau khi gửi đơn, nhân viên sẽ nhắn Zalo xác nhận và hướng dẫn thanh toán theo thoả thuận.",
    category: "booking",
    placement: "contact",
    sortOrder: 6,
  },
  {
    question: "Có thể huỷ đơn đã đặt không?",
    answer:
      "Có. Vào trang Tra cứu đơn, nhập mã đơn và số điện thoại để huỷ. Bạn có thể tự huỷ trước 3 ngày khởi hành; sát ngày hơn vui lòng nhắn Zalo. Vì chưa thanh toán online, việc hoàn cọc (nếu có) do bộ phận đặt tour xử lý.",
    category: "booking",
    placement: "contact",
    sortOrder: 7,
  },
  {
    question: "Tour có phụ thu lễ, Tết không?",
    answer:
      "Có. Các ngày lễ lớn và Tết Nguyên đán thường phụ thu 10–20% do giá khách sạn và dịch vụ tăng. Mức phụ thu được ghi rõ khi xác nhận đơn.",
    category: "booking",
    sortOrder: 8,
  },
  {
    question: "Quy trình giữ chỗ và đặt cọc diễn ra như thế nào?",
    answer:
      "Bạn điền thông tin liên hệ và chọn chuyến mong muốn; website chưa thu tiền online. Trong thời gian giữ chỗ 24 giờ, nhân viên sẽ nhắn Zalo để xác nhận và hướng dẫn đặt cọc. Đơn được xác nhận sau khi hoàn tất bước này.",
    category: "booking",
    placement: "home",
    sortOrder: 9,
  },
  {
    question: "Trẻ em mấy tuổi được miễn phí?",
    answer:
      "Trẻ dưới 5 tuổi được miễn phí và vẫn được xếp một chỗ ngồi riêng. Khi đặt, bạn ghi rõ nhu cầu ăn uống và ngủ nghỉ của bé để được tư vấn.",
    category: "booking",
    placement: "home",
    sortOrder: 10,
  },
  {
    question: "Có thể hủy hoặc dời lịch không?",
    answer:
      "Bạn có thể tự hủy trước 3 ngày khởi hành hoặc liên hệ Zalo nếu sát ngày. Việc dời lịch được hỗ trợ miễn phí; nhân viên sẽ kiểm tra chỗ trống và hướng dẫn thủ tục.",
    category: "booking",
    placement: "home",
    sortOrder: 11,
  },
  {
    question: "Đón khách ở đâu?",
    answer:
      "Khách được đón tại trung tâm Quận 1 hoặc Bến xe Miền Tây. Điểm đón cụ thể sẽ được xác nhận qua Zalo trước ngày khởi hành.",
    category: "transport",
    placement: "home",
    sortOrder: 12,
  },
];

// ---------------------------------------------------------------------------
// THƯ VIỆN ẢNH
// ---------------------------------------------------------------------------
const MEDIA = [
  { url: IMG.caiRang, title: "Chợ nổi Cái Răng", alt: "Ghe thuyền bán trái cây trên chợ nổi Cái Răng", tags: ["cho-noi", "can-tho"], sortOrder: 1 },
  { url: IMG.uMinh, title: "Rừng tràm U Minh Hạ", alt: "Kênh tràm trong Vườn quốc gia U Minh Hạ", tags: ["u-minh-ha", "rung"], sortOrder: 2 },
  { url: IMG.muiCaMau, title: "Mũi Cà Mau", alt: "Cột mốc Mũi Cà Mau với cờ đỏ sao vàng", tags: ["dat-mui", "ca-mau"], sortOrder: 3 },
  { url: IMG.vinhTrang, title: "Chùa Vĩnh Tràng", alt: "Chùa Vĩnh Tràng ở Mỹ Tho", tags: ["my-tho", "chua"], sortOrder: 4 },
  { url: IMG.thoiSon, title: "Cù lao Thới Sơn", alt: "Tàu du lịch ghé cồn Lân", tags: ["my-tho", "cu-lao"], sortOrder: 5 },
  { url: IMG.binhThuy, title: "Nhà cổ Bình Thủy", alt: "Nhà cổ Bình Thủy ở Cần Thơ", tags: ["can-tho", "kien-truc"], sortOrder: 6 },
  { url: IMG.chuaDoi, title: "Chùa Dơi", alt: "Chùa Dơi (Mahatup) ở Sóc Trăng", tags: ["soc-trang", "chua"], sortOrder: 7 },
  { url: IMG.congTu, title: "Nhà công tử Bạc Liêu", alt: "Dinh thự nhà công tử Bạc Liêu", tags: ["bac-lieu", "kien-truc"], sortOrder: 8 },
  { url: IMG.dienGio, title: "Cánh đồng quạt gió Bạc Liêu", alt: "Các trụ tuabin điện gió Bạc Liêu", tags: ["bac-lieu", "dien-gio"], sortOrder: 9 },
  // Ảnh món ăn Cà Mau sinh từ CAMAU_CUISINES để thư viện ảnh luôn khớp dữ liệu món.
  ...CAMAU_CUISINES.filter((cuisine) => cuisine.imageUrl).map((cuisine, index) => ({
    url: cuisine.imageUrl,
    title: cuisine.name,
    alt: `${cuisine.name} - ẩm thực Cà Mau`,
    tags: ["am-thuc", "ca-mau"],
    sortOrder: 10 + index,
  })),
  // Ảnh điểm đến sinh từ CAMAU_DESTINATIONS để thư viện ảnh luôn khớp dữ liệu điểm đến.
  ...CAMAU_DESTINATIONS.filter((destination) => destination.coverImageUrl).map(
    (destination, index) => ({
      url: destination.coverImageUrl,
      title: destination.name,
      alt: `${destination.name} - điểm đến Cà Mau`,
      tags: ["diem-den", "ca-mau"],
      sortOrder: 30 + index,
    }),
  ),
];

// ---------------------------------------------------------------------------
// CẤU HÌNH SITE (thay Zalo thật trước khi go-live)
// ---------------------------------------------------------------------------
const SETTINGS = {
  site: {
    name: "Xuôi Miền Sông Nước",
    slogan: "Xuôi dòng về miền Tây, chạm cực Nam Tổ quốc",
    zalo: "0335052506",
    email: "hello@xuoiemiensongnuoc.vn",
    address: "TP. Hồ Chí Minh",
    workingHours: "08:00 – 20:00 hằng ngày",
  },
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: "",
  },
  seo: {
    titleTemplate: "%s | Xuôi Miền Sông Nước",
    defaultTitle: "Xuôi Miền Sông Nước – Tour miền Tây, U Minh Hạ, Đất Mũi",
    defaultDescription:
      "Tour miền Tây từ Sài Gòn: chợ nổi Cái Răng, rừng tràm U Minh Hạ, mốc toạ độ Đất Mũi. Đặt giữ chỗ online, xác nhận qua Zalo.",
    ogImage: IMG.hoangHon,
  },
  booking: {
    minDaysAhead: 3,
    maxGuestsPerOrder: 20,
    holdHours: 24,
    cancelCutoffDays: 3,
    cancellationPolicy:
      "Huỷ miễn phí trước 3 ngày khởi hành. Sát ngày hơn, vui lòng liên hệ Zalo để được hỗ trợ. Trường hợp bất khả kháng được bảo lưu hoặc hoàn theo thoả thuận.",
  },
};

// ---------------------------------------------------------------------------
// SEED
// ---------------------------------------------------------------------------
async function seedSettings() {
  // Mặc định chỉ tạo khoá mới, không ghi đè giá trị admin đã sửa.
  // SEED_FORCE_SETTINGS=1 dùng khi cần đồng bộ lại toàn bộ giá trị mặc định.
  const force = process.env.SEED_FORCE_SETTINGS === "1";
  for (const [key, value] of Object.entries(SETTINGS)) {
    await prisma.setting.upsert({
      where: { key },
      update: force ? { value } : {},
      create: { key, value },
    });
  }
}

async function seedDestinations() {
  for (const d of DESTINATIONS) {
    await prisma.destination.upsert({
      where: { slug: d.slug },
      update: { ...d },
      create: { ...d },
    });
  }

  // B? c?c ?i?m ??n c? kh?ng c?n thu?c b? C? Mau.
  await prisma.destination.deleteMany({
    where: { slug: { in: LEGACY_DESTINATION_SLUGS } },
  });
}

async function seedJourneyLegs() {
  await prisma.journeyLeg.deleteMany();
  await prisma.journeyLeg.createMany({ data: JOURNEY_LEGS });
}

async function seedCuisines() {
  for (const c of CUISINES) {
    await prisma.cuisine.upsert({
      where: { slug: c.slug },
      update: { ...c },
      create: { ...c },
    });
  }

  // Bỏ các món cũ không còn thuộc bộ Cà Mau.
  await prisma.cuisine.deleteMany({
    where: { slug: { in: LEGACY_CUISINE_SLUGS } },
  });
}

async function seedTours() {
  for (const t of TOURS) {
    const { itinerary, departures, ...tourData } = t;

    const tour = await prisma.tour.upsert({
      where: { code: t.code },
      update: { ...tourData, status: "published" },
      create: { ...tourData, status: "published" },
    });

    // Lịch trình: xoá và tạo lại (cascade items)
    await prisma.tourItineraryDay.deleteMany({ where: { tourId: tour.id } });
    for (const day of itinerary) {
      await prisma.tourItineraryDay.create({
        data: {
          tourId: tour.id,
          dayNumber: day.dayNumber,
          title: day.title,
          meals: day.meals,
          hotel: day.hotel,
          items: {
            create: day.items.map((item, index) => ({
              slot: item.slot,
              title: item.title,
              content: item.content,
              sortOrder: index,
            })),
          },
        },
      });
    }

    // Ngày khởi hành: 10 tuần tới (tour 2N1Đ cách 2 tuần)
    const dates = weeklyDates(departures.weekday, departures.weeks, departures.stepWeeks ?? 1);
    for (const departureDate of dates) {
      await prisma.tourDeparture.upsert({
        where: { tourId_departureDate: { tourId: tour.id, departureDate } },
        update: {
          capacityTotal: departures.capacity,
          status: "open",
        },
        create: {
          tourId: tour.id,
          departureDate,
          returnDate: new Date(departureDate.getTime() + (t.durationDays - 1) * 86400000),
          capacityTotal: departures.capacity,
          seatsTaken: 0, // site mới, chưa có khách thật — không seed số chỗ ảo
          holidaySurcharge: 0,
          meetingPoint: "Trung tâm TP.HCM (Quận 1)",
          status: "open",
        },
      });
    }

    // Gắn điểm đến & món ăn theo lịch trình
    const camauDestinationSlugs = CAMAU_DESTINATIONS.map((d) => d.slug);
    const destSlugs = {
      "XMSN-4N3D": camauDestinationSlugs,
      "XMSN-3N2D": camauDestinationSlugs,
      "XMSN-2N1D": camauDestinationSlugs,
    }[t.code];

    const destinations = await prisma.destination.findMany({
      where: { slug: { in: destSlugs } },
      select: { id: true, slug: true },
    });
    await prisma.tourDestination.deleteMany({ where: { tourId: tour.id } });
    await prisma.tourDestination.createMany({
      data: destSlugs
        .map((slug) => destinations.find((d) => d.slug === slug))
        .filter(Boolean)
        .map((d, index) => ({ tourId: tour.id, destinationId: d.id, sortOrder: index })),
    });

    const camauCuisineSlugs = CAMAU_CUISINES.map((c) => c.slug);
    const cuisineSlugs = {
      "XMSN-4N3D": camauCuisineSlugs,
      "XMSN-3N2D": camauCuisineSlugs,
      "XMSN-2N1D": camauCuisineSlugs,
    }[t.code];

    const cuisines = await prisma.cuisine.findMany({
      where: { slug: { in: cuisineSlugs } },
      select: { id: true },
    });
    await prisma.tourCuisine.deleteMany({ where: { tourId: tour.id } });
    await prisma.tourCuisine.createMany({
      data: cuisines.map((c) => ({ tourId: tour.id, cuisineId: c.id })),
    });

    console.log(
      `  ✓ ${t.code} — ${dates.length} ngày khởi hành (từ ${dates[0].toISOString().slice(0, 10)})`,
    );
  }
}

async function seedPosts() {
  for (const p of POSTS) {
    await prisma.post.upsert({
      where: { slug: p.slug },
      update: { ...p, status: "published" },
      create: { ...p, status: "published" },
    });
  }
}

async function seedFaqs() {
  await prisma.faq.deleteMany();
  await prisma.faq.createMany({ data: FAQS });
}

async function seedMedia() {
  await prisma.media.deleteMany();
  await prisma.media.createMany({ data: MEDIA });
}

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL ?? "admin@xuoiemiensongnuoc.vn";
  const password = process.env.ADMIN_PASSWORD ?? "Xmsn@2026";

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`  ✓ admin ${email} đã tồn tại — giữ nguyên mật khẩu`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.create({
    data: { email, passwordHash, name: "Quản trị viên", role: "owner" },
  });

  console.log(`  ✓ tạo admin ${email} (mật khẩu: ${password})`);
}

async function main() {
  // Chặn seed nhầm vào production: seed sẽ ghi đè nội dung tour/blog/FAQ.
  if (process.env.NODE_ENV === "production" && process.env.SEED_ALLOW_PROD !== "1") {
    console.error(
      "✗ Từ chối seed khi NODE_ENV=production.\n" +
        "  Nếu thực sự muốn seed production, chạy: SEED_ALLOW_PROD=1 node prisma/seed.mjs",
    );
    process.exit(1);
  }

  console.log("→ Seed dữ liệu Xuôi Miền Sông Nước...");
  await seedSettings();
  console.log("  ✓ settings");
  await seedDestinations();
  console.log(`  ✓ ${DESTINATIONS.length} điểm đến`);
  await seedJourneyLegs();
  console.log(`  ✓ ${JOURNEY_LEGS.length} chặng hành trình`);
  await seedCuisines();
  console.log(`  ✓ ${CUISINES.length} món ăn`);
  await seedTours();
  console.log(`  ✓ ${TOURS.length} tour`);
  await seedPosts();
  console.log(`  ✓ ${POSTS.length} bài viết`);
  await seedFaqs();
  console.log(`  ✓ ${FAQS.length} FAQ`);
  await seedMedia();
  console.log(`  ✓ ${MEDIA.length} ảnh thư viện`);
  await seedAdmin();

  const counts = {
    tours: await prisma.tour.count(),
    departures: await prisma.tourDeparture.count(),
    destinations: await prisma.destination.count(),
    cuisines: await prisma.cuisine.count(),
    posts: await prisma.post.count(),
    faqs: await prisma.faq.count(),
    media: await prisma.media.count(),
  };
  console.log("\n✓ Hoàn tất:", counts);
}

main()
  .catch((error) => {
    console.error("✗ Seed thất bại:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
