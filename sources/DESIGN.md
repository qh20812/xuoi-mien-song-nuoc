# Design System: Xuôi Miền Sông Nước

> Tài liệu nguồn cho Google Stitch khi thiết kế giao diện khách hàng.
> Phạm vi: storefront public. Không bao gồm `/admin`.
> Khi bắt đầu một phiên Stitch, dùng câu lệnh:
> “Use this `DESIGN.md` as the visual source of truth. Follow its colors, typography, layout rules, business constraints, and anti-patterns exactly.”

---

## 0. Cấu hình Stitch

| Dial | Mức | Định hướng |
|---|---:|---|
| Creativity | 7 | Editorial, có cá tính, không chạy theo template du lịch phổ thông |
| Density | 4 | Thoáng, đủ nội dung, ưu tiên ảnh và khoảng thở |
| Variance | 7 | Bố cục bất đối xứng có kiểm soát, không lặp grid đều nhau |
| Motion intent | 5 | Chuyển động nhẹ, chậm, không gây mất tập trung |
| Primary viewport | 1440px | Desktop |
| Mobile viewport | 390px | Kiểm tra thêm 375px |
| Ngôn ngữ | Tiếng Việt | Luôn có dấu, không dùng lorem ipsum |

---

## 1. Visual Theme & Atmosphere

**“Aqua Splash – nước Đất Mũi.”**

Giao diện mang cảm giác tươi, tĩnh và đáng tin cậy: mặt nước xanh ngọc buổi sớm, bãi bồi còn sương, rừng đước Năm Căn. Nền trắng ngả aqua rất nhạt giữ cho ảnh tour nổi bật; sắc aqua đậm dùng cho chữ và hành động để bảo đảm tương phản.

Ảnh thật đóng vai trò chính. Chữ có chất editorial, rõ ràng và tiết chế. Aqua Splash chỉ xuất hiện ở điểm nhấn — chip, dot hành trình, trạng thái chọn, nhãn trên nền tối — không phủ kín màn hình. Đường nét mảnh, nhịp dọc của hành trình và các khoảng trắng lớn tạo cảm giác bình tĩnh nhưng vẫn thôi thúc đặt tour.

**Tính cách cần đạt:**

- Tự nhiên, mộc mạc có chọn lọc — không thô, không “quê” theo kiểu hàng lưu niệm.
- Đáng tin cậy, cụ thể, minh bạch về giá và chính sách.
- Sang nhưng gần gũi; không xa xỉ, không phô trương.
- Mobile-first vì phần lớn khách truy cập bằng điện thoại.

**Không khí cần tránh:**

- Resort nhiệt đới bóng bẩy, cọ dừa, hoa lá trang trí rải rác.
- Giao diện AI tím, glassmorphism, gradient màn hình.
- Bố cục đối xứng cứng nhắc hoặc mọi section đều là một hàng card giống nhau.
- Nội dung giật tít kiểu “thiên đường”, “trải nghiệm tuyệt vời”, “nâng tầm hành trình”.

---

## 2. Color Palette & Roles

| Tên | Token | HEX | Vai trò |
|---|---|---|---|
| Aqua Splash (primary) | `--aqua` | `#85CED1` | Điểm nhấn: chip, dot, trạng thái chọn, nhãn trên nền tối |
| Nước sâu (secondary) | `--accent` | `#0B4F57` | CTA, link đang hoạt động, focus ring |
| Nước sâu đậm | `--accent-hover` | `#083E45` | Hover/pressed của CTA |
| Aqua nhạt | `--accent-soft` | `#C9E9EA` | Nền chọn nhẹ, highlight không tương tác |
| Mực nước | `--ink` | `#0A3D45` | Chữ chính, heading, nền footer |
| Rêu nước | `--muted` | `#476468` | Mô tả, metadata, chữ phụ |
| Sương aqua | `--canvas` | `#E7F3F2` | Nền chính toàn site |
| Bãi bồi | `--surface` | `#FBFEFD` | Nền card, form, modal |
| Nước nông | `--surface-warm` | `#CEE9EA` | Dải thông tin hoặc section xen kẽ |
| Đường nước | `--border` | `rgba(10, 61, 69, 0.17)` | Đường phân cách 1px |
| Trắng aqua | `--contrast-on-accent` | `#F6FCFC` | Chữ trên nền đậm |
| Success | `--success` | `#1F6B4F` | Trạng thái thành công, còn chỗ |
| Warning | `--warning` | `#925500` | Sắp hết chỗ, lưu ý |
| Danger | `--danger` | `#B03A48` | Lỗi, hủy đơn, quá hạn |

### Quy tắc màu

- **Hai màu thương hiệu cùng họ**: Aqua Splash (primary) và Nước sâu (secondary). Không thêm hue khác.
- `--aqua` chỉ dùng làm nền nhấn hoặc điểm nhấn với chữ `--ink`; **tuyệt đối không đặt chữ sáng trên aqua** (tương phản chỉ 1.72).
- `--accent` (secondary) dùng cho CTA chính, link active, focus ring và điểm nhấn có chủ đích.
- Màu semantic chỉ dùng cho trạng thái, không dùng trang trí.
- Không dùng `#000000`; chữ đậm nhất là Mực nước (`--ink`).
- Không dùng xám lạnh. Neutral phải cùng họ aqua như Sương aqua hoặc Nước nông.
- Không dùng gradient làm nền hoặc chữ. Chuyển sắc chỉ có thể đến từ ảnh thật.
- Chữ trên nền accent dùng `#F6FCFC`; kiểm tra tương phản tối thiểu WCAG AA.
- Tên class/token trong code vẫn là `clay`, `sage` (giữ tương thích); ý nghĩa màu theo bảng trên.

---

## 3. Typography Rules

### Cặp font

| Vai trò | Font | Nguồn |
|---|---|---|
| Toàn bộ UI (display, heading, body, mã đơn, số) | **Be Vietnam Pro** | Google Fonts, có Vietnamese subset |

Một font duy nhất, bốn weight `400/500/600/700`. Không dùng serif, không dùng mono; phân cấp bằng size, weight và tracking. `font-display` và `font-mono` trong code chỉ là alias tương thích, cùng trỏ về Be Vietnam Pro.

### Scale

| Vai trò | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|
| Hero H1 | `clamp(2.75rem, 6.2vw, 5.75rem)` | 600 | 1.06 | -0.02em |
| H1 trang con | `clamp(2.5rem, 4.8vw, 4.25rem)` | 600 | 1.06 | -0.02em |
| H2 section | `clamp(2rem, 3.2vw, 3rem)` | 600 | 1.1 | -0.015em |
| H3 card | `1.375rem` | 600 | 1.25 | -0.01em |
| Body lớn / intro | `1.125rem` | 400 | 1.65 | 0 |
| Body | `1rem` | 400 | 1.65 | 0 |
| UI label | `0.875rem` | 600 | 1.35 | 0 |
| Metadata | `0.8125rem` | 500 | 1.45 | 0.01em |
| Eyebrow | `0.75rem` | 600 | 1.3 | 0.14em, uppercase |

### Quy tắc chữ

- Body tối đa `65ch`; không kéo dòng quá rộng.
- Không dùng body nhỏ hơn `14px`; input mobile tối thiểu `16px`.
- Heading tiếng Việt cần line-height đủ thoáng để dấu không chạm dòng trên/dưới.
- Chỉ dùng uppercase cho eyebrow ngắn, không dùng cho đoạn văn hoặc heading dài.
- Giá hiển thị dạng `4.190.000 ₫`, dùng `font-variant-numeric: tabular-nums`.
- Ngày hiển thị dạng `Thứ Bảy, 24/10/2026`.
- Mã đơn dùng Be Vietnam Pro, weight 600, tracking `0.02em`, ví dụ `XMSN-2026-0012`.
- Không dùng chữ nghiêng để nhấn mạnh; dùng weight hoặc màu.

---

## 4. Shape, Spacing & Grid

### Spacing

Base unit: `4px`.

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

- Padding ngang: `20px` mobile, `32px` tablet, `64px` desktop.
- Khoảng cách section: `clamp(72px, 9vw, 144px)`.
- Khoảng cách trong card: `20px` mobile, `24–32px` desktop.
- Khoảng giữa label và input: `8px`; giữa input và error: `6px`.

### Layout

- Max content width: `1320px`.
- Grid desktop: 12 cột, gutter `24px`.
- Tablet: 8 cột; mobile: 4 cột.
- Dùng CSS Grid cho cấu trúc; không dùng phép tính phần trăm flexbox.
- Section có thể full-bleed ảnh nhưng nội dung vẫn nằm trong container.
- Không đặt chữ đè lên ảnh. Mọi thành phần có vùng không gian riêng.
- Section toàn màn hình dùng `min-height: 100dvh`, không dùng `100vh`.

### Radius

- Button, input: `10px`.
- Media, gallery item: `16px`.
- Card, panel: `20–24px`.
- Badge/status: pill.
- Không bo tròn mọi thứ. Chỉ card và control mới dùng radius.

### Border & Shadow

- Border mặc định `1px solid rgba(10, 61, 69, 0.17)`.
- Shadow chỉ dùng cho lớp nổi: dropdown, modal, sticky bar.
- Shadow: `0 18px 48px -24px rgb(var(--site-shadow-rgb) / 0.22)`.
- Không dùng shadow phát sáng hoặc shadow đen đậm.

---

## 5. Component Stylings

### Wordmark & logo

- Logo chính thức: `sources/public/logo-xuoi-mien-song-nuoc.png` (451×451), dùng qua `next/image`.
- Không dùng `logo-xuoi-mien-song-nuoc.svg`: đây là bản autotrace 3.566 path, 1,6 MB, Next không tối ưu SVG nên mỗi trang sẽ tải cả file cho một badge 40px.
- Header: badge logo đặt cạnh wordmark chữ “Xuôi Miền Sông Nước”. Ảnh dùng `object-contain`, không khung, không border, không shadow, không bo tròn — logo đã có nền trong suốt, mask tròn sẽ cắt mất mép lá và con thuyền.
- Kích thước badge: `36px` mobile → `40px` từ `lg` → `48px` từ `xl`.
- Ảnh logo là trang trí (`alt=""`); tên thương hiệu do wordmark và `aria-label` của link đảm nhiệm.
- Favicon: `app/favicon.ico` (16/32/48) và `app/apple-icon.png` (180×180, nền `#F6F1E6`). Không dùng file `.ico` 9 kích thước 432 KB.
- Không tự vẽ logo khác, không dùng icon lá, thuyền, nón lá thay logo.
- Trên mobile giữ wordmark đầy đủ, không rút gọn thành “XMSN”.

### Header

- Cao `72px` desktop, `64px` mobile.
- Nền Sương aqua hoặc trong suốt trên hero nếu độ tương phản đủ; khi sticky chuyển sang `--surface`.
- Trái: badge logo + wordmark (tagline chỉ hiện từ `xl`). Giữa: Tour, Điểm đến, Ẩm thực, Kinh nghiệm, Tra cứu đơn. Phải: Zalo dạng text link nhỏ (từ `2xl`) và CTA “Đặt tour”.
- Item đang active: chữ Mực nước + gạch chân `2px` màu Nước sâu, `aria-current="page"`; hover cũng chạy gạch chân từ giữa ra, 300ms.
- Mobile: wordmark, nút gọi/Zalo dạng icon có label ẩn, menu mở toàn màn hình; item active có chấm aqua.
- Không dùng hamburger quá nhỏ; touch target tối thiểu `44 × 44px`.
- Không có dropdown phức tạp ở phiên bản đầu.

### Button

- Primary: nền Nước sâu (secondary), chữ `#F6FCFC`, cao `48px`, padding ngang `24px`, radius `10px`, weight 600.
- Hover: `--accent-hover`; active: dịch xuống `1px`; focus ring accent 2px, offset 2px.
- Secondary: nền trong suốt, border Mực nước, chữ Mực nước.
- Ghost: chỉ dùng cho hành động phụ trong form hoặc modal.
- Disabled: giảm opacity, giữ nguyên contrast chữ, `cursor: not-allowed`.
- Mobile: CTA trong form full-width. Không dùng pill cho CTA chính.
- Mỗi khu vực chỉ có một CTA primary. Hero có thể có thêm một text link “Xem hành trình”, không phải button thứ hai ngang hàng.

### Link

- Màu Nước sâu, gạch chân khi hover/focus.
- Link trong nội dung có underline mặc định để dễ nhận biết.
- Không dùng accent cho toàn bộ đoạn văn.

### Tour Card

- Ảnh tỉ lệ `4:3`, radius `16px`, không chứa chữ trong ảnh.
- Bên dưới: thời lượng, tên tour, tagline ngắn, giá từ, lịch khởi hành gần nhất, số chỗ còn lại.
- Toàn card là một link có focus state rõ ràng; không đặt nhiều nút cạnh tranh bên trong.
- Nền Bãi bồi, border 1px, không shadow mặc định; hover nâng nhẹ bằng transform và border đậm hơn.
- Không dùng badge “HOT”, “BEST SELLER” nếu dữ liệu không xác nhận.
- Trạng thái hết chỗ dùng text rõ ràng và ảnh giảm nhẹ độ tương phản, không chỉ đổi màu.

### Departure Selector

- Mỗi ngày khởi hành là một hàng chọn được, cao tối thiểu `56px`.
- Trái: ngày, thứ; giữa: số chỗ còn lại; phải: giá nếu khác giá cơ bản.
- Selected: border accent 2px, nền `--accent-soft`, checkmark rõ ràng.
- Disabled/hết chỗ: nền warm, chữ muted, ghi “Hết chỗ”.
- Không dùng dropdown ẩn nếu có ít hơn 8 lựa chọn; hiển thị trực tiếp dễ so sánh hơn.

### Form và Input

- Label luôn nằm trên input; placeholder chỉ là ví dụ, không thay label.
- Input, select cao `48px`, radius `10px`, nền surface, border 1px.
- Focus: border accent, ring 2px accent với offset 2px.
- Error: border danger, thông báo ngay dưới, có icon chữ không dùng emoji.
- Helper text màu muted, tối đa 2 dòng.
- Không dùng floating label.
- Các trường bắt buộc đánh dấu bằng chữ “Bắt buộc” hoặc dấu `*` kèm ghi chú; không chỉ dùng màu đỏ.
- Không hiển thị mật khẩu, token hoặc mã kỹ thuật trong UI.

### Quantity Stepper

- Dùng cho người lớn, trẻ em, em bé.
- Nút `−` và `+` tối thiểu `44 × 44px`, số ở giữa rõ ràng.
- Luôn hiển thị đơn giá và tổng số chỗ ngay cạnh nhóm.
- Em bé ghi rõ “Miễn phí · vẫn tính 1 chỗ”.
- Không cho giảm dưới 0 hoặc vượt giới hạn; disable nút và giải thích ngắn.

### Timeline Hành Trình

- Dùng một đường dọc mảnh như dòng kênh, các chặng là điểm dừng.
- Mỗi chặng gồm: ngày/chặng, tên địa điểm, mô tả ngắn, khoảng cách/thời gian nếu có.
- Desktop có thể so le nội dung hai bên đường; mobile chuyển thành một cột, không chồng chữ lên ảnh.
- Không dùng zig-zag trang trí quá dày hoặc icon phương tiện nhiều màu.

### Status Badge

Luôn có text, không truyền đạt chỉ bằng màu.

| Trạng thái | Nhãn UI | Màu |
|---|---|---|
| `new` | Chờ xác nhận | Aqua nhạt / Mực nước |
| `pending` | Đang liên hệ | Warning nhạt |
| `confirmed` | Đã xác nhận | Success nhạt |
| `completed` | Hoàn thành | Success nhạt, đậm hơn |
| `cancelled` | Đã hủy | Danger nhạt |
| `expired` | Hết hạn | Neutral |

### Gallery

- Desktop: ảnh chính lớn + 2–4 ảnh phụ, bố cục không đều.
- Mobile: ảnh chính + dải thumbnail cuộn ngang có snap.
- Không tự động phát carousel.
- Ảnh phải có alt text mô tả địa điểm thật.
- Không dùng ảnh stock không đúng địa danh.

### Accordion / FAQ

- Header cao tối thiểu `52px`, chữ trái, dấu `+ / −` đơn giản bên phải.
- Mở một mục không làm layout nhảy mạnh.
- Dùng button ngữ nghĩa, hỗ trợ bàn phím và `aria-expanded`.
- Không dùng accordion cho nội dung bắt buộc phải đọc trước khi đặt tour.

### Modal / Dialog

- Chỉ dùng cho xác nhận hủy đơn hoặc thông tin phụ.
- Nền overlay `rgba(10, 61, 69, 0.48)`, panel surface radius `20px`.
- Mobile: panel gần full-width, nút xếp dọc.
- Không dùng modal cho form đặt tour chính.

### Loading, Empty & Error

- Loading: skeleton đúng kích thước ảnh/card/field, shimmer nhẹ; không dùng spinner tròn.
- Empty: minh họa bằng nét mảnh hoặc bố cục ảnh, kèm hành động tiếp theo.
- Error toàn trang: tiêu đề rõ, mô tả ngắn, nút thử lại hoặc về trang tour.
- Lỗi form: inline tại trường; lỗi gửi form hiển thị summary phía trên nút submit.
- Thành công đặt chỗ: mã đơn nổi bật, nút sao chép, thông báo chờ xác nhận, link tra cứu.

### Footer

- Nền Mực nước, chữ trắng aqua.
- Cột: thương hiệu + mô tả ngắn; liên kết khám phá; thông tin liên hệ; chính sách.
- Zalo rõ nhưng không tạo cảm giác khẩn cấp.
- Không đặt CTA accent lớn trong footer; footer là nơi kết thúc, không cạnh tranh với booking.

---

## 6. Hero & Visual Signatures

### Hero trang chủ

- Hero full-bleed: video nền phủ toàn section, nội dung text nằm trên, không chia 2 cột ảnh.
- Nền: video `muted loop playsInline` + poster; video làm mờ `2px`, scale `1.02`, phủ `bg-ink/65`; hero dùng chữ sáng (`surface`), CTA teal thêm viền sáng để tách nền. Không dùng overlay sáng toàn màn hình.
- Eyebrow: `SÀI GÒN · U MINH HẠ · ĐẤT MŨI CÀ MAU`.
- H1: “Xuôi **miền sông nước**”.
- Text nổi một lần khi vào trang: H1 `translateY(18px) → 0` trong 900ms (không đổi opacity vì đang typing); mô tả fade + `translateY(16px) → 0` sau khi H1 gõ xong.
- Một CTA primary “Đặt giữ chỗ”; text link “Xem hành trình”.
- Dưới hero là dải thông tin theo đường kẻ mảnh, không phải 3 card nổi: “Khởi hành từ TP.HCM”, “Giữ chỗ tối đa 24 giờ”, “Tư vấn qua Zalo”.
- Không dùng chữ căn giữa toàn bộ hero, không có “scroll to explore”.
- `prefers-reduced-motion`: chỉ hiện poster, không mount video, không chạy hiệu ứng nổi/typing.
- Video nền phải là bản web-optimized (H.264 MP4, 960×540 hoặc thấp hơn, ≤ 5 MB cho loop 15s).

### Signature xuyên suốt

- Đường nét mảnh uốn như kênh rạch dùng làm timeline hoặc divider có chủ đích.
- Ảnh thật của địa danh, không dùng ảnh resort nhiệt đới chung chung.
- Các con số quan trọng (giá, số chỗ, thời lượng) được đặt như thông tin thực dụng, không trang trí.
- Nhịp bất đối xứng giữa ảnh lớn và khối chữ nhỏ; tránh lặp lại cùng một tỉ lệ ở mọi section.

---

## 7. Page Blueprints

### 7.1 Trang chủ `/`

1. Header.
2. Hero bất đối xứng.
3. Promise strip bằng border, không card.
4. Tour nổi bật: một tour chính lớn + hai tour phụ xếp lệch; không dùng 3 card bằng nhau.
5. Hành trình lớn: timeline theo tuyến Sài Gòn → Mỹ Tho → Cần Thơ → Sóc Trăng → Bạc Liêu → U Minh Hạ → Đất Mũi.
6. Điểm đến: collage ảnh bất đối xứng, mỗi ảnh có caption ngắn.
7. Ẩm thực: danh sách editorial 2 cột, ảnh xen kẽ; không dùng grid 3 card.
8. Đánh giá: chỉ hiển thị khi có dữ liệu đã duyệt thật; nếu chưa có thì bỏ section.
9. FAQ ngắn 4 câu.
10. CTA cuối: một dải ảnh lớn tách biệt với khối chữ, CTA “Đặt tour ngay”.
11. Footer.

### 7.2 Danh sách tour `/tour`

- Tiêu đề ngắn + mô tả 1–2 câu.
- Filter dạng hàng ngang trên desktop; drawer hoặc disclosure trên mobile.
- Kết quả dạng 2 cột so le, card ngang/dọc xen kẽ; không grid 3 cột đều.
- Mỗi card có giá từ, thời lượng, ngày gần nhất, số chỗ.
- Empty state khi filter không có kết quả, có nút xóa filter.
- Pagination rõ ràng; không infinite scroll im lặng.

### 7.3 Chi tiết tour `/tour/[slug]`

1. Breadcrumb.
2. Tên tour, thời lượng, tagline, gallery.
3. Cột trái: tổng quan, điểm nhấn, lịch trình từng ngày, bao gồm/không bao gồm, chính sách, chuẩn bị.
4. Cột phải sticky trên desktop: giá, chọn ngày khởi hành, số chỗ, CTA “Đặt giữ chỗ”.
5. Mobile: CTA sticky đáy màn hình, không che footer hoặc nội dung; có safe-area padding.
6. Không hiển thị thanh toán, mã giảm giá hoặc giỏ hàng.

### 7.4 Đặt giữ chỗ `/dat-tour`

Luồng 3 bước, hiển thị stepper nhưng không biến thành dashboard:

1. **Chọn chuyến**: tour, ngày khởi hành, số người lớn/trẻ em/em bé, tóm tắt chỗ.
2. **Thông tin liên hệ**: họ tên, số điện thoại bắt buộc; email, điểm đón, ghi chú tùy chọn; thông tin hành khách tùy chọn.
3. **Xem lại**: thông tin khách, chuyến đi, bảng giá read-only, tổng tiền, chính sách giữ chỗ, nút “Xác nhận giữ chỗ”.

Quy tắc UI:

- Không yêu cầu tạo tài khoản.
- Không hiển thị `clientRequestId`; giá trị này do hệ thống xử lý.
- Chống submit lặp: disable nút khi đang gửi, giữ nguyên dữ liệu nếu lỗi.
- Em bé hiển thị “Miễn phí · vẫn tính chỗ”.
- Tổng tiền chỉ đọc; nếu giá thay đổi, hiển thị thông báo rõ và yêu cầu xem lại, không tự sửa im lặng.
- Thành công: mã đơn, nút sao chép, thời hạn giữ chỗ, hướng dẫn chờ xác nhận qua điện thoại/Zalo, link tra cứu.
- Không dùng chữ “Thanh toán thành công” hoặc biểu tượng thẻ tín dụng.

### 7.5 Tra cứu / hủy đơn `/tra-cuu-don`

- Form gồm **mã đơn và số điện thoại**, cả hai đều bắt buộc.
- Kết quả: tour, ngày khởi hành, người liên hệ, số khách, tổng tiền, trạng thái, hạn giữ chỗ.
- Nút “Hủy đơn” chỉ hiện khi đủ điều kiện; nếu không đủ, giải thích ngắn thay vì ẩn hoàn toàn.
- Hủy đơn mở dialog xác nhận, có lý do tùy chọn và trạng thái đang xử lý.
- Lỗi tra cứu dùng thông báo chung, không tiết lộ mã đơn hoặc số điện thoại có tồn tại hay không.
- Không dùng màu xanh success cho đơn mới nếu chưa được xác nhận.

### 7.6 Trang nội dung

Áp dụng cho `/hanh-trinh`, `/diem-den`, `/am-thuc`, `/kinh-nghiem`, `/lien-he`:

- Giữ nhịp editorial, tối đa `65ch` cho nội dung đọc.
- Ảnh lớn có caption thật, không dùng ảnh trang trí vô nghĩa.
- CTA đặt tour xuất hiện sau nội dung, không chen vào mọi đoạn.
- Bài viết có ngày cập nhật, tác giả/nhà điều hành nếu có dữ liệu thật.
- Trang liên hệ có form ngắn, Zalo và địa chỉ thật khi được cung cấp.

---

## 8. Responsive & Accessibility

### Breakpoints

- `< 768px`: mobile, một cột.
- `768–1023px`: tablet, 8 cột, giảm kích thước heading.
- `>= 1024px`: desktop, 12 cột.
- `>= 1440px`: giữ max-width, tăng khoảng thở.

### Bắt buộc

- Kiểm tra tại `375px`, `390px`, `768px`, `1024px`, `1440px`.
- Không có horizontal scroll ở bất kỳ màn hình nào.
- Tất cả multi-column collapse thành một cột dưới `768px`.
- Touch target tối thiểu `44 × 44px`.
- Input mobile dùng font tối thiểu `16px` để tránh iOS zoom.
- Heading dùng `clamp()`; body không nhỏ hơn `14px`.
- Ảnh giữ tỉ lệ, dùng `object-fit: cover`, có alt text mô tả đúng địa danh.
- Sticky CTA mobile có padding safe-area, không che nội dung cuối trang.
- Focus ring luôn hiển thị, không phụ thuộc hover.
- Form có label liên kết đúng, error có `aria-live`, dialog trap focus và đóng bằng Escape.
- Tôn trọng `prefers-reduced-motion`.
- Không dùng màu làm tín hiệu duy nhất.

---

## 9. Motion & Interaction

> Stitch tạo màn hình tĩnh. Phần này quy định hành vi cho giai đoạn code.

- Spring mặc định: `stiffness: 100`, `damping: 20`; không dùng linear cho interaction.
- Hover ảnh: scale `1.02` trong `400ms`, chỉ transform.
- Card hover: dịch lên `2px`, border đậm hơn, không glow.
- Button active: dịch xuống `1px` hoặc scale `0.99`.
- Section reveal: opacity + translateY `16px`, stagger `60ms`, không mount toàn bộ cùng lúc.
- Typing H1 hero: gõ một lần từng ký tự, `45ms/ký tự`, caret nhấp 3 nhịp rồi tắt; không lặp lại. Giảm chuyển động thì hiện đủ chữ, không caret.
- Hero video: chỉ chạy khi không giảm chuyển động và không bật save-data; poster luôn hiện phía sau; không audio, không controls. Scrim `ink/65` phải giữ tương phản chữ sáng ≥ AA.
- Hero text nổi một lần khi vào (H1 lift 900ms, mô tả fade+lift sau đó); không float lặp.
- Nav active/hover: gạch chân `2px` chạy từ giữa ra trong `300ms`; active giữ nguyên, không đổi weight để tránh layout shift.
- Không dùng animation vô hạn gây phân tâm trên hero, giá hoặc CTA.
- Chỉ animate `transform` và `opacity`; không animate `top`, `left`, `width`, `height`.
- Tôn trọng giảm chuyển động: tắt stagger, parallax và shimmer phức tạp.

---

## 10. Content & Business Accuracy

### Giọng điệu

- Cụ thể, bình tĩnh, giàu hình ảnh nhưng không phóng đại.
- Dùng tiếng Việt tự nhiên; không dịch máy, không trộn tiếng Anh không cần thiết.
- Ưu tiên động từ và địa danh thật: “Đi xuồng xuyên rừng tràm”, “Ăn sáng trên sông”, “Chạm mốc tọa độ Đất Mũi”.
- Tránh: “trải nghiệm tuyệt vời”, “thiên đường”, “hành trình đáng nhớ”, “nâng tầm”, “seamless”, “elevate”.

### Dữ liệu mẫu

Khi Stitch cần nội dung, dùng dữ liệu thật từ `prisma/seed.mjs`, không tự bịa:

- `XMSN-4N3D` — Sài Gòn – Cần Thơ – U Minh Hạ – Đất Mũi (4N3Đ), giá từ `4.190.000 ₫`.
- `XMSN-3N2D` — Sài Gòn – Cần Thơ – Đất Mũi (3N2Đ), giá từ `3.190.000 ₫`.
- `XMSN-2N1D` — Trải nghiệm U Minh Hạ (2N1Đ), giá từ `1.890.000 ₫`.
- Điểm đến tiêu biểu: Chợ nổi Cái Răng, Vườn quốc gia U Minh Hạ, Mũi Cà Mau, Nhà công tử Bạc Liêu, Chùa Dơi, Cánh đồng quạt gió Bạc Liêu.
- Không tự tạo review, rating, số lượt khách, giải thưởng hoặc số Zalo nếu chưa có dữ liệu.

### Nghiệp vụ không được thiết kế sai

- Đây là **đặt giữ chỗ**, không phải mua vé online.
- Người lớn, trẻ em và em bé đều chiếm chỗ; em bé miễn phí.
- Giá và tổng tiền do server tính; UI không cho sửa.
- Đơn `new` giữ chỗ tối đa 24 giờ theo cấu hình; khách chờ xác nhận qua điện thoại/Zalo.
- Khách tự hủy khi còn ít nhất 3 ngày trước khởi hành.
- Tra cứu bắt buộc cả mã đơn và số điện thoại.
- Không hiển thị `lookupToken`, `clientRequestId`, `ipHash`, ID nội bộ hoặc audit log.
- Không đưa UI về trạng thái “đã thanh toán”.

---

## 11. Anti-Patterns (Banned)

- Không emoji trong UI, nội dung, alt text hoặc code.
- Không font `Inter`; không `Times New Roman`, `Georgia`, `Garamond`, `Palatino`.
- Không pure black `#000000`.
- Không accent tím, xanh neon, glow hoặc gradient AI.
- Không glassmorphism, backdrop blur trang trí.
- Không chữ đè ảnh, chồng layer, parallax chữ.
- Không hero căn giữa.
- Không hàng 3 card bằng nhau cho feature hoặc tour.
- Không card cho mọi đoạn nội dung; ưu tiên border, khoảng trắng và nhịp editorial.
- Không pill cho mọi button/badge.
- Không spinner tròn; dùng skeleton.
- Không carousel tự động.
- Không “Scroll to explore”, mũi tên nhún, “Khám phá ngay” lặp lại.
- Không icon minh họa quá nhiều màu hoặc icon mang phong cách sticker.
- Không dùng ảnh resort, biển, cọ dừa không đúng địa danh.
- Không bịa review, số liệu, giải thưởng, khách hàng tiêu biểu.
- Không dùng tên chung “Nguyễn Văn A”, “Công ty ABC” trong nội dung mẫu hiển thị.
- Không dùng `height: 100vh`; dùng `min-height: 100dvh`.
- Không dùng `z-index` tùy tiện; chỉ cho header sticky, overlay, modal.
- Không hiển thị nút thanh toán, ví điện tử hoặc checkout.

---

## 12. Stitch Prompt Starter

Dùng cấu trúc sau cho từng màn hình:

```text
Use DESIGN.md as the single visual source of truth for Xuôi Miền Sông Nước.

Create the [TÊN MÀN HÌNH] at 1440px desktop and 390px mobile.
The audience is Vietnamese travelers booking a Mekong Delta tour from Ho Chi Minh City.
This is a reservation-hold flow, not an online payment flow.

Requirements:
- Vietnamese copy with full diacritics.
- Use the exact colors, Be Vietnam Pro typography, spacing, radii, and components from DESIGN.md.
- Editorial travel atmosphere, asymmetric layout, real destination imagery, restrained motion cues.
- One primary CTA per section; no overlapping text and images.
- Include loading, empty, validation, error, and success states where relevant.
- Keep all prices and totals read-only.
- Lookup requires both order code and phone number.
- Adults, children, and infants all occupy seats; infants are free.
- Do not invent reviews, ratings, phone numbers, or customer counts.
- No payment UI, no checkout, no glassmorphism, no purple gradients, no emojis.

Generate [số màn hình] screens only. Preserve the same design language across all screens.
```

Thứ tự tạo đề xuất:

1. Trang chủ.
2. Chi tiết tour.
3. Đặt giữ chỗ 3 bước + trạng thái thành công.
4. Tra cứu và hủy đơn.
5. Danh sách tour.
6. Các trang nội dung.

Sau khi trang chủ được duyệt, dùng chính trang chủ làm visual reference cho các màn hình tiếp theo. Không tạo lại design system ở mỗi lần generate.

---

## 13. Pre-flight Checklist

- [ ] Đúng một accent thương hiệu, không có màu AI tím/neon.
- [ ] Không có chữ đè ảnh hoặc layer chồng nhau.
- [ ] Không có 3 card bằng nhau.
- [ ] Mobile 375px/390px không tràn ngang.
- [ ] Touch target tối thiểu 44px.
- [ ] Form có label, helper, error và trạng thái disabled.
- [ ] Có loading, empty, error, success.
- [ ] Giá và tổng tiền read-only.
- [ ] Không có UI thanh toán.
- [ ] Tra cứu yêu cầu cả mã đơn và số điện thoại.
- [ ] Em bé được ghi rõ miễn phí nhưng vẫn tính chỗ.
- [ ] Không bịa review, rating, số Zalo hoặc số liệu.
- [ ] Ảnh đúng địa danh, có alt text.
- [ ] Tiếng Việt có dấu, không lorem ipsum.
- [ ] Font hỗ trợ đầy đủ dấu tiếng Việt.
- [ ] Focus ring hiển thị rõ và có thể dùng bàn phím.
