# Design System: Xuôi Miền Sông Nước — Liquid Glass

> Nguồn sự thật duy nhất cho **storefront và admin**.
> Tài liệu này thay thế `DESIGN.md` cũ và `DESIGN-ADMIN.md` (đã gộp).
> Phạm vi: toàn bộ `sources/app/**` và `sources/components/**`.
>
> Khi bắt đầu một phiên thiết kế hoặc code UI, dùng câu lệnh:
> “Use this `DESIGN.md` as the single visual source of truth. Follow its materials, colors,
> typography, layout rules, business constraints, accessibility rules and anti-patterns exactly.”

---

## 0. Cấu hình & phạm vi

| Hạng mục | Giá trị |
|---|---|
| Định hướng | Liquid Glass trên nền nước Nam Bộ |
| Creativity | 7 — có cá tính, không theo template du lịch |
| Density | 4 — thoáng, ưu tiên ảnh và khoảng thở |
| Variance | 7 — bất đối xứng có kiểm soát |
| Motion | 5 — chuyển động ngắn, có mục đích |
| Viewport chính | 1440px desktop, 390px mobile, kiểm tra thêm 375px |
| Ngôn ngữ | Tiếng Việt có dấu, không lorem ipsum |
| Font | Be Vietnam Pro (giữ nguyên) |
| Palette | Aqua Splash + Nước sâu + Mực nước (giữ nguyên) |
| Dark mode | Có token, **chưa** yêu cầu theme toggle |

**Điều tài liệu này thay đổi**

- Cho phép `backdrop-filter` và material trong suốt trên toàn hệ thống.
- Cho phép gradient **chỉ** ở lớp ambient và highlight của kính.
- Cho phép chữ trên ảnh **chỉ** khi có scrim đủ tối và đạt tương phản.
- Gộp quy tắc admin vào §10. Không còn `DESIGN-ADMIN.md`.

**Điều tài liệu này không thay đổi**

- Nghiệp vụ đặt giữ chỗ, giá do server tính, trạng thái đơn, bảo mật dữ liệu.
- Chất editorial, ảnh thật, tiếng Việt tự nhiên, không dữ liệu bịa.
- Các token cũ `clay`, `sage`, `aqua` vẫn giữ tên để không phá code.

---

## 1. Định vị thị giác

**“Nước trong — Liquid Glass trên sông.”**

Giao diện như một lớp nước mỏng phủ lên ảnh, bãi bồi và rừng tràm: trong, có cạnh sáng,
có chiều sâu, nhưng không biến mọi thứ thành một khối sương mờ. Kính là **vật liệu của
lớp điều hướng và bề mặt**, không phải hiệu ứng trang trí dán lên card.

Ảnh thật vẫn là nhân vật chính. Chữ Việt có nhịp editorial, rõ và tiết chế. Aqua chỉ xuất hiện
ở điểm nhấn, tint kính và trạng thái chọn — không phủ kín màn hình.

### Full Liquid Glass nghĩa là gì

Mọi surface đều thuộc hệ material, nhưng **không cùng một độ dày**:

- Chrome, nav, badge trên ảnh: kính mỏng, trong, blur mạnh.
- Card, panel, booking summary: kính vừa, tint trắng aqua.
- Form, bảng, dialog, nội dung đọc: kính dày, gần đặc, ưu tiên chữ.
- Danh sách dài và bảng nhiều hàng: **static glass** — không `backdrop-filter`, chỉ tint + viền + highlight.

> Kính dày vẫn là kính. “Full” không có nghĩa là mọi thứ cùng độ mờ.

---

## 2. Năm nguyên tắc bất biến

1. **Glass là chrome, không phải content.** Kính dùng cho lớp nổi và bề mặt; chữ, giá, bảng
   và dữ liệu phải nằm trên material đủ dày để đọc.
2. **Một lớp blur tại một thời điểm.** Không glass lồng glass. Card kính không chứa footer
   kính có `backdrop-filter`; dùng tint/divider bên trong.
3. **Không có kính nếu không có nền biến thiên.** Trên nền phẳng, kính phải được hỗ trợ bởi
   ambient field hoặc ảnh. Không dán blur lên nền trắng trơn rồi gọi là Liquid Glass.
4. **Tương phản trước, hiệu ứng sau.** Chữ trên kính mỏng là lỗi. Chữ trên ảnh phải có scrim.
   Mọi text quan trọng đạt tối thiểu WCAG AA.
5. **Luôn có đường lui.** Không hỗ trợ `backdrop-filter`, giảm trong suốt, tăng tương phản,
   forced-colors, giảm chuyển động — tất cả phải có trạng thái thay thế.

---

## 3. Mô hình lớp & z-index

| Lớp | z-index | Thành phần |
|---|---:|---|
| Ambient | 0 | `.site-ambient` cố định phía sau |
| Content | 10 | Toàn bộ nội dung trang |
| Sticky header | 40 | Header kính, admin top bar |
| Scrim | 50 | Nền mờ của sheet/dialog, **không blur** |
| Sheet / dialog | 60 | Mobile nav, modal, command panel |
| Toast | 70 | Thông báo ngắn |
| Debug overlay | — | Không đưa vào production |

Quy tắc:

- Ambient là phần tử `fixed` ở `z-0`; nội dung nằm trong wrapper `relative z-10`.
  Không dùng `z-index: -1` nếu `body` có nền đục.
- Chỉ header sticky, scrim, sheet/dialog, toast được dùng z-index cao.
- Không tạo thêm `position: fixed` cho card hoặc badge.

---

## 4. Ambient canvas & palette

### 4.1 Palette thương hiệu (giữ nguyên)

| Tên | Token | HEX | Vai trò |
|---|---|---|---|
| Aqua Splash | `--site-aqua` | `#85CED1` | Điểm nhấn, tint kính, dot, trạng thái chọn |
| Nước sâu | `--site-clay` | `#0B4F57` | CTA, link active, focus ring, tint kính tối |
| Nước sâu đậm | `--site-clay-hover` | `#083E45` | Hover/pressed của CTA |
| Aqua nhạt | `--site-clay-soft` | `#C9E9EA` | Nền chọn nhẹ, tint |
| Mực nước | `--site-ink` | `#0A3D45` | Chữ chính, nền tối, dark glass |
| Rêu nước | `--site-sage` | `#476468` | Mô tả, metadata, chữ phụ |
| Sương aqua | `--site-canvas` | `#E7F3F2` | Nền gốc |
| Bãi bồi | `--site-surface` | `#FBFEFD` | Nền kính, form, dialog |
| Nước nông | `--site-surface-warm` | `#CEE9EA` | Tint, header bảng, hover |
| Đường nước | `--site-line` | `rgba(10,61,69,.17)` | Divider trong content |
| Trắng aqua | `--site-contrast` | `#F6FCFC` | Chữ trên nền tối |
| Success | `--site-success` | `#1F6B4F` | Đã xác nhận |
| Warning | `--site-warning` | `#925500` | Sắp hết chỗ |
| Danger | `--site-danger` | `#B03A48` | Lỗi, hủy, quá hạn |

Không thêm hue lạ. Không dùng tím, xanh neon, hồng AI. Không dùng `#000000`; chữ đậm nhất là
`--site-ink`. Màu semantic chỉ dùng cho trạng thái.

### 4.2 Ambient field

Kính cần nền có sắc độ thay đổi. Thêm một lớp ambient cố định, rất nhạt, không gây nhiễu:

```css
.site-ambient {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(52% 44% at 12% 6%, rgb(133 206 209 / 0.50), transparent 72%),
    radial-gradient(46% 40% at 92% 16%, rgb(217 240 241 / 0.72), transparent 74%),
    radial-gradient(70% 52% at 50% 104%, rgb(11 79 87 / 0.12), transparent 72%),
    var(--site-canvas);
}
```

- Ambient chỉ dùng radial mềm, không dùng mesh gradient nhiều màu.
- Không animate ambient. Nếu muốn “thở”, chỉ đổi rất chậm 60–90s và tắt khi reduced motion.
- Trang có hero ảnh/video có thể bỏ ambient ở section đầu; các section sau vẫn dùng ambient.
- Không đặt gradient trên chữ, nút, badge hoặc border.

### 4.3 Dark token (định nghĩa trước, chưa bật toggle)

```css
.dark {
  --glass-bg-ultra: rgb(8 42 49 / 0.46);
  --glass-bg-thin: rgb(8 42 49 / 0.62);
  --glass-bg-regular: rgb(8 42 49 / 0.78);
  --glass-bg-thick: rgb(8 42 49 / 0.94);
  --glass-bg-static: rgb(8 42 49 / 0.92);
  --glass-border: rgb(255 255 255 / 0.14);
  --glass-highlight: rgb(255 255 255 / 0.22);
  --glass-shadow: 0 18px 56px -28px rgb(0 0 0 / 0.55);
}
```

Không đổi `--site-ink`/`--site-surface` trong `.dark` ở giai đoạn này: `--site-ink` đang gánh cả
chữ chính và nền tối (footer/sidebar). Muốn bật dark thật phải tách token `text`/`surface` trước;
nếu không, footer và sidebar sẽ bị đảo màu. Không thêm nút chuyển theme khi chưa có persistence
và SSR chống flash. Khi bật, phải lưu lựa chọn và đặt class trên `<html>` trước khi paint.

---

## 5. Material system

### 5.1 Token

Thêm vào `app/globals.css` (giữ nguyên token cũ):

```css
:root {
  --glass-blur-sm: 14px;
  --glass-blur-md: 20px;
  --glass-blur-lg: 28px;
  --glass-saturate: 170%;

  --glass-bg-ultra: rgb(251 254 253 / 0.40);
  --glass-bg-thin: rgb(251 254 253 / 0.56);
  --glass-bg-regular: rgb(251 254 253 / 0.74);
  --glass-bg-thick: rgb(251 254 253 / 0.93);
  --glass-bg-static: rgb(251 254 253 / 0.90);
  --glass-bg-dark: rgb(10 61 69 / 0.78);
  --glass-bg-primary: rgb(11 79 87 / 0.90);
  --glass-bg-primary-hover: rgb(8 62 69 / 0.94);

  --glass-border: rgb(255 255 255 / 0.58);
  --glass-border-dark: rgb(255 255 255 / 0.16);
  --glass-highlight: rgb(255 255 255 / 0.72);

  --glass-shadow: 0 16px 48px -24px rgb(10 61 69 / 0.40);
  --glass-shadow-deep: 0 28px 90px -32px rgb(10 61 69 / 0.55);
  --glass-inner:
    inset 0 1px 0 var(--glass-highlight),
    inset 0 -1px 0 rgb(10 61 69 / 0.08);

  --glass-radius-bar: 22px;
  --glass-radius-card: 24px;
  --glass-radius-control: 14px;
  --glass-radius-sheet: 28px;
}
```

### 5.2 Năm material

| Material | Blur | Nền | Viền | Dùng cho |
|---|---:|---|---|---|
| `glass-ultra` | 28px | surface 40% | trắng 58% | Badge/header chữ sáng trên ảnh, floating nav |
| `glass-thin` | 20px | surface 56% | trắng 56% | Filter bar, chip, toast, segmented control |
| `glass-regular` | 20px | surface 74% | trắng 52% | Card featured, panel, booking summary |
| `glass-thick` | 14px | surface 93% | line 18% | Form, dialog, article body; bảng dùng `glass-static` |
| `glass-dark` | 20px | ink 78% | trắng 16% | Footer, overlay trên hero; sidebar admin dùng bản static |

`glass-static` là biến thể không blur của `regular`/`thick`, dùng cho danh sách dài và bảng:

```css
@layer components {
  .glass-ultra,
  .glass-thin,
  .glass-regular,
  .glass-thick,
  .glass-dark {
    position: relative;
    isolation: isolate;
    border: 1px solid var(--glass-border);
    background-clip: padding-box;
    box-shadow: var(--glass-inner), var(--glass-shadow);
  }

  .glass-ultra {
    background-color: var(--glass-bg-ultra);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.28), transparent 42%);
    -webkit-backdrop-filter: blur(var(--glass-blur-lg)) saturate(var(--glass-saturate));
    backdrop-filter: blur(var(--glass-blur-lg)) saturate(var(--glass-saturate));
  }

  .glass-thin {
    background-color: var(--glass-bg-thin);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.22), transparent 40%);
    -webkit-backdrop-filter: blur(var(--glass-blur-md)) saturate(var(--glass-saturate));
    backdrop-filter: blur(var(--glass-blur-md)) saturate(var(--glass-saturate));
  }

  .glass-regular {
    background-color: var(--glass-bg-regular);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.18), transparent 38%);
    -webkit-backdrop-filter: blur(var(--glass-blur-md)) saturate(var(--glass-saturate));
    backdrop-filter: blur(var(--glass-blur-md)) saturate(var(--glass-saturate));
  }

  .glass-thick {
    background-color: var(--glass-bg-thick);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.12), transparent 34%);
    -webkit-backdrop-filter: blur(var(--glass-blur-sm)) saturate(140%);
    backdrop-filter: blur(var(--glass-blur-sm)) saturate(140%);
  }

  .glass-dark {
    background-color: var(--glass-bg-dark);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.08), transparent 38%);
    border-color: var(--glass-border-dark);
    -webkit-backdrop-filter: blur(var(--glass-blur-md)) saturate(160%);
    backdrop-filter: blur(var(--glass-blur-md)) saturate(160%);
  }

  .glass-dark-static {
    position: relative;
    isolation: isolate;
    background-color: var(--glass-bg-dark);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.08), transparent 38%);
    border: 1px solid var(--glass-border-dark);
    box-shadow: var(--glass-inner), var(--glass-shadow);
    background-clip: padding-box;
  }

  .glass-static {
    background-color: var(--glass-bg-static);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.42), transparent 38%);
    border: 1px solid var(--glass-border);
    box-shadow: var(--glass-inner), 0 10px 30px -24px rgb(10 61 69 / 0.38);
    background-clip: padding-box;
  }

  .glass-primary {
    background-color: var(--glass-bg-primary);
    background-image: linear-gradient(180deg, rgb(255 255 255 / 0.12), transparent 42%);
    border: 1px solid rgb(255 255 255 / 0.22);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 0.18),
      0 10px 28px -18px rgb(10 61 69 / 0.60);
  }
}
```

`glass-primary` là kính tint dày, **không blur**, để có thể đặt bên trong header/card kính mà
không tạo lớp blur thứ hai.

### 5.3 Highlight & chiều sâu

- Cạnh trên: inset highlight trắng 1px.
- Cạnh dưới: inset tối rất nhẹ để tạo cảm giác dày.
- Viền ngoài: 1px trắng mờ, không dùng viền 2–3px.
- Shadow: mềm, rộng, không đen kịt, không glow màu.
- Không giả lập khúc xạ bằng `filter: blur` trên ảnh nền hoặc biến dạng phần tử.
- Không dùng bong bóng, giọt nước, tia sáng chéo hoặc noise mạnh.

### 5.4 Fallback bắt buộc

```css
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass-ultra,
  .glass-thin,
  .glass-regular,
  .glass-thick {
    background-image: none;
    background-color: rgb(251 254 253 / 0.97);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .glass-dark {
    background-image: none;
    background-color: var(--site-ink);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .glass-ultra,
  .glass-thin,
  .glass-regular,
  .glass-thick {
    background-image: none;
    background-color: var(--site-surface);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .glass-dark {
    background-image: none;
    background-color: var(--site-ink);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

@media (prefers-contrast: more) {
  .glass-ultra,
  .glass-thin,
  .glass-regular {
    background-image: none;
    background-color: var(--site-surface);
  }

  .glass-ultra,
  .glass-thin,
  .glass-regular,
  .glass-thick,
  .glass-dark {
    border-color: currentColor;
  }
}

@media (forced-colors: active) {
  .glass-ultra,
  .glass-thin,
  .glass-regular,
  .glass-thick,
  .glass-dark,
  .glass-static {
    background: Canvas;
    color: CanvasText;
    border: 1px solid CanvasText;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
```

### 5.5 Static glass

Dùng `glass-static` khi:

- Danh sách có hơn 6 card.
- Bảng có hơn 5 hàng.
- Hàng trong bảng, mobile order card.
- Bất kỳ phần tử nào nằm trong vùng cuộn dài.

Không dùng `backdrop-filter` cho từng hàng bảng. Chỉ container được là kính; các hàng dùng
nền trong suốt + divider.

---

## 6. Typography

### 6.1 Font

| Vai trò | Font |
|---|---|
| Toàn bộ UI | **Be Vietnam Pro** (Google Fonts, subset Vietnamese) |
| Display / heading | Be Vietnam Pro 600 |
| Body | Be Vietnam Pro 400 |
| UI control | Be Vietnam Pro 500–600 |
| Mã đơn / số | Be Vietnam Pro 600, `tabular-nums` |

Không dùng SF Pro, Inter, serif hoặc mono thật. `font-display` và `font-mono` trong code chỉ là
alias tương thích, cùng trỏ về Be Vietnam Pro. Không đổi font để “giống iOS” — cái cần giống là
nhịp điệu, material và chuyển động.

### 6.2 Scale

| Vai trò | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|
| Hero H1 | `clamp(2.75rem, 6.2vw, 5.75rem)` | 600 | 1.06 | -0.02em |
| H1 trang con | `clamp(2.25rem, 4.4vw, 3.75rem)` | 600 | 1.08 | -0.02em |
| H2 section | `clamp(1.75rem, 3vw, 2.75rem)` | 600 | 1.12 | -0.015em |
| H3 card | `1.375rem` | 600 | 1.25 | -0.01em |
| Body lớn | `1.125rem` | 400 | 1.65 | 0 |
| Body | `1rem` | 400 | 1.65 | 0 |
| Article body | `1.0625rem` | 400 | 1.7 | 0 |
| UI control | `0.9375rem` | 600 | 1.3 | 0 |
| Label | `0.8125rem` | 600 | 1.35 | 0 |
| Metadata | `0.8125rem` | 500 | 1.45 | 0.01em |
| Eyebrow | `0.75rem` | 600 | 1.3 | 0.14em, uppercase |

Quy tắc:

- Body tối đa `65ch`; article tối đa `68ch`.
- Không dùng body dưới `14px`; input mobile tối thiểu `16px`.
- Heading tiếng Việt cần line-height đủ thoáng để dấu không chạm dòng.
- Uppercase chỉ cho eyebrow ngắn.
- Giá dùng `tabular-nums`: `4.190.000 ₫`.
- Ngày dùng `Thứ Bảy, 24/10/2026`.
- Mã đơn dùng weight 600, tracking `0.02em`.
- Không dùng chữ nghiêng để nhấn mạnh; dùng weight hoặc màu.

### 6.3 Chữ trên kính

- `glass-ultra` / `glass-thin`: chỉ dùng cho nav, label ngắn, badge, nút; **không** đặt body text dài.
- `glass-regular`: body và metadata được phép, nhưng chữ chính phải là `--site-ink`.
- `glass-thick`: nơi đọc chính; body, form, bảng, article.
- `glass-dark`: chữ `--site-contrast`; phụ dùng trắng 60–70%, không dùng `sage`.
- Không dùng chữ trắng trên kính sáng. Không dùng `sage` trên kính mỏng ngoài trời.

---

## 7. Shape, spacing & grid

### 7.1 Spacing

Base unit `4px`:

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64 · 80 · 96 · 128`

- Padding ngang: `20px` mobile, `32px` tablet, `64px` desktop.
- Khoảng cách section: `clamp(72px, 9vw, 144px)`.
- Padding trong glass card: `20px` mobile, `24–32px` desktop.
- Kính không cần padding lớn hơn content thường; khoảng thở đến từ layout, không từ blur.

### 7.2 Layout

- Max content width: `1320px`.
- Desktop: 12 cột, gutter `24px`. Tablet: 8 cột. Mobile: 4 cột.
- Hero và ảnh có thể full-bleed; nội dung vẫn trong container.
- Không dùng `100vh`; dùng `min-height: 100dvh`.
- Header kính floating: content phải có offset tương ứng (`pt` lớn hơn chiều cao header + margin).

### 7.3 Radius

| Thành phần | Radius |
|---|---:|
| Button, input | `14px` |
| Chip, badge | pill |
| Media, gallery item | `18px` |
| Card, panel | `24px` |
| Header bar, segmented control | `22px` |
| Sheet / dialog | `28px` |

Có thể dùng `corner-shape: superellipse(1.6)` như progressive enhancement; không bắt buộc, không
được làm vỡ layout nếu trình duyệt không hỗ trợ.

### 7.4 Border & shadow

- Viền kính: `1px solid var(--glass-border)`.
- Divider nội dung: `1px solid var(--site-line)`, không dùng viền kính cho divider.
- Shadow kính: `var(--glass-shadow)`; panel nổi: `var(--glass-shadow-deep)`.
- Không dùng shadow đen đậm, shadow màu, glow, hoặc viền phát sáng.
- Không dùng shadow cho từng hàng bảng.

---

## 8. Component recipes

> Class trong mục này là **hợp đồng thiết kế**. Khi implement, thêm utility vào
> `app/globals.css` trước, sau đó mới áp dụng. Không copy class vào JSX khi utility chưa tồn tại.

### 8.1 Header (storefront)

- Floating bar: `fixed`, cách mép `12px` desktop / `8px` mobile, cao `64px` mobile → `72px` desktop.
- Material: `glass-regular` khi header dùng chữ ink (mặc định) để giữ tương phản trên video sáng;
  chỉ dùng `glass-ultra` nếu header chuyển sang chữ sáng và có scrim. Không transition `backdrop-filter`.
- Radius: `22px`; max-width `1320px`; padding ngang `16–24px`.
- Trái: logo 36/40/48px + wordmark; không khung, không shadow quanh logo.
- Giữa: nav 5 mục; active dùng gạch chân 2px hoặc tint `glass-thin`; `aria-current="page"`.
- Phải: Zalo text link từ `2xl`, CTA “Đặt tour” dạng `glass-primary`.
- Chuyển material bằng class; **không transition `backdrop-filter`**. Chỉ transition
  `background-color`, `box-shadow`, `transform` trong 160–200ms.
- Trên hero tối, dùng tint tối hơn và chữ sáng; không dùng kính trắng đục trên video.

### 8.2 Mobile navigation

- Mở dạng **bottom sheet**, không phải full-screen trắng đục.
- Scrim: `bg-ink/45`, **không blur**.
- Sheet: `glass-thick`, radius trên `28px`, kéo lên từ đáy, có drag handle 36×4px.
- Item cao `52px`, chữ 17px; active có tint aqua và dot.
- Nút đóng 44×44px; đóng bằng Escape, click scrim, và khi chọn route.
- Padding đáy có `env(safe-area-inset-bottom)`.
- Khoá scroll body khi mở; trả lại overflow khi đóng.

### 8.3 Button

| Loại | Material | Quy tắc |
|---|---|---|
| Primary | `glass-primary` | Nền clay 90%, chữ `--site-contrast`, cao 48px, radius 14px |
| Secondary | Tint trắng + viền ink/20 | Chữ ink; không blur khi nằm trong card/header kính |
| Ghost | Không nền | Chỉ dùng trong form/dialog; hover tint nhẹ |
| Danger | Tint danger | Nền `danger/90`, chữ trắng; không dùng cho CTA chính |
| Disabled | Giữ material | Giảm opacity 45%, `cursor: not-allowed`; không đổi blur |

- Hover: sáng viền + `translateY(-1px)`; active: `scale(0.98)` hoặc dịch xuống 1px.
- Focus ring: 2px clay, offset 2px; trên kính tối dùng thêm vòng ngoài trắng.
- Không dùng pill cho CTA chính. Không dùng gradient trên nút.
- Mỗi khu vực chỉ một CTA primary.

### 8.4 Input / select / textarea

- Material: `glass-thick` hoặc nền `rgb(251 254 253 / .92)` + inset shadow, **không blur**.
- Cao `48px` (desktop) / `52px` (mobile); textarea tối thiểu `96px`.
- Label trên input, 13px/600, `--site-sage`.
- Placeholder 55% ink; không thay label.
- Focus: border clay + ring 2px clay/30 bên ngoài; không dùng glow.
- Error: border danger + text danger + `aria-invalid`; không chỉ dùng màu.
- Helper tối đa 2 dòng; không floating label.
- Input mobile dùng `font-size: 16px` để tránh zoom iOS.

### 8.5 Card & tour card

- Featured card: `glass-regular`; card trong danh sách dài: `glass-static`.
- Radius 24px; ảnh radius 18px; ảnh nằm trong card, không tràn viền.
- Chỉ một lớp kính. Footer giá dùng tint `white/10` + divider, **không** thêm `backdrop-filter`.
- Hover: `translateY(-2px)`, viền sáng hơn, shadow sâu hơn; không đổi blur.
- Trạng thái hết chỗ: text rõ + giảm nhẹ độ tương phản ảnh; không chỉ đổi màu.
- Không dùng badge “HOT/BEST SELLER” nếu dữ liệu không xác nhận.

### 8.6 Booking summary & sticky CTA

- Desktop: panel phải `glass-regular`, sticky `top` dưới header, radius 24px.
- Mobile: summary thu gọn trong disclosure `glass-thin`; CTA sticky đáy `glass-thin`.
- Sticky CTA: cao 64px + safe-area; shadow `shadow-glass-bar`; không che nội dung cuối trang.
- Tổng tiền read-only, `tabular-nums`, không cho sửa.
- Không đặt summary kính bên trong card kính khác.

### 8.7 Stepper / segmented control

- Container `glass-thin`, radius 22px, padding 4px.
- Segment active `glass-regular` hoặc tint clay; chữ ink; không dùng pill cho từng bước nếu
  làm mất khả năng đọc.
- Bước hoàn thành có check + nhãn chữ; không chỉ dùng màu.
- Mobile: cho phép cuộn ngang hoặc rút gọn còn “Bước 2/3 · Thông tin liên hệ”.

### 8.8 Dialog / modal / sheet

- Scrim `bg-ink/45`, không blur.
- Panel `glass-thick`, radius 28px, max-width 480–560px, padding 24–32px.
- Mobile: bottom sheet `glass-thick`, radius trên 28px, kéo được; nút xếp dọc.
- Focus trap, Escape để đóng, trả focus về trigger.
- Không dùng dialog cho form đặt tour chính.

### 8.9 Toast

- `glass-thin`, radius 16px, padding 12–16px, max-width 360px.
- Desktop: góc phải dưới; mobile: trên sticky CTA, có safe-area.
- Tự ẩn sau 4–6s; không shimmer, không rung.
- Lỗi quan trọng vẫn phải hiển thị inline trong form.

### 8.10 Table (admin)

- Container `glass-static` (không blur), radius 20px, `overflow-x-auto`.
- Header `bg-surface-warm/60`, chữ 12px/600 sage, cao 44px; sticky header không blur.
- Hàng cao 52px, divider `--site-line`, hover `white/40`.
- Số/tiền căn phải, `tabular-nums`; trạng thái căn trái.
- Chỉ mã đơn là link; cả hàng không click.
- `<th scope="col">`; bảng từ 7 cột phải cuộn ngang.
- Mobile: chuyển thành card `glass-static`, không render bảng.

### 8.11 Badge / chip trạng thái

- Nền tint semantic `15–20%`, viền `currentColor/20`, chữ semantic đậm.
- Luôn có text; không truyền đạt chỉ bằng màu.
- Không dùng blur cho chip.
- Nhãn trạng thái lấy từ `lib/booking/status-labels.ts`; không tự viết lại.

### 8.12 Media overlay

- Nút gallery, nút share, badge trên ảnh: `glass-ultra` hoặc `glass-dark`, chữ trắng.
- Luôn có scrim cục bộ phía sau chữ nếu ảnh sáng.
- Không đặt đoạn văn dài trên ảnh; chỉ label ngắn.
- Không dùng overlay kính cho toàn bộ ảnh.

### 8.13 Footer

- `glass-dark` hoặc static dark, border-top highlight.
- Chữ chính `--site-contrast`; phụ trắng 65%.
- Không CTA accent lớn; footer là kết thúc, không cạnh tranh booking.
- Zalo rõ nhưng không tạo cảm giác khẩn cấp.

---

## 9. Page blueprints

### 9.1 Trang chủ `/`

1. Ambient field + hero video/ảnh full-bleed.
2. Header `glass-regular` (chữ ink) để giữ tương phản trên video; chỉ dùng `glass-ultra` nếu chuyển header sang chữ sáng + scrim.
3. Hero chữ sáng trên scrim `ink/60–70`; CTA primary `glass-primary`.
4. Promise strip: một dải `glass-thin` hoặc divider mảnh, không 3 card bằng nhau.
5. Tour nổi bật: 1 card lớn `glass-regular` + 2 card phụ `glass-static`, bố cục lệch.
6. Hành trình: timeline trên nền content; mỗi chặng có thể là một `glass-thin` nhỏ, không bọc
   toàn bộ timeline trong một khối kính lớn.
7. Điểm đến: collage ảnh bất đối xứng; caption trên `glass-dark` nhỏ.
8. Ẩm thực: danh sách editorial 2 cột; ảnh xen kẽ; không grid 3 card.
9. Đánh giá: chỉ hiện khi có dữ liệu đã duyệt thật.
10. FAQ ngắn 4 câu, accordion `glass-thin`.
11. CTA cuối: dải ảnh lớn + panel `glass-dark` hoặc `glass-regular`; một CTA.
12. Footer.

### 9.2 Danh sách tour `/tours`

- Tiêu đề ngắn + mô tả 1–2 câu.
- Filter bar `glass-thin` trên desktop; drawer/sheet `glass-thick` trên mobile.
- Kết quả 2 cột so le; card ngang/dọc xen kẽ; không grid 3 cột đều.
- Card dùng `glass-static` nếu danh sách dài; chỉ card hover mới có thể nhận `glass-regular`.
- Empty state: panel `glass-thin`, nút xóa filter.
- Pagination rõ ràng; không infinite scroll im lặng.

### 9.3 Chi tiết tour `/tours/[slug]`

1. Breadcrumb trên nền trong.
2. Tiêu đề, thời lượng, tagline; gallery với overlay `glass-ultra`.
3. Cột trái: tổng quan, điểm nhấn, lịch trình, bao gồm/không bao gồm, chính sách, chuẩn bị.
   Mỗi nhóm là một `glass-thick` hoặc dùng divider; không bọc từng đoạn văn trong card.
4. Cột phải sticky: `glass-regular`, giá, chọn ngày, số chỗ, CTA.
5. Mobile: CTA sticky `glass-thin` + safe-area; không che footer.
6. Không thanh toán, không mã giảm giá, không giỏ hàng.

### 9.4 Đặt giữ chỗ `/booking`

1. **Chọn chuyến:** tour, ngày, số người lớn/trẻ em/em bé, tóm tắt chỗ.
2. **Thông tin liên hệ:** họ tên, SĐT bắt buộc; email, điểm đón, ghi chú tùy chọn.
3. **Xem lại:** khách, chuyến, bảng giá read-only, tổng tiền, chính sách, nút xác nhận.

- Wizard container `glass-regular`; stepper `glass-thin`; field `glass-thick`.
- Summary là panel riêng, không lồng trong wizard glass.
- Không yêu cầu tài khoản; không hiển thị `clientRequestId`.
- Disable nút khi gửi; giữ dữ liệu nếu lỗi.
- Em bé: “Miễn phí · vẫn tính chỗ”.
- Tổng tiền read-only; giá đổi phải báo rõ và yêu cầu xem lại.
- Thành công: mã đơn, nút copy, hạn giữ chỗ, hướng dẫn chờ xác nhận, link tra cứu.

### 9.5 Tra cứu / hủy đơn `/order-lookup`

- Form `glass-thick`: mã đơn + số điện thoại, cả hai bắt buộc.
- Kết quả: card `glass-regular`; trạng thái chip; tổng tiền; hạn giữ chỗ.
- “Hủy đơn” chỉ hiện khi đủ điều kiện; nếu không, giải thích ngắn.
- Dialog xác nhận `glass-thick`; lý do tùy chọn; trạng thái đang xử lý.
- Lỗi tra cứu dùng thông báo chung, không tiết lộ mã/SĐT có tồn tại.
- Không dùng success color cho đơn chưa xác nhận.

### 9.6 Trang nội dung

Áp dụng cho `/destinations`, `/cuisines`, `/posts`, `/contact`:

- Article body trên `glass-thick`, tối đa `68ch`; ảnh có thể full-bleed ra ngoài panel.
- Giữ nhịp editorial; không bọc mọi đoạn trong card.
- CTA đặt tour sau nội dung, không chen vào mọi đoạn.
- Bài viết có ngày cập nhật; tác giả/nhà điều hành nếu có dữ liệu thật.
- Form liên hệ `glass-thick`; Zalo/địa chỉ thật khi có.

### 9.7 404 / lỗi toàn trang

- Panel `glass-regular` giữa ambient; tiêu đề rõ, mô tả ngắn, CTA về tour.
- Không minh hoạ phức tạp; không dùng emoji.

---

## 10. Admin

### 10.1 Nguyên tắc

Admin là **công cụ làm việc**, không phải trang marketing.

- Mật độ cao; bảng thay card trên desktop; số liệu căn phải.
- Glass ở đây là vật liệu, không phải hiệu ứng: sidebar/top bar/dialog dùng kính; bảng và form
  dùng `glass-static`/`glass-thick` để đọc nhanh.
- Không ảnh, không minh hoạ, không gradient trang trí, không hero.
- Mỗi màn đúng một hành động chính; hành động nguy hiểm tách riêng.
- Trạng thái rỗng/lỗi/đang xử lý là một phần của thiết kế.

### 10.2 Layout

```
≥1024px                      <1024px
┌──────────┬──────────────┐  ┌──────────────────────┐
│ sidebar  │ content      │  │ top bar 56px         │
│ 248px    │ max 1200px   │  ├──────────────────────┤
│ sticky   │ padding 32   │  │ content              │
│ h-dvh    │              │  │ padding 16 → 24      │
└──────────┴──────────────┘  └──────────────────────┘
```

- Sidebar 248px `glass-dark-static` (không blur) để nhẹ máy; viền phải sáng mảnh.
- Nav 3 nhóm: Vận hành / Nội dung / Hệ thống; nhãn 10px uppercase trắng 60%.
- Nav item `min-h-11` (44px), radius 10px; active tint trắng 10% + thanh `bg-aqua` 3px
  (aqua đủ tương phản trên nền tối); `aria-current="page"`.
- Vùng nav `min-h-0 flex-1 overflow-y-auto`; footer admin cố định ngoài vùng cuộn.
- Mobile: top bar `glass-regular` (chữ ink) + drawer 300px `glass-dark-static`; Escape, nút X,
  tự đóng khi đổi route.
- Content: `max-w-[1200px]`, padding `px-4 py-6 sm:px-6 lg:px-8 lg:py-8`.
- Chỉ một vùng cuộn: document. Không đặt `overflow-y-auto` + `h-dvh` cho content.

### 10.3 Thành phần admin

| Thành phần | Material / quy tắc |
|---|---|
| Login card | `glass-regular`, max 420px, giữa ambient; không sidebar |
| Top bar mobile | `glass-dark` thin; nút 44px |
| KPI card | `glass-static`, radius 20px, số 32px tabular-nums |
| Bảng | Container `glass-static`; header `bg-surface-warm/60`; hàng không blur |
| Form | Field `glass-thick` hoặc nền 93%; label 12–13px |
| Dialog | `glass-thick`; scrim đặc; radius 28px |
| Status chip | Tint semantic, text bắt buộc, lấy từ `lib/booking/status-labels.ts` |
| Timeline trạng thái | Divider `--site-line`; chấm 7px; không glass từng item |

### 10.4 Quy tắc dữ liệu & hành vi

- Mọi số liệu đến từ query; không copy dữ liệu mẫu vào JSX.
- Không hiển thị dữ liệu không có trong schema: tàu, khoang, giờ trễ, mã khách hàng,
  trạng thái thanh toán, Zalo ZNS.
- Không hardcode mã đơn, tên khách, số tiền.
- Không tự viết lại câu lỗi của server.
- Chỉ hiện hành động hợp lệ theo trạng thái đơn; hủy bắt buộc nhập lý do.
- Audit log read-only; chỉ `owner` có `audit:read`; không form sửa/xoá.
- Media: upload Cloudinary (JPEG/PNG/WebP/AVIF ≤ 4 MB sau nén, resize ≤ 1920, WebP q78);
  không xoá ảnh đang dùng làm ảnh bìa; URL nội dung chỉ nhận `/images/…` hoặc Cloudinary.
- Không thêm mục nav cho route/service chưa có thật.
- Không thêm nút “demo”, “mô phỏng”, “xem trạng thái”.

### 10.5 Format

| Loại | Hàm | Kết quả |
|---|---|---|
| Tiền | `formatVndDisplay` | `8.380.000 ₫` |
| Ngày | `formatDateVN` | `05/11/2026` |
| Ngày + giờ | `formatDateTimeVN` | `05/11/2026 08:42` |
| Mã đơn | nguyên văn | `XMSN-2026-0187` |
| Số khách | số nguyên | `3` |

- Tiền căn phải, `tabular-nums`.
- Không tự nhân đơn giá × số khách nếu không giống `server/booking`; ưu tiên 4 số server đã lưu.
- `null`/rỗng hiển thị `—` màu sage.

---

## 11. Motion & interaction

- Spring mặc định: `cubic-bezier(0.22, 1, 0.36, 1)`, 280–360ms.
- Press: `scale(0.98)` hoặc dịch xuống 1px, 120ms.
- Header compact: 240–320ms; chỉ đổi chiều cao/background, không đổi blur.
- Bottom sheet: 380–440ms; scrim fade 200ms.
- Card hover: `translateY(-2px)`, 240ms; border sáng lên; không đổi blur.
- Ảnh hover: scale `1.02`, 500ms; chỉ transform.
- Section reveal: opacity + `translateY(16px)`, stagger 60ms; không mount toàn bộ cùng lúc.
- Typing H1 hero: giữ hành vi hiện tại; tắt hoàn toàn khi reduced motion.
- Không animate `backdrop-filter`, `filter`, `width`, `height`, `top`, `left`.
- Không shimmer vô hạn, không pulse, không parallax.
- `prefers-reduced-motion: reduce`: tắt stagger, typing, sheet spring; dùng fade ngắn hoặc hiện ngay.

---

## 12. Accessibility & fallback

### 12.1 Tương phản

- Body trên `glass-thick`: mục tiêu ≥ 7:1, tối thiểu 4.5:1.
- Metadata trên `glass-regular`: tối thiểu 4.5:1; không dùng `sage` quá nhạt.
- Chữ trên `glass-ultra`/`glass-thin`: chỉ label ngắn, tối thiểu 4.5:1; nếu không đạt, tăng
  opacity nền hoặc chuyển sang material dày hơn.
- Chữ trên ảnh: scrim tối thiểu 60% ink; kiểm tra frame sáng nhất của video.
- Không dùng màu làm tín hiệu duy nhất; chip luôn có text.

### 12.2 Bắt buộc

- Touch target tối thiểu 44×44px.
- Input mobile `font-size: 16px`.
- Focus ring hiển thị trên mọi nền: 2px clay + offset 2px; trên kính tối thêm vòng trắng.
- Dialog trap focus, đóng bằng Escape, trả focus.
- Form có label liên kết, `aria-invalid`, lỗi `aria-live`.
- Ảnh có alt text đúng địa danh; logo `alt=""` vì đã có wordmark.
- Không có horizontal scroll ở 375/390/768/1024/1280/1440.
- Sticky CTA có safe-area, không che nội dung cuối.
- Tôn trọng `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast`,
  `forced-colors`.

### 12.3 Fallback

- Không có `backdrop-filter`: nền gần đặc 97%, giữ border/highlight.
- Giảm trong suốt: bỏ blur, dùng surface đặc.
- Tăng tương phản: bỏ gradient highlight, viền đậm hơn.
- Forced colors: dùng `Canvas`/`CanvasText`, bỏ shadow/blur.
- `save-data` hoặc thiết bị yếu: có thể gắn class `glass-lite` để hạ blur và tắt live glass
  ở list dài.

---

## 13. Performance budget

- Tối đa **4 live-glass surface trong một viewport**; mục tiêu 2 (header + một panel).
- Không dùng `backdrop-filter` cho từng card trong list, từng hàng bảng, hoặc từng item nav.
- Danh sách > 6 item, bảng > 5 hàng: dùng `glass-static`.
- Không lồng `backdrop-filter` trong phần tử đã có blur.
- Không đặt blur trên phần tử đang `transform`/`opacity` animation.
- Scrim của dialog/sheet dùng nền đặc, không blur.
- Tránh ancestor `overflow: hidden` quanh header kính trên Safari; dùng `isolation: isolate`.
- Luôn có `-webkit-backdrop-filter` cho Safari.
- Blur mobile giảm còn `14–20px`; desktop tối đa `28px`.
- Không dùng `will-change: backdrop-filter`; chỉ `will-change: transform` trong animation ngắn.
- Kiểm tra FPS trên Android tầm trung và iOS Safari, không chỉ Chrome desktop.
- Fallback không blur phải đẹp và đọc tốt, không phải “trạng thái lỗi”.

---

## 14. Content & business accuracy

### 14.1 Giọng điệu

- Cụ thể, bình tĩnh, giàu hình ảnh nhưng không phóng đại.
- Tiếng Việt tự nhiên, có dấu; không trộn tiếng Anh không cần thiết.
- Ưu tiên động từ và địa danh thật: “Đi xuồng xuyên rừng tràm”, “Ăn sáng trên sông”,
  “Chạm mốc tọa độ Đất Mũi”.
- Tránh: “trải nghiệm tuyệt vời”, “thiên đường”, “hành trình đáng nhớ”, “nâng tầm”, “seamless”,
  “elevate”.

### 14.2 Dữ liệu mẫu

Dùng dữ liệu thật từ `prisma/seed.mjs`, không tự bịa:

- `XMSN-4N3D` — Sài Gòn – Cần Thơ – U Minh Hạ – Đất Mũi (4N3Đ), từ `4.190.000 ₫`.
- `XMSN-3N2D` — Sài Gòn – Cần Thơ – Đất Mũi (3N2Đ), từ `3.190.000 ₫`.
- `XMSN-2N1D` — Trải nghiệm U Minh Hạ (2N1Đ), từ `1.890.000 ₫`.
- Điểm đến: Chợ nổi Cái Răng, Vườn quốc gia U Minh Hạ, Mũi Cà Mau, Nhà công tử Bạc Liêu,
  Chùa Dơi, Cánh đồng quạt gió Bạc Liêu.
- Không tự tạo review, rating, số lượt khách, giải thưởng hoặc số Zalo.

### 14.3 Nghiệp vụ không được thiết kế sai

- Đây là **đặt giữ chỗ**, không phải mua vé online.
- Người lớn, trẻ em, em bé đều chiếm chỗ; em bé miễn phí.
- Giá và tổng tiền do server tính; UI không cho sửa.
- Đơn `new` giữ chỗ tối đa 24 giờ theo cấu hình; khách chờ xác nhận qua điện thoại/Zalo.
- Khách tự hủy khi còn ít nhất 3 ngày trước khởi hành.
- Tra cứu bắt buộc cả mã đơn và số điện thoại.
- Không hiển thị `lookupToken`, `clientRequestId`, `ipHash`, ID nội bộ hoặc audit log.
- Không đưa UI về trạng thái “đã thanh toán”.

---

## 15. Anti-patterns (banned)

- Không glassmorphism kiểu 2021: nền trắng đục, viền trắng dày, shadow tím, blur mọi card.
- Không glass lồng glass; không `backdrop-filter` bên trong phần tử đã blur.
- Không dùng blur cho toàn bộ trang, ảnh nền, hoặc từng hàng bảng.
- Không dùng gradient trên chữ, nút, badge, border; gradient chỉ ở ambient và highlight kính.
- Không dùng tím, xanh neon, hồng AI, glow màu.
- Không dùng hiệu ứng giọt nước, bong bóng, tia sáng chéo, noise mạnh.
- Không dùng chữ trắng trên kính sáng; không dùng body text trên `glass-ultra`.
- Không dùng chữ đè ảnh nếu không có scrim ≥ 60%.
- Không dùng 3 card bằng nhau cho feature/tour.
- Không dùng card cho mọi đoạn nội dung; ưu tiên border, khoảng trắng, nhịp editorial.
- Không dùng pill cho mọi button/badge.
- Không dùng spinner tròn; dùng skeleton.
- Không carousel tự động.
- Không “Scroll to explore”, mũi tên nhún, “Khám phá ngay” lặp lại.
- Không emoji trong UI, nội dung, alt text hoặc code.
- Không font Inter, Times New Roman, Georgia, Garamond, Palatino, SF Pro.
- Không pure black `#000000`.
- Không `height: 100vh`; dùng `min-height: 100dvh`.
- Không z-index tùy tiện; chỉ header, scrim, sheet/dialog, toast.
- Không bịa review, số liệu, giải thưởng, khách hàng tiêu biểu.
- Không dùng tên chung “Nguyễn Văn A”, “Công ty ABC” trong nội dung mẫu hiển thị.
- Không hiển thị nút thanh toán, ví điện tử, checkout.
- Không thêm theme toggle khi chưa có persistence/SSR chống flash.

---

## 16. Migration map

Không thay máy móc `bg-surface` thành blur. Phân loại theo vai trò trước:

| Hiện tại | Thay bằng | Ghi chú |
|---|---|---|
| `bg-canvas` toàn site | `.site-ambient` + content `relative z-10` | Nền gốc vẫn là canvas |
| `bg-surface` trên card featured | `glass-regular` | Card lớn, ít item |
| `bg-surface` trên list dài | `glass-static` | Không blur từng card |
| `bg-surface` trên form/input | nền thick 92% + inset shadow | Không blur |
| `bg-surface-warm` | tint `surface-warm/50` hoặc `glass-thin` | Header bảng, chip |
| `border-line` | giữ cho divider; `glass-border` cho cạnh kính | Không thay toàn bộ |
| `shadow-river-card` | `shadow-glass` | Mềm, rộng hơn |
| `shadow-river-panel` | `shadow-glass-deep` | Panel nổi |
| `shadow-river-dialog` | `shadow-glass-deep` | Dialog |
| `bg-ink` sidebar/footer | `glass-dark` (static cho sidebar) | Chữ contrast |
| `bg-clay` CTA | `glass-primary` | Nền clay 90% |
| `bg-clay-soft` | tint aqua hoặc `glass-thin` | Chọn nhẹ |
| Header fixed đục | floating `glass-ultra` → `glass-regular` | Offset lại layout |
| Mobile nav full-screen | bottom sheet `glass-thick` | Scrim đục |
| Bảng admin | container `glass-static` | Không blur hàng |
| Dialog | `glass-thick` + scrim đục | Không blur scrim |

### Thứ tự triển khai đề xuất

1. Thêm token + utility + ambient vào `globals.css`; kiểm tra fallback.
2. Header, mobile nav, footer.
3. Button, input, card, tour card.
4. Booking summary, stepper, sticky CTA, dialog, toast.
5. Admin shell, login, KPI, bảng, form.
6. Page-level ambient + QA hiệu năng/contrast.
7. Xoá dần class phẳng cũ; không để hai hệ token song song quá lâu.

### Definition of done cho một màn

- Đúng material theo vai trò, không phải “blur mọi thứ”.
- Không quá 4 live-glass surface/viewport.
- Có fallback không blur và reduced transparency.
- Không tràn ngang 375/390/768/1024/1280/1440.
- Focus ring rõ trên kính.
- Không có text nào dưới 4.5:1.
- Không có glass lồng glass.

---

## 17. Stitch prompt starter

Dùng cấu trúc sau cho từng màn hình:

```text
Use DESIGN.md as the single visual source of truth for Xuôi Miền Sông Nước.

Create the [TÊN MÀN HÌNH] at 1440px desktop and 390px mobile.
The audience is Vietnamese travelers booking a Mekong Delta tour from Ho Chi Minh City.
This is a reservation-hold flow, not an online payment flow.

Visual direction:
- Liquid Glass over an aqua river atmosphere; keep the existing Aqua Splash palette.
- Use Be Vietnam Pro only; Vietnamese copy with full diacritics.
- Materials: ultra-thin for header/badges over media, thin for filter/chips/toast,
  regular for featured cards and booking summary, thick for forms/tables/dialogs.
- Static glass (no backdrop blur) for long lists and table rows.
- Maximum 4 live-glass surfaces per viewport; no glass-on-glass.
- Ambient aqua radial washes are allowed; no purple, neon, gradient text or gradient buttons.
- Text over imagery only with an ink scrim of at least 60%.
- Keep editorial asymmetry; no three equal cards; no card for every paragraph.

Business constraints:
- Reservation hold, not payment; no checkout or payment UI.
- Adults, children and infants all occupy seats; infants are free.
- Prices and totals are read-only and come from the server.
- Lookup requires both order code and phone number.
- Do not invent reviews, ratings, customer counts, phone numbers or awards.
- Include loading, empty, validation, error and success states where relevant.

Generate [số màn hình] screens only. Preserve the same material language across all screens.
```

Thứ tự tạo đề xuất:

1. Trang chủ.
2. Chi tiết tour.
3. Đặt giữ chỗ 3 bước + trạng thái thành công.
4. Tra cứu và hủy đơn.
5. Danh sách tour.
6. Các trang nội dung.
7. Admin login → dashboard → orders → audit.

Sau khi trang chủ được duyệt, dùng chính trang chủ làm visual reference. Không tạo lại design system
ở mỗi lần generate.

---

## 18. Pre-flight checklist

### Material & hierarchy

- [ ] Đúng material theo vai trò (ultra/thin/regular/thick/dark/static).
- [ ] Không quá 4 live-glass surface/viewport.
- [ ] Không glass lồng glass; không blur trong list/bảng dài.
- [ ] Ambient có mặt để kính có nền; không dùng gradient trên component.
- [ ] Highlight cạnh trên + shadow mềm; không glow, không viền dày.

### Accessibility

- [ ] Body text ≥ 4.5:1; mục tiêu 7:1 trên thick.
- [ ] Không body text trên ultra-thin.
- [ ] Chữ trên ảnh có scrim ≥ 60%; kiểm tra frame sáng nhất.
- [ ] Focus ring rõ trên kính sáng và tối.
- [ ] Touch target ≥ 44px; input mobile 16px.
- [ ] Reduced motion, reduced transparency, contrast, forced-colors đã thử.
- [ ] Không dùng màu làm tín hiệu duy nhất.

### Layout

- [ ] 375/390/768/1024/1280/1440 không tràn ngang.
- [ ] Sticky header/CTA không che nội dung; có safe-area.
- [ ] Mobile bottom sheet đóng bằng Escape/scrim; khoá scroll đúng.
- [ ] Bảng chuyển card ở mobile; filter không làm layout nhảy.

### Nội dung & nghiệp vụ

- [ ] Tiếng Việt có dấu, không lorem ipsum.
- [ ] Giá/tổng tiền read-only.
- [ ] Tra cứu yêu cầu mã đơn + SĐT.
- [ ] Em bé ghi rõ miễn phí nhưng vẫn tính chỗ.
- [ ] Không có UI thanh toán/checkout.
- [ ] Không bịa review, rating, số Zalo, số liệu.
- [ ] Ảnh đúng địa danh, có alt text.

### Code hygiene

- [ ] Token/utility mới nằm trong `app/globals.css`, không hardcode màu rải rác.
- [ ] Không còn câu “Không glassmorphism” trong tài liệu/comment cũ.
- [ ] `npx tsc --noEmit && npm run lint && npm run build` pass.
- [ ] Fallback không blur được kiểm tra bằng DevTools hoặc trình duyệt cũ.
