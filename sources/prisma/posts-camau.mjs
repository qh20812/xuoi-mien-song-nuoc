/**
 * Bộ bài viết "Kinh nghiệm" dùng chung cho seed dev/test và seed production.
 *
 * Mọi bài chỉ gắn với tour đang publish `XMSN-3N2D`; không tham chiếu tour
 * draft hoặc mã tour không tồn tại.
 */

export const CAMAU_POSTS = [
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
    relatedTourCodes: ["XMSN-3N2D"],
    isFeatured: false,
    coverImageUrl: "/images/63-mui-ghe-dtc-kenh-beo.webp",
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
    relatedTourCodes: ["XMSN-3N2D"],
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
    coverImageUrl: "/images/36-nguoi-dan-luoi-trong-rung-tram.webp",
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
    relatedTourCodes: ["XMSN-3N2D"],
    isFeatured: false,
    coverImageUrl: "/images/51-tuong-dai-me-mui-ca-mau.webp",
    publishedAt: new Date("2026-10-10T08:00:00Z"),
  },
  {
    slug: "mot-ngay-xuong-xuyen-rung-tram-u-minh-ha",
    title: "Một ngày trên xuồng xuyên rừng tràm U Minh Hạ",
    excerpt:
      "Xuồng là cách để vào sâu rừng tràm U Minh Hạ. Kinh nghiệm thực tế về áo phao, túi chống nước, giờ đẹp và những đoạn kênh cần chú ý.",
    content: `U Minh Hạ không có đường lớn xuyên rừng. Muốn vào sâu, bạn phải đi xuồng hoặc vỏ lãi theo những con kênh hẹp, hai bên là tràm và nước đen.

**Chuẩn bị trước khi lên xuồng.** Áo phao là bắt buộc. Mặc áo phao vừa người, kiểm tra khóa trước khi xuồng rời bến. Mang mũ rộng vành, kem chống nắng và thuốc chống muỗi; rừng tràm ẩm và muỗi hoạt động mạnh vào sáng sớm, chiều tối.

**Túi chống nước và quần áo khô.** Xuồng nhỏ có thể té nước khi qua kênh hẹp. Điện thoại, máy ảnh nên để trong túi chống nước; mang theo một bộ quần áo khô để thay sau chuyến.

**Ngồi xuồng sao cho an toàn.** Ngồi cân hai bên, không đứng lên khi xuồng đang chạy, không thò tay quá xa khỏi mạn. Khi chụp ảnh, bám vào thành xuồng hoặc nhờ người lái dừng lại ở đoạn kênh đẹp.

**Trên kênh tràm.** Buổi sáng ánh sáng xiên qua tán tràm, mặt nước phản chiếu rất đẹp. Đoạn kênh rộng có thể thấy chim, cá lóc nổi lên kiếm ăn. Đoạn hẹp cây nghiêng ra mặt nước, cần cúi thấp đầu.

**Kết hợp đặt lọp, bắt cá.** Nhiều tuyến cho khách dừng ở một đoạn kênh để cùng người dân đặt lọp. Bạn sẽ lội bùn, kéo lọp và gỡ cá. Cá nhỏ nên thả lại; cá lớn có thể chế biến ngay tại chòi.

**Kết thúc chuyến.** Thay quần áo khô, rửa tay chân bằng nước sạch và ăn một bữa cá đồng. Nếu đi mùa mưa, kiểm tra lịch xuồng trước vì một số tuyến có thể đổi giờ theo con nước.`,
    category: "kinh-nghiem",
    tags: ["u-minh-ha", "xuong", "an-toan"],
    topic: "hanh-ly",
    relatedTourCodes: ["XMSN-3N2D"],
    isFeatured: false,
    coverImageUrl: "/images/kinh-nghiem/u-minh-ha-xuong-rung-tram.webp",
    publishedAt: new Date("2026-11-18T08:00:00Z"),
  },
  {
    slug: "dat-lop-bat-ca-u-minh-ha",
    title: "Đặt lọp bắt cá cùng người dân U Minh Hạ",
    excerpt:
      "Một buổi lội bùn, đặt lọp và kéo cá cùng người dân rừng tràm — trải nghiệm dân dã nhưng cần chuẩn bị đúng.",
    content: `Lọp là một loại bẫy cá truyền thống của người dân vùng nước. Ở U Minh Hạ, người dân dùng lọp đặt dọc kênh, chờ cá, tôm, cua chui vào rồi kéo lên.

**Một buổi đặt lọp diễn ra thế nào.** Bạn theo người dân xuống xuồng, dừng ở đoạn kênh có nhiều cây thủy sinh. Người dân giải thích cách chọn chỗ, hướng đặt lọp và buộc dây. Sau đó, cả nhóm cùng kéo lọp lên, gỡ cá và phân loại.

**Trang phục.** Quần áo cũ, dễ giặt; giày bám tốt hoặc dép quai hậu; găng tay mỏng nếu ngại bùn. Không mặc đồ quá đẹp vì bùn và nước đen có thể bám lâu.

**An toàn.** Đi theo hướng dẫn của người địa phương, không tự ý xuống chỗ nước sâu. Luôn mặc áo phao khi ở trên xuồng. Cẩn thận khi gỡ cá có gai hoặc cua còn sống.

**Cá nhỏ thả lại.** Đây là cách giữ nguồn lợi cho mùa sau. Người dân thường giữ cá lớn, thả cá nhỏ; bạn nên làm theo.

**Bữa ăn sau trải nghiệm.** Cá lóc, cá rô vừa bắt có thể làm sạch và nướng trui hoặc kho tộ ngay tại chòi. Mùi khói rơm và vị cá đồng là phần thưởng sau buổi lội bùn.`,
    category: "kinh-nghiem",
    tags: ["u-minh-ha", "dat-lop", "trai-nghiem"],
    topic: "hanh-ly",
    relatedTourCodes: ["XMSN-3N2D"],
    isFeatured: false,
    coverImageUrl: "/images/kinh-nghiem/u-minh-ha-dat-lop.webp",
    publishedAt: new Date("2026-11-25T08:00:00Z"),
  },
  {
    slug: "di-ghe-ra-dat-mui-chuan-bi-gi",
    title: "Đi ghe ra Đất Mũi: chuẩn bị gì cho chuyến đi đông người",
    excerpt:
      "Từ bến Năm Căn ra Đất Mũi, ghe nhỏ và nắng gió là hai thứ cần tính trước. Kinh nghiệm chia nhóm, giữ hành lý và an toàn.",
    content: `Đất Mũi cách TP Cà Mau hơn 100 km. Một chặng phổ biến là đi ô tô đến Năm Căn rồi chuyển sang ghe, vỏ lãi hoặc cano ra Đất Mũi.

**Chọn ghe phù hợp.** Ghe nhỏ đi chậm, thoáng và dễ dừng chụp ảnh; cano nhanh hơn nhưng ồn và ít che chắn. Nếu đi đoàn đông, nên chia thành nhiều ghe nhỏ thay vì dồn hết lên một ghe.

**Hành lý gọn.** Mỗi người một balo nhỏ hoặc túi chống nước; hành lý lớn để lại xe hoặc khách sạn. Đừng mang vali cứng lên ghe vì khó xếp và dễ ướt.

**Áo phao và vị trí ngồi.** Mặc áo phao trước khi ghe rời bến. Ngồi cân hai bên, không đứng lên khi ghe đang chạy. Trẻ em ngồi giữa, người lớn kèm hai bên.

**Nắng, gió và say sóng.** Đất Mũi gần biển, nắng và gió mạnh hơn trong đất liền. Mang mũ, kính râm, áo chống nắng, nước uống. Người dễ say sóng nên uống thuốc trước khi lên ghe.

**Thời điểm đi.** Buổi sáng thường êm và ít nắng gắt; chiều có thể gió mạnh hơn. Nếu muốn ngắm hoàng hôn, hãy tính thời gian về lại bờ trước khi trời tối.

**Kết hợp tham quan.** Từ bến Đất Mũi, bạn có thể đi xe điện hoặc đi bộ đến Mốc GPS 0001, Cột cờ Hà Nội và biểu tượng con tàu. Giữ một khoảng thời gian dự phòng cho việc chờ ghe và di chuyển.`,
    category: "kinh-nghiem",
    tags: ["dat-mui", "ghe", "an-toan"],
    topic: "hanh-ly",
    relatedTourCodes: ["XMSN-3N2D"],
    isFeatured: false,
    coverImageUrl: "/images/kinh-nghiem/dat-mui-ghe-ra-dat-mui.webp",
    publishedAt: new Date("2026-12-02T08:00:00Z"),
  },
  {
    slug: "bo-ba-check-in-dat-mui",
    title:
      "Bộ ba check-in Đất Mũi: Mốc GPS 0001, Cột cờ Hà Nội và biểu tượng con tàu",
    excerpt:
      "Ba điểm chụp ảnh không thể bỏ lỡ ở Đất Mũi và cách sắp lịch trong một buổi sáng.",
    content: `Khu du lịch Đất Mũi có ba điểm check-in nằm gần nhau: Mốc tọa độ Quốc gia GPS 0001, Cột cờ Hà Nội và biểu tượng con tàu hướng ra biển.

**Mốc tọa độ Quốc gia GPS 0001.** Đây là điểm đánh dấu cực Nam trên đất liền Việt Nam. Mốc nằm trong khuôn viên khu du lịch, có bậc thềm để đoàn chụp ảnh. Nên chụp từ phía trước, giữ chữ “ĐẤT MŨI CÀ MAU” và “GPS 0001” trong khung.

**Cột cờ Hà Nội.** Cột cờ cao, màu đỏ, là bản mô phỏng cột cờ Hà Nội tại Đất Mũi. Để chụp đủ cột cờ và đoàn, nên đứng lùi về phía quảng trường; buổi sáng nắng xiên đẹp hơn giữa trưa.

**Biểu tượng con tàu.** Con tàu hướng ra biển Đông là biểu tượng quen thuộc của Đất Mũi. Góc chụp đẹp nhất là từ phía trước mũi tàu, lấy thêm hàng cây và bầu trời. Nếu muốn chụp cả đoàn, chia thành hai hàng để không che nhau.

**Thứ tự tham quan.** Đi Mốc GPS 0001 trước, sau đó ra Cột cờ Hà Nội và kết thúc ở biểu tượng con tàu. Khoảng cách giữa các điểm không xa, nhưng nắng và gió có thể làm chuyến đi mệt hơn dự kiến.

**Giờ đẹp và trang phục.** Buổi sáng từ 7–9 giờ ánh sáng mềm, ít người. Mặc quần áo sáng màu, mang mũ và kính râm; giày bám tốt để đi trên bãi bồi hoặc nền đá.

**Lưu ý.** Cuối tuần và dịp lễ thường đông, nên đi sớm để tránh xếp hàng. Không trèo lên các khu vực cấm; giữ khoảng cách với người khác khi chụp ảnh.`,
    category: "kinh-nghiem",
    tags: ["dat-mui", "check-in", "chup-anh"],
    topic: "dat-mui",
    relatedTourCodes: ["XMSN-3N2D"],
    isFeatured: true,
    coverImageUrl: "/images/kinh-nghiem/dat-mui-check-in.webp",
    publishedAt: new Date("2026-12-08T08:00:00Z"),
  },
];

/** Ảnh chuyến đi dùng cho thư viện media và ảnh bìa bài viết. */
export const CAMAU_POST_MEDIA = [
  {
    url: "/images/kinh-nghiem/u-minh-ha-doan-tai-ben.webp",
    title: "Đoàn khách tại bến rừng tràm U Minh Hạ",
    alt: "Đoàn khách trên ghe gỗ tại bến rừng tràm U Minh Hạ",
  },
  {
    url: "/images/kinh-nghiem/u-minh-ha-xuong-rung-tram.webp",
    title: "Xuồng nhỏ trên kênh rừng tràm U Minh Hạ",
    alt: "Xuồng nhỏ chở khách len qua kênh rừng tràm U Minh Hạ",
  },
  {
    url: "/images/kinh-nghiem/u-minh-ha-dat-lop.webp",
    title: "Đặt lọp bắt cá ở U Minh Hạ",
    alt: "Người dân và du khách đặt lọp bắt cá trên ghe ở U Minh Hạ",
  },
  {
    url: "/images/kinh-nghiem/dat-mui-ghe-tai-ben.webp",
    title: "Ghe tại bến rừng đước Đất Mũi",
    alt: "Hai ghe chở khách và hành lý tại bến rừng đước Đất Mũi",
  },
  {
    url: "/images/kinh-nghiem/dat-mui-ghe-ra-dat-mui.webp",
    title: "Trên ghe ra Đất Mũi",
    alt: "Đoàn khách trên ghe giữa sông, hai bên là rễ đước",
  },
  {
    url: "/images/kinh-nghiem/dat-mui-cot-co-ha-noi.webp",
    title: "Cột cờ Hà Nội tại Mũi Cà Mau",
    alt: "Đoàn khách chụp ảnh trước Cột cờ Hà Nội tại Mũi Cà Mau",
  },
  {
    url: "/images/kinh-nghiem/u-minh-ha-doan-rung-tram.webp",
    title: "Đoàn khách trước rừng tràm U Minh Hạ",
    alt: "Đoàn khách với banner trước rừng tràm U Minh Hạ",
  },
  {
    url: "/images/kinh-nghiem/dat-mui-moc-gps-0001.webp",
    title: "Mốc tọa độ Quốc gia GPS 0001",
    alt: "Đoàn khách tại Mốc tọa độ Quốc gia GPS 0001, Đất Mũi Cà Mau",
  },
  {
    url: "/images/kinh-nghiem/dat-mui-bieu-tuong-tau.webp",
    title: "Biểu tượng con tàu Mũi Cà Mau",
    alt: "Đoàn khách với banner trước biểu tượng con tàu Mũi Cà Mau",
  },
  {
    url: "/images/kinh-nghiem/dat-mui-check-in.webp",
    title: "Check-in biểu tượng con tàu Đất Mũi",
    alt: "Đoàn khách trên biểu tượng con tàu tại Đất Mũi Cà Mau",
  },
];

