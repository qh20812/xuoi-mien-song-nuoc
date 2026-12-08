import type { ImageAsset } from "@/lib/contracts/home";

export type ProgramStorySection = {
  eyebrow: string;
  title: string;
  image: ImageAsset;
  paragraphs: readonly string[];
  highlights: readonly string[];
};

export const seasonFiveStory = {
  eyebrow: "Chương trình Mùa 5",
  title: "Gửi thương nhớ từ miền sông nước",
  subtitle: "Về Cà Mau cùng “Xuôi Miền Sông Nước – Mùa 5” nghen!",
  durationLabel: "3 ngày 2 đêm",
  routeLabel: "Sài Gòn → U Minh Hạ → Đất Mũi Cà Mau",
  intro: [
    "Mấy bạn phương xa ơi, có bao giờ giữa những ngày phố thị ồn ào, khói bụi, bạn chợt thèm một làn gió sông mát rượi, thèm nghe tiếng mái chèo khua nước bên hàng dừa nghiêng bóng hông? Là đứa con lớn lên từ hạt phù sa ngọt lịm của miền Tây Nam Bộ, tui thương từng con rạch nhỏ, thương điệu hò mênh mang mỗi buổi chiều tà, và thương nhất là cái tình người chân chất, thiệt thà nơi quê mình. Bởi vậy, mỗi lần nhắc tới quê hương, lòng tui lại rộn ràng muốn rủ rê hết thảy mọi người về chơi một chuyến cho biết cái đẹp mộc mạc mà đậm đà của đất phương Nam.",
    "Tiếp nối hành trình khám phá miền Tây qua bao mùa thương nhớ, Xuôi Miền Sông Nước – Mùa 5 trở lại với chuyến đi 3 ngày 2 đêm xuôi về tận vùng đất cực Nam của Tổ quốc – Cà Mau. Kết nối hai miền cảnh sắc trứ danh là U Minh Hạ và Đất Mũi, chương trình mở ra một bức tranh quê hương vừa hoang sơ, trữ tình, lại vừa gần gũi như thể bạn đang trở về thăm nhà ngoại, nhà nội năm xưa.",
  ],
  uMinh: {
    eyebrow: "Miền xanh bình yên",
    title: "U Minh Hạ – len lỏi giữa rừng tràm",
    image: {
      src: "/images/65-mui-ghe-dtc-kenh-rung-tram.webp",
      alt: "Kênh rừng tràm nhìn từ mũi ghe",
    },
    paragraphs: [
      "Đặt chân tới U Minh Hạ, lòng người tự dưng nhẹ tênh giữa bạt ngàn sắc xanh của rừng tràm lộng gió. Hổng phải chỉ đứng từ xa ngó cho biết rồi chụp vài tấm hình mang về đâu nghen!",
      "Theo chân tụi tui, bạn sẽ được len lỏi xuyên rừng tràm, hít hà mùi lá tràm thoang thoảng quyện cùng hương đất ẩm nồng nàn. Rồi tới lúc xắn cao ống quần, lội xuống bùn tự tay tát đìa bắt cá mới thấy hết cái vui rặt miền Tây.",
      "Tiếng cười giòn tan vang cả góc đồng, mặt mũi lấm lem bùn đất mà ai nấy đều rạng rỡ khi bắt được con cá lóc đồng béo múp. Xong xuôi lại quây quần bên bếp lửa hồng, thưởng thức món quê dân dã thơm phức, thiệt tình hổng có sơn hào hải vị nào sánh bằng.",
    ],
    highlights: [
      "Len lỏi xuyên rừng tràm bằng xuồng",
      "Tự tay tát đìa bắt cá",
      "Quây quần bên bếp lửa với món quê",
    ],
  } satisfies ProgramStorySection,
  datMui: {
    eyebrow: "Miền mặn mòi nghĩa tình",
    title: "Đất Mũi Cà Mau – nơi đất biết nở, rừng biết đi",
    image: {
      src: "/images/50-cot-moc-mui-ca-mau-co-do.webp",
      alt: "Cột mốc Mũi Cà Mau với cờ đỏ sao vàng",
    },
    paragraphs: [
      "Rời miệt rừng tràm ngọt ngào, con nước lại đưa tụi mình về vùng Đất Mũi Cà Mau – nơi đất biết nở, rừng biết đi dưới những tán đước xanh mướt vươn mình ra biển lớn. Nhịp sống của bà con nơi đây bình dị và phóng khoáng lạ kỳ.",
      "Bạn sẽ được thử làm người dân Đất Mũi thứ thiệt qua những hoạt động dân dã đầy thú vị: lội bãi bồi mò vọp, bắt sò huyết, theo ghe ra sông giăng lưới, bẫy cua, rồi ghé qua khám phá vuông tôm rộng mênh mông của cô chú địa phương.",
      "Mỗi trải nghiệm tưởng chừng giản đơn ấy lại gói trọn sự cần cù, khéo léo và tình yêu sâu nặng mà người miền Tây gửi gắm vào mảnh đất cuối trời này. Chiều buông, ngồi nghe bà con kể chuyện mưu sinh bên ly trà nóng, nghe giọng nói ngọt lịm, tự nhiên thấy thương cái xứ sở này tới lạ.",
    ],
    highlights: [
      "Lội bãi bồi mò vọp, bắt sò huyết",
      "Theo ghe ra sông giăng lưới, bẫy cua",
      "Khám phá vuông tôm của cô chú địa phương",
    ],
  } satisfies ProgramStorySection,
  connection: {
    eyebrow: "Kết nối & trao truyền",
    title: "Một hành trình nhỏ – Cùng 2 miền ký ức to",
    paragraphs: [
      "Điều làm tui tâm đắc nhất ở Xuôi Miền Sông Nước – Mùa 5 hổng chỉ là cảnh đẹp hay món ngon, mà còn là sự kết nối ấm áp giữa con người với thiên nhiên, văn hóa và cộng đồng địa phương.",
      "Hơn thế nữa, chuyến đi này còn gói ghém bao tâm huyết của mấy đứa sinh viên tụi mình. Đây là cơ hội quý giá để những người trẻ vận dụng kiến thức chuyên ngành từ giảng đường, trực tiếp rèn luyện kỹ năng tổ chức và điều hành một chương trình du lịch thực tế. Từ lịch trình, bữa cơm tới từng khoảnh khắc trải nghiệm, tụi mình đều chăm chút bằng sự chỉn chu và trọn vẹn tấm lòng hiếu khách của người con miền sông nước.",
    ],
    quote: "Một hành trình nhỏ – Cùng 2 miền ký ức to.",
    facts: [
      "3 ngày 2 đêm",
      "U Minh Hạ & Đất Mũi Cà Mau",
      "Khởi hành từ Sài Gòn",
      "Sinh viên tự tổ chức và điều hành",
    ],
  },
  closing: {
    eyebrow: "Gác lại âu lo",
    title: "Miền Tây sông nước đang chờ bạn",
    paragraphs: [
      "Xuôi Miền Sông Nước – Mùa 5: Một hành trình nhỏ – Cùng 2 miền ký ức to. Chuyến đi tuy chỉ gói gọn trong ba ngày hai đêm, nhưng chắc chắn sẽ đọng lại hai miền ký ức thật lớn: một miền xanh thẳm bình yên nơi U Minh Hạ, và một miền mặn mòi nghĩa tình chốn Đất Mũi Cà Mau.",
      "Gác lại âu lo, xếp gọn ba lô rồi xuôi về phương Nam cùng tụi tui một chuyến nghen! Miền Tây sông nước đang chờ bạn về để cảm nhận trọn vẹn những giá trị bình dị, chân thực và đáng nhớ nhất đó!",
    ],
  },
};
