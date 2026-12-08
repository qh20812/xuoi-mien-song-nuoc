/**
 * Xoá toàn bộ dữ liệu nghiệp vụ, giữ schema + migration + admin_users + settings.
 *
 *   node scripts/wipe-db.mjs <database_name> --yes
 *
 * Ví dụ production:
 *   node scripts/with-db.mjs prod node scripts/wipe-db.mjs xuoi_mien_song_nuoc_db --yes
 *
 * Script chỉ chạy khi tên DB truyền vào khớp database trong DATABASE_URL.
 * Không bao giờ xoá `_prisma_migrations`, `admin_users`, `settings`.
 */
import { readFileSync } from "node:fs";
import process from "node:process";
import { PrismaClient } from "@prisma/client";
import mysql from "mysql2/promise";

process.loadEnvFile(".env");

const expected = process.argv[2];
const confirmed = process.argv.includes("--yes");
const url = process.env.DATABASE_URL;

if (!url) {
  console.error("Thiếu DATABASE_URL");
  process.exit(1);
}

const database = decodeURIComponent(new URL(url).pathname.replace(/^\//, ""));
if (!expected || !confirmed || expected !== database) {
  console.error(
    `Từ chối xoá. Cần chạy: node scripts/wipe-db.mjs ${database} --yes`,
  );
  process.exit(1);
}

const prisma = new PrismaClient({ log: ["error"] });

/** Bảng con trước bảng cha để TRUNCATE không vướng FK. */
const TABLES = [
  "admin_audit_logs",
  "review_images",
  "reviews",
  "order_status_history",
  "order_passengers",
  "orders",
  "booking_sequences",
  "contact_messages",
  "tour_departures",
  "tour_itinerary_items",
  "tour_itinerary_days",
  "tour_destinations",
  "tour_cuisines",
  "media",
  "posts",
  "faqs",
  "tours",
  "destinations",
  "journey_legs",
  "cuisines",
];

/** Bảng phải còn dữ liệu để vẫn đăng nhập / giữ cấu hình. */
const KEEP = ["admin_users", "settings"];

try {
  console.log(`→ Wipe database ${database}`);
  console.log(`  giữ lại: ${KEEP.join(", ")}`);
  console.log(`  xoá: ${TABLES.length} bảng`);

  /**
   * TRUNCATE phải chạy trên cùng một connection với FOREIGN_KEY_CHECKS=0,
   * nếu không MySQL sẽ từ chối bảng đang được FK tham chiếu.
   */
  const parsed = new URL(url);
  const sslMode =
    parsed.searchParams.get("sslaccept") ??
    parsed.searchParams.get("ssl-mode") ??
    "strict";
  const connection = await mysql.createConnection({
    host: parsed.hostname,
    port: Number(parsed.port || 3306),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database,
    multipleStatements: true,
    ssl: {
      ca: readFileSync(process.env.DB_SSL_CA ?? "prisma/ca.pem"),
      rejectUnauthorized: !sslMode.includes("accept_invalid"),
    },
  });

  try {
    await connection.query("SET FOREIGN_KEY_CHECKS=0");
    for (const table of TABLES) {
      await connection.query(`TRUNCATE TABLE \`${table}\``);
      console.log(`  ✓ ${table}`);
    }
  } finally {
    await connection.query("SET FOREIGN_KEY_CHECKS=1");
    await connection.end();
  }

  const kept = await Promise.all([
    prisma.adminUser.count(),
    prisma.setting.count(),
  ]);
  console.log(
    `✓ Wipe xong. admin_users=${kept[0]}, settings=${kept[1]}`,
  );

  if (kept[0] === 0) {
    console.warn(
      "⚠ admin_users đang trống — sẽ không đăng nhập được /admin. Hãy tạo lại admin.",
    );
  }
  if (kept[1] === 0) {
    console.warn(
      "⚠ settings đang trống — booking sẽ dùng giá trị mặc định trong code.",
    );
  }

  const business = {
    tours: await prisma.tour.count(),
    departures: await prisma.tourDeparture.count(),
    orders: await prisma.order.count(),
    reviews: await prisma.review.count(),
    destinations: await prisma.destination.count(),
    cuisines: await prisma.cuisine.count(),
    posts: await prisma.post.count(),
    faqs: await prisma.faq.count(),
    media: await prisma.media.count(),
    contactMessages: await prisma.contactMessage.count(),
    auditLogs: await prisma.adminAuditLog.count(),
  };
  console.log("  còn lại:", business);
} catch (error) {
  console.error("✗ Wipe lỗi:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
