export type SeasonProgram = {
  seasonLabel: string;
  durationLabel: string;
  eyebrow: string;
  title: string;
  heroTitle: string;
  subtitle: string;
  paragraphs: readonly string[];
  quote: string;
  closing: string;
};

/**
 * Bật/tắt khối tóm tắt "Chương trình Mùa 5" trên trang chủ.
 * Đổi thành `true` để hiện lại — component vẫn giữ nguyên trong code.
 */
export const showProgramIntroOnHome: boolean = false;

/**
 * Nội dung chương trình theo mùa. Đây là copy thương hiệu (không nằm trong DB),
 * sửa trực tiếp khi sang mùa mới.
 */
export const seasonFiveProgram: SeasonProgram = {
  seasonLabel: "Mùa 5",
  durationLabel: "3 ngày 2 đêm",
  eyebrow: "Chương trình Mùa 5",
  title: "Xuôi Miền Sông Nước – Mùa 5",
  heroTitle: "Xuôi miền sông nước",
  subtitle: "Khám phá U Minh Hạ – Đất Mũi Cà Mau",
  paragraphs: [
    "Tiếp nối hành trình khám phá miền Tây Nam Bộ, Xuôi Miền Sông Nước – Mùa 5 mang đến chuyến đi 3 ngày 2 đêm đến vùng đất cực Nam của Tổ quốc – Cà Mau.",
    "Với hành trình kết nối U Minh Hạ và Đất Mũi, chương trình đưa người tham gia khám phá vẻ đẹp thiên nhiên, tìm hiểu văn hóa và trải nghiệm đời sống đặc trưng của người dân địa phương. Không chỉ dừng lại ở việc tham quan, người tham gia còn được trực tiếp hòa mình vào những hoạt động dân dã như xuyên rừng tràm, tát đìa bắt cá, mò vọp, bắt sò huyết, giăng lưới, bẫy cua và khám phá vuông tôm.",
    "Thông qua những trải nghiệm thực tế, chương trình mong muốn tạo nên sự kết nối giữa con người với thiên nhiên, văn hóa và cộng đồng địa phương. Đồng thời, đây cũng là cơ hội để sinh viên vận dụng kiến thức chuyên ngành, rèn luyện kỹ năng tổ chức và điều hành một chương trình du lịch thực tế.",
  ],
  quote: "Một hành trình nhỏ – Cùng 2 miền ký ức to.",
  closing:
    "Không chỉ là chuyến đi khám phá những vùng đất mới, mà còn là hành trình cảm nhận những giá trị bình dị, chân thực và đáng nhớ của miền Tây Nam Bộ.",
};
