/**
 * Bộ điểm đến Cà Mau dùng chung cho seed dev/test và seed production.
 *
 * Mọi điểm đến chỉ thuộc Cà Mau; toạ độ lấy từ OpenStreetMap (Nominatim),
 * ảnh bìa dùng ảnh thật của dự án hoặc ảnh Wikimedia Commons có giấy phép tự do
 * (xem public/images/CREDITS.md).
 */

export const CAMAU_DESTINATIONS = [
  {
    slug: "uminhha",
    name: "U Minh Hạ",
    province: "Cà Mau",
    category: "rung",
    shortDesc:
      "Rừng tràm nguyên sinh bạt ngàn trên nền đất than bùn độc đáo, nơi lưu giữ hệ sinh thái ngập nước đặc trưng và nét văn hóa phóng khoáng của vùng đất cực Nam Tổ quốc.",
    description:
      "Vườn quốc gia U Minh Hạ là một trong những vùng sinh thái ngập nước tiêu biểu và độc đáo bậc nhất của vùng Đồng bằng sông Cửu Long. Nơi đây nổi bật với hệ thực vật rừng tràm phát triển trên lớp đất than bùn giàu dinh dưỡng, tạo nên thảm xanh ngút ngàn cùng bầu không khí trong lành, tĩnh lặng. Đến với U Minh Hạ, du khách có thể ngồi xuồng ba lá len lỏi qua những con rạch nhỏ rợp bóng tràm, chinh phục đài quan sát để thu trọn vào tầm mắt bức tranh thiên nhiên hoang sơ, hay trải nghiệm văn hóa bản địa đặc sắc như theo chân thợ rừng đi gác kèo ong lấy mật, đặt lờ, câu cá đồng. Đây cũng là điểm dừng chân lý tưởng để thưởng thức ẩm thực dân dã trứ danh đất Mũi như lẩu mắm, cá lóc nướng trui và mật ong rừng nguyên chất.",
    bestSeason:
      "Mùa khô (tháng 12 – tháng 4 năm sau) thuận tiện di chuyển và lấy mật ong; mùa nước nổi (tháng 8 – tháng 11) hệ sinh thái trù phú, nhiều sản vật.",
    lat: 9.245298,
    lng: 104.947223,
    travelNote:
      "Tuyến đường nhựa bằng phẳng dễ đi nhưng có nhiều đoạn qua cầu nhỏ, nên chạy tốc độ vừa phải và mang theo thuốc xịt chống côn trùng khi vào rừng.",
    coverImageUrl: "/images/65-mui-ghe-dtc-kenh-rung-tram.webp",
    sortOrder: 0,
  },
  {
    slug: "datmuicamau",
    name: "Đất Mũi Cà Mau",
    province: "Cà Mau",
    category: "bien",
    shortDesc:
      "Điểm cực Nam thiêng liêng của Tổ quốc, nơi duy nhất trên đất liền Việt Nam có thể ngắm mặt trời mọc ở biển Đông và lặn ở biển Tây cùng hệ sinh thái rừng ngập mặn trù phú.",
    description:
      "Khu du lịch Quốc gia Mũi Cà Mau nằm tại xã Đất Mũi, huyện Ngọc Hiển, là vùng đất tận cùng phía Nam của Tổ quốc với hệ sinh thái rừng ngập mặn đặc trưng thuộc Khu dự trữ sinh quyển thế giới. Nơi đây mang vẻ đẹp hoang sơ, kỳ vĩ của vùng bãi bồi lấn biển không ngừng vươn ra khơi xa. Đặt chân đến Đất Mũi, du khách không thể bỏ qua trải nghiệm check-in tại Cột mốc tọa độ Quốc gia GPS 0001, biểu tượng con tàu hướng ra biển lớn, Đền thờ Lạc Long Quân và Cột cờ Hà Nội tại Mũi Cà Mau. Ngoài ra, bạn còn được ngồi vỏ lãi xuyên rừng đước, trải nghiệm bắt ba khía, câu cua biển và thưởng thức hải sản tươi sống ngay tại các nhà hàng nổi ven biển.",
    bestSeason:
      "Mùa khô (tháng 12 – tháng 4 năm sau) trời nắng ráo, biển êm, đường đi thuận lợi; tháng 7 – tháng 8 âm lịch là mùa ba khía hội sôi động.",
    lat: 8.605845,
    lng: 104.722759,
    travelNote:
      "Nên khởi hành từ sáng sớm để kịp tham quan trong ngày và mang theo nón, kem chống nắng, thuốc xịt côn trùng.",
    coverImageUrl: "/images/diem-den/dat-mui.webp",
    sortOrder: 1,
  },
  {
    slug: "vuonquocgia",
    name: "Vườn quốc gia Mũi Cà Mau",
    province: "Cà Mau",
    category: "rung",
    shortDesc:
      "Vùng lõi Khu dự trữ sinh quyển Mũi Cà Mau: rừng ngập mặn, bãi bồi lấn biển và hệ động vật nước lợ đặc trưng của huyện Ngọc Hiển.",
    description:
      "Vườn quốc gia Mũi Cà Mau thuộc huyện Ngọc Hiển, tỉnh Cà Mau, là vùng lõi của Khu dự trữ sinh quyển thế giới Mũi Cà Mau. Vườn bảo vệ hệ sinh thái rừng ngập mặn ven biển với quần thể đước, mắm, vẹt, dừa nước cùng vùng bãi bồi lấn biển không ngừng vươn ra khơi. Đây là nơi sinh sống của nhiều loài cá, tôm, cua, ba khía và là điểm dừng của chim di cư theo mùa. Du khách tham quan bằng vỏ lãi hoặc ca nô men theo các con kênh rợp bóng đước, dừng ở chòi quan sát, cầu gỗ xuyên rừng và bãi bồi để ngắm bình minh, hoàng hôn; khu vực gần Đất Mũi có mốc toạ độ quốc gia và cột cờ Hà Nội.",
    bestSeason:
      "Mùa khô (tháng 12 – tháng 4 năm sau) thuận tiện đi xuồng và quan sát chim; mùa mưa bãi bồi xanh hơn nhưng đường vào có thể trơn.",
    lat: 8.697734,
    lng: 104.834501,
    travelNote:
      "Cách TP Cà Mau khoảng 100 km; từ khu du lịch Đất Mũi đi vỏ lãi hoặc ca nô vào vùng lõi rừng, nên đặt trước với ban quản lý vườn hoặc đơn vị lữ hành.",
    coverImageUrl: "/images/diem-den/vqg-mui-ca-mau.webp",
    sortOrder: 2,
  },
  {
    slug: "rungkinhte",
    name: "Rừng kinh tế",
    province: "Cà Mau",
    category: "rung",
    shortDesc:
      "Trải nghiệm nét đẹp lao động đặc trưng vùng đất mũi tại các khu rừng kinh tế Cà Mau – nơi người dân vừa canh tác, bảo vệ rừng tràm, rừng đước bền vững, vừa kết hợp nuôi trồng thủy sản và làm du lịch sinh thái cộng đồng miệt vườn.",
    description:
      "Bên cạnh các phân khu bảo tồn nghiêm ngặt, Cà Mau còn sở hữu diện tích lớn rừng kinh tế (rừng sản xuất) trải dài qua các huyện U Minh, Trần Văn Thời, Năm Căn và Ngọc Hiển. Đây là mô hình sinh kế độc đáo \"dưới tán rừng\" của người dân địa phương: trồng rừng tràm lấy gỗ, giữ đất kết hợp với nuôi cá đồng tự nhiên, gác kèo ong; hoặc giữ rừng đước gắn liền với mô hình tôm – rừng sinh thái đạt chuẩn quốc tế. Ghé thăm các tuyến điểm rừng kinh tế làm du lịch cộng đồng, du khách sẽ được hóa thân thành những người nông dân miền Tây thực thụ. Bạn có thể tự tay giăng lưới, đặt lợp bắt cá lóc đồng, xổ vuông bắt tôm sú, cua biển, sau đó cùng gia chủ chế biến bữa cơm dân dã ngay tại chòi lá giữa rừng. Hành trình không chỉ mang lại cảm giác thư thái, gần gũi thiên nhiên mà còn giúp bạn hiểu thêm về sự gắn bó mật thiết giữa con người và rừng xanh nơi cực Nam Tổ quốc.",
    bestSeason:
      "Quanh năm, đặc biệt lý tưởng từ tháng 12 đến tháng 4 năm sau (mùa khô, thuận tiện đi lại trong rừng, vào mùa thu hoạch mật ong rừng tràm và thu hoạch rộ các vuông tôm, đìa cá).",
    lat: null,
    lng: null,
    travelNote:
      "Các hộ dân và điểm du lịch sinh thái rừng kinh tế phân bố rải rác dọc theo các tuyến huyện lộ thuộc U Minh, Trần Văn Thời (vùng rừng tràm) hoặc Năm Căn, Ngọc Hiển (vùng rừng đước). Du khách có thể đi ô tô hoặc xe máy đến các bến đò địa phương, sau đó di chuyển bằng vỏ lãi hoặc xuồng ba lá vào tận các chòi sinh thái giữa rừng.",
    coverImageUrl: "/images/36-nguoi-dan-luoi-trong-rung-tram.webp",
    sortOrder: 3,
  },
  {
    slug: "rungnguyensinh",
    name: "Rừng nguyên sinh",
    province: "Cà Mau",
    category: "rung",
    shortDesc:
      "Bước vào thế giới hoang sơ kỳ vĩ của những cánh rừng nguyên sinh Cà Mau – nơi những rặng đước, mắm cổ thụ và thảm thực vật tràm bản địa vươn mình bám rễ, tạo nên lá chắn xanh vững chắc và ngôi nhà chung cho hệ động thực vật quý hiếm bậc nhất phương Nam.",
    description:
      "Rừng nguyên sinh tại Cà Mau mang vẻ đẹp nguyên bản hiếm có, hội tụ hai hệ sinh thái đặc thù là rừng ngập mặn nguyên sinh ven biển (khu vực Đất Mũi - Ngọc Hiển) và rừng tràm trên đất than bùn cổ (khu vực lõi U Minh Hạ). Trải qua hàng trăm năm kiến tạo của tự nhiên, nơi đây hình thành nên những quần thể cây đước, cây mắm, cây tràm cổ thụ với bộ rễ chằng chịt đan xen, giữ đất lấn biển và điều hòa khí hậu cho cả vùng cực Nam. Khám phá vùng lõi rừng nguyên sinh, du khách sẽ được đắm mình trong không gian tĩnh lặng, nghe tiếng chim gọi bầy vang vọng dưới tán lá rậm rạp. Đây là nơi cư trú của hàng trăm loài sinh vật bản địa và chim di cư quý hiếm như cò trắng, giang sen, điêng điểng, rái cá lông mũi, khỉ đuôi dài cùng vô số loài thủy sản sinh sôi dưới tầng rễ ngập nước. Hành trình đi xuồng ba lá hoặc đi bộ trên những cây cầu gỗ xuyên rừng sẽ mang lại trải nghiệm chạm tay vào thiên nhiên thuần khiết và cảm nhận rõ nét sức sống mãnh liệt của vùng đất mũi.",
    bestSeason:
      "Tháng 11 đến tháng 4 năm sau (mùa khô, nắng ráo, mực nước ổn định, thuận tiện đi xuồng xuyên lõi rừng và dễ dàng quan sát các loài chim thú hoang dã tìm về kiếm ăn).",
    lat: null,
    lng: null,
    travelNote:
      "Di chuyển đường bộ đến trạm kiểm lâm Đất Mũi hoặc U Minh Hạ, sau đó đi ca nô/vỏ lãi hoặc cầu gỗ xuyên rừng cùng hướng dẫn viên.",
    coverImageUrl: "/images/52-khach-tao-dang-cau-go-rung-ngap-man.webp",
    sortOrder: 4,
  },
];

/** Điểm đến của bộ dữ liệu cũ (11 tỉnh thành), xoá khi seed để chỉ còn Cà Mau. */
export const LEGACY_DESTINATION_SLUGS = [
  "chua-vinh-trang",
  "cu-lao-thoi-son",
  "cho-noi-cai-rang",
  "nha-co-binh-thuy",
  "chua-doi",
  "nha-cong-tu-bac-lieu",
  "canh-dong-dien-gio-bac-lieu",
  "vuon-quoc-gia-u-minh-ha",
  "mui-ca-mau",
  "cot-co-ha-noi-mui-ca-mau",
  "nha-tho-tac-say",
];
