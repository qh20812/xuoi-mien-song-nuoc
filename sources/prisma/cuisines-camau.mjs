/**
 * Bộ món ăn Cà Mau dùng chung cho seed dev/test và seed production.
 *
 * Mọi món chỉ gắn với Cà Mau; không liệt kê tỉnh/thành khác trong
 * `province` hoặc `whereToEat`.
 */

export const CAMAU_CUISINES = [
  {
    slug: "calocnuong",
    name: "Cá lóc nướng",
    description:
      "Cá lóc nướng trui là món ăn dân dã gắn liền với hành trình khẩn hoang của người dân vùng đất U Minh Hạ, Cà Mau. Cá phải là cá lóc đồng tự nhiên chắc thịt, không cần đánh vảy hay cạo nhớt, chỉ rửa sạch rồi xiên dọc bằng que tre tươi, cắm xuống đất và phủ rơm khô đốt lửa cho đến khi lớp vảy bên ngoài cháy xém đen. Khi cạo bỏ lớp vảy cháy, phần thịt cá bên trong lộ ra trắng phau, nóng hổi, giữ trọn độ ẩm và vị ngọt tự nhiên quyện cùng mùi khói rơm thơm lừng đặc trưng. Món ăn được rưới thêm mỡ hành xanh mướt, đậu phộng rang giã dập, cuốn cùng bánh tráng, bún tươi và các loại rau rừng miệt vườn như đọt choại, lá cách, diếp cá, chấm ngập trong chén mắm nêm hoặc muối ớt chanh cay nồng.",
    whereToEat: "Vườn quốc gia U Minh Hạ, Cà Mau",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/ca-loc-nuong.webp",
    sortOrder: 1,
  },
  {
    slug: "cuacamau",
    name: "Cua Cà Mau",
    description:
      "Nhắc đến đặc sản xứ Mũi không thể bỏ qua cua biển Cà Mau – loại cua được đánh giá ngon bậc nhất cả nước nhờ sinh trưởng tự nhiên trong hệ sinh thái rừng ngập mặn giao thoa giữa hai dòng hải lưu biển Đông và vịnh Thái Lan. Nguồn thức ăn dồi dào giúp cua có phần thịt săn chắc, ngọt đậm và thớ thịt dai chứ không bở. Đặc biệt nhất là cua gạch son với phần gạch đỏ au, béo ngậy và thơm lừng phủ đầy mai. Dù chỉ cần chế biến đơn giản như hấp bia, luộc sả hay cầu kỳ hơn với rang me, rang muối, cua Cà Mau vẫn giữ trọn vẹn hương vị tinh túy của vùng biển cực Nam.",
    whereToEat: "Năm Căn, Đất Mũi, chợ cua Cà Mau",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/cua-ca-mau.webp",
    sortOrder: 2,
  },
  {
    slug: "hau-nuong-mo-hanh",
    name: "Hàu nướng mỡ hành",
    description:
      "Hàu sữa Cà Mau sống bám trên rễ đước, thân mắm dọc các cửa sông Năm Căn, Ngọc Hiển, hút phù sa nên thịt hàu mập, mọng nước, vị ngọt đậm và béo. Hàu tươi được rửa sạch, tách bớt một bên vỏ rồi xếp lên bếp than hồng nướng đến khi thịt hàu vừa săn lại; người bán nhanh tay rưới lên lớp mỡ hành xanh mướt, rắc đậu phộng rang giã dập và vài lát ớt. Ăn nóng cùng muối tiêu chanh, vị ngọt của biển quyện với cái béo ngậy của mỡ hành tạo nên món ăn chơi dân dã rất khó dừng đũa.",
    whereToEat: "Năm Căn, Ngọc Hiển, Đất Mũi",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/hau-nuong-mo-hanh.webp",
    sortOrder: 3,
  },
  {
    slug: "laumamuminh",
    name: "Lẩu mắm U Minh",
    description:
      "Được xem là \"linh hồn\" của ẩm thực vùng rừng tràm U Minh Hạ, lẩu mắm chinh phục thực khách ngay từ mùi hương nồng nàn đặc trưng của mắm cá sặc bướm hoặc mắm cá linh được nấu nhừ và lọc lấy nước cốt trong vắt. Nồi nước dùng mang vị mặn mà, ngọt thanh tự nhiên từ nước dừa tươi và sả băm phi thơm. Điểm làm nên sức hấp dẫn khó cưỡng của lẩu mắm Cà Mau chính là rổ rau đồng phong phú với hơn 20 loại hái trực tiếp từ rừng và ven sông như bông súng, đọt choại, rau dừa, cù nèo, bông điên điển... Khi ăn, thực khách nhúng kèm cá lóc đồng, lươn, tôm sú, ba rọi và cà tím, tạo nên bản giao hưởng hương vị dân dã nhưng cực kỳ đậm đà.",
    whereToEat: "Vườn quốc gia U Minh Hạ, TP Cà Mau",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/lau-mam.webp",
    sortOrder: 4,
  },
  {
    slug: "cathoiloinuong",
    name: "Cá thòi lòi nướng",
    description:
      "Cá thòi lòi là loài cá lưỡng cư kỳ lạ bậc nhất vùng bãi bồi ven biển Cà Mau, có thể vừa bơi lội dưới nước vừa chạy nhảy trên bùn lầy và leo trèo thoăn thoắt trên rễ đước, rễ mắm. Nhờ vận động liên tục trong môi trường tự nhiên nên thịt cá thòi lòi vô cùng săn chắc, thớ thịt trắng ngần, ngọt thanh và đặc biệt không hề có mùi tanh. Cách chế biến làm dậy lên trọn vẹn hương vị nhất chính là nướng muối ớt. Cá tươi sau khi làm sạch nhớt được ướp kỹ với muối hạt, ớt hiểm giã nhuyễn, chút tỏi và sả băm cho thấm vị rồi kẹp vào thanh tre hoặc xiên que nướng trực tiếp trên bếp than hồng. Khi lớp da bên ngoài vừa chuyển sang màu vàng ruộm, cháy xém và tỏa hương thơm nức mũi cũng là lúc thịt cá bên trong chín tới, giữ nguyên độ ẩm ngọt. Món này ngon nhất khi ăn nóng, cuốn cùng bánh tráng, bún tươi và các loại rau rừng Đất Mũi như lá cách, đọt choại, diếp cá, chấm ngập trong chén muối ớt chanh cay nồng.",
    whereToEat: "Bãi bồi Đất Mũi, Năm Căn",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/ca-thoi-loi-nuong.webp",
    sortOrder: 5,
  },
  {
    slug: "oc-len-xao-dua",
    name: "Ốc len xào dừa",
    description:
      "Ốc len là loài ốc nhỏ sống bám trên rễ và thân cây đước trong rừng ngập mặn Cà Mau. Ốc được xào cùng nước cốt dừa, sả, tỏi và ớt, tạo nên vị béo ngậy, thơm dừa hòa cùng vị ngọt, dai giòn của thịt ốc. Món thường được dùng nóng như một món ăn chơi dân dã ở Cà Mau, nhất là vào những buổi chiều bên bến sông.",
    whereToEat: "TP Cà Mau, Năm Căn, Ngọc Hiển",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/oc-len-xao-dua.webp",
    sortOrder: 6,
  },
  {
    slug: "cum-num",
    name: "Cúm núm",
    description:
      "Cúm núm là loài cua nhỏ sống ở bãi bồi, rừng ngập mặn ven biển Cà Mau. Thịt cúm chắc, ngọt và có gạch béo; ngon nhất là hấp sả, rang muối ớt hoặc rang me. Món thường xuất hiện trong bữa nhậu dân dã ở Năm Căn, Ngọc Hiển và vùng Đất Mũi.",
    whereToEat: "Năm Căn, Ngọc Hiển, Đất Mũi",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/cum-num.webp",
    sortOrder: 7,
  },
  {
    slug: "ga-ham-xa",
    name: "Gà hầm xả",
    description:
      "Gà ta làm sạch, ướp sả băm, gừng, nghệ và gia vị rồi hầm mềm với nước dừa tươi. Nước hầm thơm mùi sả, vị ngọt đậm của gà và dừa, thịt gà mềm nhưng vẫn dai chắc. Đây là món ấm bụng, thường được dùng trong bữa cơm gia đình hoặc sau những chuyến đi dài ở Cà Mau.",
    whereToEat: "TP Cà Mau, U Minh",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/ga-ham-xa.webp",
    sortOrder: 8,
  },
  {
    slug: "lau-ca-duoi",
    name: "Lẩu cá đuối",
    description:
      "Cá đuối tươi được làm sạch, cắt miếng rồi nấu lẩu với nước dừa, sả, ớt và mắm cá. Nồi lẩu có vị ngọt đậm, thơm mùi sả và cay nhẹ, ăn kèm bún, rau đồng và các loại nấm. Món phù hợp cho những buổi tối se lạnh hoặc bữa sum họp ở Cà Mau.",
    whereToEat: "Năm Căn, Đất Mũi, TP Cà Mau",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/lau-ca-duoi.webp",
    sortOrder: 9,
  },
  {
    slug: "ca-ro-kho-to",
    name: "Cá rô kho tộ",
    description:
      "Cá rô đồng làm sạch, ướp nước mắm, đường, tiêu và ớt rồi kho liu riu trong tộ đất. Nước kho sánh lại, màu cánh gián, thấm vào từng thớ thịt cá; ăn cùng cơm trắng và rau luộc là đủ vị. Đây là món cơm nhà quen thuộc của người dân Cà Mau.",
    whereToEat: "TP Cà Mau, U Minh, Thới Bình",
    province: "Cà Mau",
    imageUrl: "/images/am-thuc/ca-ro-kho-to.webp",
    sortOrder: 10,
  },
];

/** Các slug cũ từng nằm trong seed dev/test, nay bỏ để chỉ còn món Cà Mau. */
export const LEGACY_CUISINE_SLUGS = [
  "lau-mam-u-minh",
  "cua-ca-mau",
  "ba-khia-muoi",
  "vop-nuong",
  "vopnuongmohanh",
  "banh-xeo-mien-tay",
  "bun-nuoc-leo-soc-trang",
  "banh-pia-soc-trang",
  "duong-cha-la",
];
