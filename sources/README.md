# Xuôi Miền Sông Nước

Website đặt tour **Sài Gòn – U Minh Hạ – Đất Mũi Cà Mau**: khách giữ chỗ trực tuyến
(không thanh toán online), tra cứu/huỷ đơn, xem tour – bài viết – FAQ – liên hệ; kèm
khu quản trị tối giản để xử lý đơn.

> Trạng thái: storefront, form đặt giữ chỗ, tra cứu/huỷ đơn, form liên hệ, mini admin và
> CRUD nội dung (tour, chuyến, điểm đến, bài viết, món ăn, FAQ, media, đánh giá) đều đã nối
> backend thật (MySQL). Không còn adapter mock nào ở phía khách.
> Tour public (`/tours`, `/tours/[slug]`), điểm đến, bài viết, món ăn và FAQ đọc từ MySQL qua
> `server/catalog/*` / `server/content/*` và cache theo tag; brand (`site.ts`) và media
> trang chủ vẫn là fixture.
>
> URL public dùng tiếng Anh (`/tours`, `/destinations`, `/cuisines`, `/posts`, `/contact`,
> `/booking`, `/order-lookup`, `/program`); label UI vẫn tiếng Việt. Khai báo tập trung ở
> `lib/routes.ts` — đổi route thì sửa file đó và thêm redirect trong `next.config.ts`.

## Công nghệ

| Thành phần | Lựa chọn |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components) |
| Ngôn ngữ | TypeScript |
| ORM / DB | Prisma 6.19 + MySQL 8 (Aiven) |
| Auth admin | JWT HS256 trong cookie httpOnly (`jose`) + `bcryptjs` |
| Validate | Zod 3 |
| Styling | Tailwind CSS 4 |

## Tính năng

**Khách hàng**

- Xem tour, lịch khởi hành, điểm đến, ẩm thực, bài viết, FAQ.
- Đặt tour dạng **giữ chỗ**: không thanh toán online, đơn ở trạng thái `new` và giữ
  chỗ tối đa **24 giờ** (cấu hình trong bảng `settings`).
- Tra cứu đơn bằng **mã đơn + số điện thoại**; huỷ đơn khi còn **≥ 3 ngày** trước
  khởi hành.
- Gửi liên hệ (bảng `contact_messages`).

**Quản trị**

- Đăng nhập `/admin/login`, bảo vệ toàn bộ `/admin` bằng `proxy.ts`.
- Tự đổi mật khẩu tại `/admin/account` (mọi vai trò). Đổi xong `tokenVersion` tăng,
  cookie bị xoá và phiên cũ mất hiệu lực — phải đăng nhập lại bằng mật khẩu mới.
- Nhật ký thao tác tại `/admin/audit` (chỉ chủ sở hữu): lọc theo đối tượng, hành động,
  người thực hiện và khoảng ngày; chỉ đọc, có phân trang. Cột “Chi tiết” hiển thị nhãn
  tiếng Việt, ảnh thu nhỏ, chuyển trạng thái `cũ → mới` và diff cấu hình; JSON gốc vẫn
  mở được ở cuối mỗi mục.
- Dashboard đếm đơn theo trạng thái, danh sách đơn (lọc trạng thái / tìm mã, SĐT, tên).
- Chi tiết đơn: khách, tour, hành khách, chi phí, lịch sử trạng thái.
- Thao tác: `pending` (đã liên hệ) → `confirm` (xác nhận, bỏ hạn giữ chỗ) →
  `complete`; huỷ đơn (admin được phép huỷ cả khi quá hạn).
- Mọi thao tác ghi `order_status_history` + `admin_audit_logs`.
- CRUD nội dung: tour + chuyến (`/admin/tours`), điểm đến (`/admin/destinations`), bài viết
  (`/admin/posts`), món ăn (`/admin/cuisines`), FAQ (`/admin/faqs`), hành trình
  (`/admin/journey`); lưu xong gọi `updateTag` để public thấy ngay. Draft/tắt `isActive`
  biến khỏi public. Khi bảng `journey_legs` trống, `/admin/journey` có nút nạp lại bộ
  chặng mẫu (4 chặng Cà Mau) của sơ đồ trang chủ.
- Tạo tour tại `/admin/tours/new` (có thể nhập luôn chuyến khởi hành đầu tiên; ngày về
  được gợi ý theo số ngày), xoá ở trang sửa tour. Chỉ xoá được tour chưa có chuyến,
  đơn hoặc đánh giá; tour đã bán nên chuyển sang **Lưu trữ**. Huỷ chuyến sẽ huỷ các đơn đang
  hoạt động, nhả chỗ và ghi audit.
- **Giá trẻ em là optional** khi tạo/sửa tour: để trống = `0` (miễn phí). Trẻ em vẫn chiếm
  1 chỗ; có thể override giá trẻ em riêng theo từng chuyến.
- Đánh giá đã duyệt hiện ở trang chủ và trang chi tiết tour; điểm trung bình được cập nhật
  khi duyệt/ẩn/xoá đánh giá.
- Thư viện ảnh `/admin/media`: tải ảnh thật lên Cloudinary (tự resize ≤1920 + WebP),
  hoặc thêm URL `/images/…`/Cloudinary; xoá ảnh đang dùng làm ảnh bìa bị chặn.
- Form điểm đến/món ăn/bài viết/tour dùng picker ảnh: xem trước, chọn thumbnail từ thư viện
  hoặc tải JPEG/PNG/WebP/AVIF ngay trong form; vẫn dán được `/images/…` hoặc URL Cloudinary.
  Ảnh upload luôn được chuyển WebP để tối ưu tốc độ.
- Giao diện theo `DESIGN.md` (chương Admin): sidebar 248px + drawer mobile, chip trạng thái theo token
  dự án; danh sách đơn có bảng ở `≥768` và card ở mobile; chi tiết đơn chỉ hiện hành động hợp
  lệ với trạng thái, huỷ bắt buộc nhập lý do.

## Cấu trúc chính

```
app/
  (site)/                storefront: tour, điểm đến, ẩm thực, kinh nghiệm, đặt tour…
  api/orders/…           đặt chỗ, tra cứu, huỷ (public)
  api/contact/           nhận lời nhắn liên hệ (public)
  api/reviews/           nhận đánh giá của khách (public)
  api/admin/…            login/logout/me, đơn hàng, upload media
  admin/login/           trang đăng nhập
  admin/(dashboard)/     dashboard, đơn hàng, tour/chuyến, nội dung, media, đánh giá, cấu hình, người dùng, nhật ký, tài khoản
components/
  admin/                 shell, sidebar (3 nhóm nav cuộn), drawer, page header, chip trạng thái, form CRUD nội dung, form đổi mật khẩu, form upload media
  reviews/               form khách gửi đánh giá (chỉ hiện với đơn completed)
lib/
  api/client.ts          fetch wrapper dùng chung (inject được baseUrl/fetchImpl)
  auth/                  JWT cookie, session, sanitize `next`
  booking/               submit / success / preview / validation (phía client)
  booking/status-labels.ts  nhãn 6 trạng thái, dùng chung admin + API
  content/               mapper thuần, cache tags, lựa chọn category/placement
  orders/client.ts       adapter tra cứu & huỷ đơn gọi API thật
  contact/client.ts      adapter gửi lời nhắn liên hệ
  reviews/client.ts      adapter gửi đánh giá
  fixtures/              brand và media trang chủ (nội dung domain đã sang DB)
  validation/            schema zod đầu vào API (order, contact, review)
  settings.ts            type + mặc định + hàm chuẩn hoá (thuần, không Prisma)
  time.ts                ngày/giờ theo múi giờ VN
  rate-limit.ts          rate limit trong bộ nhớ
server/
  errors.ts              AppError dùng chung cho mọi domain
  booking/               create / lookup / cancel / admin update + DTO
  catalog/               tour & chuyến khởi hành công khai (đọc từ MySQL)
  contact/               ghi contact_messages
  content/               query + admin CRUD + cache cho điểm đến/bài viết/món ăn/FAQ
  media/                 Cloudinary upload/resize + CRUD media + chặn xoá ảnh đang dùng
  reviews/               tạo đánh giá khách + service kiểm duyệt cho admin
  settings/              đọc bảng settings + ghép cấu hình site
  auth/authenticate.ts   xác thực admin dùng chung
prisma/
  schema.prisma          schema (22 model)
  migrations/            migration đã áp dụng
  seed.mjs               seed dữ liệu thật (idempotent)
scripts/
  with-db.mjs            chạy lệnh với DB dev / test / prod
  expire-holds.mts       job tự huỷ đơn giữ chỗ quá hạn (CLI)
  reconcile-seats.mts    job đối soát seats_taken (CLI)
  tests/                 integration tests
```

## Bắt đầu

```bash
cp .env.example .env      # điền DB, AUTH_SECRET, IP_HASH_SALT
npm install
npm run db:migrate:dev    # áp migration lên DB dev
npm run db:seed:dev       # seed dữ liệu dev (idempotent)
npm run dev:local         # http://localhost:3000, dùng DEV_DATABASE_URL
```

> `npm run dev` dùng `DATABASE_URL` — mặc định là **production**. Local dev nên dùng
> `npm run dev:local`. Nếu dev server đang trỏ production, app sẽ in cảnh báo
> `[db] Đang dùng database PRODUCTION ...`.

Kiểm tra:

```bash
npm run build
npm test
npx tsc --noEmit
npm run lint
```

## Biến môi trường

| Biến | Bắt buộc | Mô tả |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Chuỗi Prisma tới MySQL production |
| `DB_HOST` / `DB_PORT` / `DB_USER` / `DB_PASSWORD` / `DB_NAME` | ✅ | Dùng cho `npm run db:check` (verify CA) |
| `DB_SSL` / `DB_SSL_CA` | ✅ | Aiven yêu cầu TLS; CA ở `prisma/ca.pem` |
| `AUTH_SECRET` | ✅ | Khoá ký JWT admin, **≥ 32 ký tự** |
| `IP_HASH_SALT` | ✅ (khuyến nghị) | Muối băm IP khách; fallback `AUTH_SECRET` |
| `DEV_DATABASE_URL` | tuỳ chọn | DB dev cho `with-db.mjs` |
| `TEST_DATABASE_URL` | tuỳ chọn | DB test cho integration tests |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | tuỳ chọn | Tài khoản admin tạo lần đầu khi seed |
| `SEED_ALLOW_PROD` | tuỳ chọn | Cho phép seed khi `NODE_ENV=production` |
| `SEED_FORCE_SETTINGS` | tuỳ chọn | Ghi đè nhóm settings khi seed lại |
| `NEXT_BUILD_CPUS` | tuỳ chọn (build) | Số worker khi `next build`; Dockerfile mặc định `2` |
| `CLOUDINARY_URL` | ✅ cho upload ảnh | `cloudinary://key:secret@cloud_name`; thiếu thì `/admin/media` báo 503 |

Sinh khoá:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

## Môi trường dev / test / prod

Mặc định mọi lệnh Prisma/seed đọc `DATABASE_URL`. Để tránh sửa nhầm production,
dùng `scripts/with-db.mjs` — script nạp `.env` rồi ghi đè `DATABASE_URL` bằng
`DEV_DATABASE_URL` hoặc `TEST_DATABASE_URL`:

```bash
node scripts/with-db.mjs dev  npx prisma migrate deploy
node scripts/with-db.mjs dev  node prisma/seed.mjs
node scripts/with-db.mjs test npx prisma migrate deploy
node scripts/with-db.mjs test node prisma/seed.mjs
node scripts/with-db.mjs prod npx prisma migrate deploy
```

Hoặc dùng npm scripts:

```bash
npm run db:migrate:dev
npm run db:seed:dev
npm run db:verify:dev
npm run db:migrate:test
npm run db:seed:test
npm run db:verify:test
```

> `with-db.mjs` dựa trên đặc điểm `process.loadEnvFile()` **không ghi đè** biến đã có
> trong môi trường. Vì vậy biến do script gán luôn thắng giá trị trong `.env`.

## Scripts

| Lệnh | Việc |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js (`dev` dùng `DATABASE_URL` = production) |
| `npm run dev:local` | Next.js dev với `DEV_DATABASE_URL` (khuyến nghị cho local) |
| `npm run lint` | ESLint |
| `npm test` | Toàn bộ test (time, booking, admin, jobs) |
| `npm run test:booking` / `test:admin` / `test:jobs` | Test từng nhóm |
| `npm run db:check` | Kết nối MySQL + verify CA bằng `mysql2` |
| `npm run db:check:prisma` | Kiểm tra Prisma Client |
| `npm run db:migrate` | `prisma migrate dev` (chỉ dev) |
| `npm run db:deploy` | `prisma migrate deploy` |
| `npm run db:seed` | Seed (idempotent) |
| `npm run db:seed:journey` | Nạp 4 chặng hành trình mẫu khi bảng trống (dùng `DATABASE_URL`; thêm `node scripts/with-db.mjs dev\|test …` cho DB khác) |
| `npm run db:studio` | Prisma Studio |
| `npm run jobs:expire` | Huỷ đơn giữ chỗ quá hạn và nhả chỗ (chạy thật; thêm `-- --dry-run` để xem trước) |
| `npm run jobs:reconcile` | Đối soát chỗ (chỉ báo cáo; thêm `-- --fix` để sửa) |

## API

### Public

| Method | Đường dẫn | Ghi chú |
| --- | --- | --- |
| `POST` | `/api/orders` | Giữ chỗ. Rate limit 5 req / 10 phút / IP |
| `POST` | `/api/orders/lookup` | `{ code, phone }`. Lỗi chung khi không khớp. 15 req / 10 phút |
| `POST` | `/api/orders/cancel` | `{ code, phone, reason? }`. Chỉ khi còn ≥ 3 ngày |
| `POST` | `/api/contact` | `{ name, phone, email, subject, message }` → ghi `contact_messages`. 3 req / 10 phút / IP |
| `POST` | `/api/reviews` | `{ authorName, rating, comment, orderCode?, phone?, tourSlug? }` → `pending`. 3 req / 10 phút / IP |

`POST /api/orders` nhận:

```jsonc
{
  "departureId": 12,
  "contactName": "Nguyễn Văn A",
  "phone": "0901234567",
  "email": "a@example.com",          // optional
  "pickupPoint": "Quận 1",            // optional
  "customerNote": "…",                // optional
  "adults": 2,
  "children": 1,
  "infants": 0,
  "clientRequestId": "uuid-v4",       // idempotency key
  "passengers": [                     // optional, nếu gửi phải đủ số khách
    { "fullName": "…", "type": "adult", "birthYear": 1990, "note": "…" }
  ]
}
```

Giá **không** nhận từ client. Server đọc `tour_departures` + `tours` và snapshot
`unit_price_adult`, `unit_price_child`, `surcharge`, `total_amount` vào đơn.

### Admin (cần cookie `xmsn_admin`)

| Method | Đường dẫn | Ghi chú |
| --- | --- | --- |
| `POST` | `/api/admin/login` | `{ email, password }`; 8 lần / 15 phút / IP và / email |
| `POST` | `/api/admin/logout` | Xoá cookie |
| `GET` | `/api/admin/me` | Phiên hiện tại |
| `GET` | `/api/admin/orders?status=&q=&page=` | Danh sách + phân trang |
| `GET` | `/api/admin/orders/:id` | Chi tiết |
| `PATCH` | `/api/admin/orders/:id` | `{ action: "pending" \| "confirm" \| "complete" \| "cancel", reason? }` |

## Trạng thái đơn

```
new ──pending──▶ pending ──confirm──▶ confirmed ──complete──▶ completed
 │                  │                     │
 └──────cancel──────┴────────cancel───────┘─▶ cancelled
 │
 └──(quá 24h, job)──▶ expired
```

- Chỉ đơn `new` mới bị job tự huỷ khi quá hạn giữ chỗ. Đơn admin đã chuyển
  `pending`/`confirmed` **không** bị tự huỷ.
- `completed` và `cancelled` là trạng thái cuối.
- Huỷ đơn (khách hoặc admin) nhả chỗ: `seats_taken = GREATEST(seats_taken - n, 0)`.

## Nghiệp vụ quan trọng

- **Mọi khách đều chiếm chỗ**: `seats = adults + children + infants`. Em bé miễn phí
  nhưng vẫn tính chỗ.
- **Giữ chỗ nguyên tử**: một câu `UPDATE tour_departures SET seats_taken = seats_taken + n
  WHERE id = ? AND status = 'open' AND seats_taken + n <= capacity_total`; kiểm tra
  số dòng bị ảnh hưởng. Transaction `ReadCommitted`, timeout 20s, retry `P2034`.
- **Mã đơn** cấp trong cùng transaction qua `booking_sequences` +
  `LAST_INSERT_ID()` → `XMSN-YYYY-NNNN`.
- **Idempotency**: `orders.client_request_id` unique; gửi lại cùng
  `clientRequestId` trả về đơn cũ, không giữ thêm chỗ.
- **Hạn huỷ khách**: `departureDate - todayVN >= cancelCutoffDays` (mặc định 3).
  Admin được override.
- **Phụ thu lễ**: áp cho mỗi người lớn + trẻ em, không áp cho em bé.
- **Bảo vệ dữ liệu**: không lưu IP thô — chỉ `ip_hash`; tra cứu sai trả cùng một
  thông báo để tránh dò mã đơn.

## Job định kỳ

Job là CLI trong `scripts/` và cron route `/api/jobs/*` (xem mục Vercel bên dưới
cho lịch trên Vercel). Trên VPS dùng systemd timer (hoặc cron):

```ini
# /etc/systemd/system/xmsn-expire.service
[Unit]
Description=Xuoi Mien Song Nuoc - expire booking holds

[Service]
Type=oneshot
WorkingDirectory=/srv/xmsn
EnvironmentFile=/srv/xmsn/.env
ExecStart=/usr/bin/node --import tsx scripts/expire-holds.mts
```

```ini
# /etc/systemd/system/xmsn-expire.timer
[Unit]
Description=Run expire-holds every 5 minutes

[Timer]
OnBootSec=2min
OnUnitActiveSec=5min
Unit=xmsn-expire.service

[Install]
WantedBy=timers.target
```

```bash
systemctl daemon-reload
systemctl enable --now xmsn-expire.timer
```

Đối soát chỗ nên chạy 1 lần/ngày (báo cáo) và bật `--fix` khi cần:

```bash
node --import tsx scripts/reconcile-seats.mts
node --import tsx scripts/reconcile-seats.mts --fix
```

Với Docker: `docker compose exec -T app node --import tsx scripts/expire-holds.mts`.

## Triển khai (Vercel)

Vercel build từ GitHub, **Root Directory = `sources`** (repo root không có
`package.json`). Chọn Framework Next.js, Node **22.x**, region gần Aiven.

> **Function region:** Aiven hiện ở Singapore. `vercel.json` đặt
> `"regions": ["sin1"]` để Vercel Functions chạy cùng region với DB. Nếu để mặc
> định `iad1` (Washington D.C.), mỗi query phải đi Singapore ↔ US East và web sẽ
> rất chậm. Hobby chỉ được chọn **một** region; đổi ở `vercel.json` hoặc
> Dashboard → Settings → Functions → Function Regions.

| Biến | Build | Runtime | Ghi chú |
|---|:--:|:--:|---|
| `DATABASE_URL` | ✅ | ✅ | Build cần vì `generateStaticParams` đọc DB. Giữ `connection_limit=2&connect_timeout=20` |
| `AUTH_SECRET` | ✅ | ✅ | ≥ 32 ký tự, giá trị riêng cho production |
| `IP_HASH_SALT` | — | ✅ | Khác `AUTH_SECRET` |
| `CLOUDINARY_URL` | ✅ | ✅ | Build dùng dựng `images.remotePatterns`; runtime upload/xoá |
| `NEXT_PUBLIC_SITE_URL` | ✅ | ✅ | `https://<domain>` — dùng cho `metadataBase`/OG image |
| `CRON_SECRET` | — | ✅ | Bắt buộc cho `/api/jobs/*` (thiếu → 503) |

```bash
# Từ sources/, trước khi promote Production:
node scripts/with-db.mjs prod npx prisma migrate deploy
node scripts/with-db.mjs prod npx prisma migrate status   # phải "up to date"
```

Migration **không** tự chạy trong build — phải chạy tay (có backup) trước khi
deploy code mới, nếu không các cột mới sẽ ném `P2022`.

### Cron trên Vercel

- **Hobby**: tối đa 2 cron và **chỉ 1 lần/ngày**; lịch dày hơn (vd `*/5`) làm
  **deploy fail**. `vercel.json` vì vậy chỉ đặt 2 job daily làm lưới an toàn:
  - `reconcile-seats` — `0 20 * * *` (03:00 giờ VN)
  - `expire-holds` — `0 17 * * *` (00:00 giờ VN)
- Job hết hạn giữ chỗ 5 phút/lần chạy bằng **GitHub Actions**
  (`.github/workflows/expire-holds.yml`). Tạo 2 secret trong repo:
  `SITE_URL` (domain production) và `CRON_SECRET` (trùng biến trên Vercel).
- Pro thì có thể bỏ workflow và đổi `expire-holds` thành `*/5 * * * *`.

### Preview an toàn

1. **Settings → Deployment Protection → Vercel Authentication** (Standard
   Protection) để mọi Preview phải đăng nhập Vercel.
2. **Settings → Environment Variables**: chỉ tick **Production** cho
   `DATABASE_URL` (và nên cả `AUTH_SECRET`). Preview dùng DB riêng nếu cần; đừng
   trỏ Preview vào DB production.
3. `proxy.ts` đã chặn `/admin` khi `VERCEL_ENV=preview` (trả 404). Cần thử admin
   trên Preview thì đặt `ALLOW_ADMIN_ON_PREVIEW=1` **chỉ cho môi trường Preview**
   và chỉ khi Preview dùng DB riêng.

## Triển khai (VPS / Docker)

Repo có sẵn `Dockerfile` (multi-stage, `node:22-bookworm-slim`) và
`docker-compose.yml`. `Dockerfile` đặt `NEXT_BUILD_CPUS=2` cho builder để vừa RAM
trên VPS nhỏ; có thể tăng khi build:

```bash
docker compose build --build-arg NEXT_BUILD_CPUS=4
```

```bash
# 1. Chuẩn bị .env trên VPS (DATABASE_URL, AUTH_SECRET, IP_HASH_SALT…)

# 2. Build + chạy migration
docker compose build
docker compose run --rm migrate

# 3. Chạy app
docker compose up -d app

# 4. Job định kỳ (systemd timer gọi)
docker compose exec -T app node --import tsx scripts/expire-holds.mts
```

Lưu ý production:

- `AUTH_SECRET` phải mới và **≥ 32 ký tự**; không dùng giá trị mẫu.
- Cookie admin tự bật `Secure` khi `NODE_ENV=production` → chạy sau HTTPS
  (reverse proxy Caddy/Nginx + TLS).
- Trên Linux có thể đổi `sslaccept=accept_invalid_certs` thành `sslaccept=strict`
  để verify CA Aiven đầy đủ (`prisma/ca.pem`).
- Chạy `prisma migrate deploy` trước khi start phiên bản mới.

## Seed và an toàn dữ liệu

- Seed **idempotent**: chạy lại không nhân đôi tour/điểm đến/bài viết; không tạo
  đơn, không tạo review, không gán `seats_taken` giả.
- Admin chỉ được **tạo nếu email chưa tồn tại** — chạy lại seed **không reset mật
  khẩu**.
- Seed từ chối chạy khi `NODE_ENV=production`, trừ khi đặt `SEED_ALLOW_PROD=1`.
- Settings chỉ được ghi đè khi đặt `SEED_FORCE_SETTINGS=1`.
- Toạ độ lấy từ Wikidata/OpenStreetMap, khoảng cách từ OSRM, giá tham khảo từ site
  chính thức, ảnh từ Wikimedia Commons.

### Việc phải làm trước go-live

1. Đổi mật khẩu admin mặc định (`admin@xuoiemiensongnuoc.vn` / `Xmsn@2026`) — đăng nhập
   rồi vào `/admin/account`.
2. Thay Zalo placeholder trong bảng `settings`
   (`0900 000 000` / `0900000000`).
3. Đặt `AUTH_SECRET`, `IP_HASH_SALT` thật; bật HTTPS.
4. Job định kỳ: VPS dùng systemd timer; Vercel dùng `vercel.json` (daily) +
   GitHub Actions 5 phút/lần cho `expire-holds` (xem mục “Triển khai (Vercel)”).
5. Đặt `NEXT_PUBLIC_SITE_URL`, `CRON_SECRET` trên Vercel và bật Deployment
   Protection cho Preview.
6. Kiểm tra `nha-tho-tac-say` chưa có toạ độ (`lat/lng = null`) nếu hiển thị bản đồ.

## Ghi chú Next.js 16 (Cache Components)

`next.config.ts` bật `cacheComponents: true`. Vì vậy:

- Route handler **không được** khai báo `export const runtime` hoặc
  `export const dynamic` (build sẽ báo lỗi). GET handler cần dữ liệu request-time
  thì gọi `await connection()` từ `next/server`.
- Trang admin đọc `cookies()` / `searchParams`; đặt `export const instant = false`
  ở `app/admin/layout.tsx` để cho phép blocking khi điều hướng.
- Trang public đọc nội dung qua loader `"use cache"` + `cacheLife("max")` + `cacheTag`
  (`content:destinations|posts|cuisines|faqs|journey`). Server action admin gọi `updateTag` sau khi
  lưu để public thấy ngay.
- Sửa DB tay **không** tự invalidate cache: dùng admin UI, restart dev server, hoặc gọi
  revalidate. Nếu không, trang public có thể trả bản cũ tới khi cache hết hạn.
- Đừng khai báo `runtime`/`dynamic` trong route handler; build sẽ báo lỗi.

## Kiểm thử

```bash
npm test
```

- `scripts/tests/time.test.ts` — logic ngày giờ VN, hạn huỷ.
- `scripts/tests/booking.test.mts` — tạo đơn, idempotency, tranh chỗ đồng thời,
  tra cứu, huỷ, quá hạn.
- `scripts/tests/admin.test.mts` — JWT, đăng nhập (route handler thật), proxy guard,
  chuyển trạng thái, audit, rate limit.
- `scripts/tests/content-{destinations,posts,cuisines,faqs}.test.mts` — loader public,
  admin CRUD, audit và validation cho 4 domain nội dung.
- `scripts/tests/crud-matrix.test.mts` — ma trận CRUD toàn module: media (tags,
  loại/URL, chặn xoá ảnh đang dùng), đánh giá, hộp thư, tài khoản, đơn và chuyến
  (các nhánh 404, idempotent, trùng ngày/sức chứa).
- `scripts/tests/public-tours.test.mts` — tour public đọc MySQL: list/detail/gallery/
  lịch trình/SEO, chỉ trả tour published.
- `scripts/tests/tour-crud.test.mts` — tạo/xoá tour admin, audit và chặn xoá khi còn
  chuyến/đơn/đánh giá.
- `scripts/tests/reviews-public.test.mts` — đánh giá approved hiện public và điểm
  trung bình cập nhật khi duyệt/ẩn/xoá.
- `scripts/tests/departure-cancel.test.mts` — huỷ chuyến huỷ đơn active, nhả chỗ,
  idempotent.
- `scripts/tests/jobs.test.mjs` — `expire-holds`, `reconcile-seats`.
- `npm run test:unit` chạy suite thuần không cần DB; `npm run test:coverage` chạy toàn bộ
  và áp ngưỡng coverage.

Test dùng `TEST_DATABASE_URL`; mỗi file chạy trong process riêng của Node test
runner.

## Ghi chú vận hành

- Rate limit lưu **trong bộ nhớ** — phù hợp 1 instance. Nếu chạy nhiều instance,
  thay bằng Redis.
- `settings.booking` điều khiển `minDaysAhead`, `maxGuestsPerOrder`, `holdHours`,
  `cancelCutoffDays`; giá trị ngoài khoảng sẽ bị kẹp về mặc định an toàn.
- `package.json#prisma` đã deprecated ở Prisma 6; trước khi lên Prisma 7 cần chuyển
  sang `prisma.config.ts`.
