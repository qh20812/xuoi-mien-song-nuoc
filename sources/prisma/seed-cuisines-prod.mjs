/**
 * Seed bộ món ăn Cà Mau lên production.
 *
 *   node scripts/with-db.mjs prod node prisma/seed-cuisines-prod.mjs --confirm=xuoi_mien_song_nuoc_db
 *
 * Chỉ upsert/xoá đúng bộ slug Cà Mau; không đụng các bảng khác.
 */
import { PrismaClient } from "@prisma/client";
import {
  CAMAU_CUISINES,
  LEGACY_CUISINE_SLUGS,
} from "./cuisines-camau.mjs";

process.loadEnvFile(".env");

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Thiếu DATABASE_URL");
  process.exit(1);
}

const database = decodeURIComponent(new URL(url).pathname.replace(/^\//, ""));
const confirm = process.argv.find((arg) => arg.startsWith("--confirm="))?.split("=")[1];
if (confirm !== database) {
  console.error(
    `Từ chối chạy. Cần: --confirm=${database} (đang trỏ ${database})`,
  );
  process.exit(1);
}

const prisma = new PrismaClient({ log: ["error"] });

try {
  console.log(`→ Seed ${CAMAU_CUISINES.length} món Cà Mau vào ${database}`);

  for (const cuisine of CAMAU_CUISINES) {
    const row = await prisma.cuisine.upsert({
      where: { slug: cuisine.slug },
      update: { ...cuisine },
      create: { ...cuisine },
    });

    if (cuisine.imageUrl) {
      const existing = await prisma.media.findFirst({
        where: { url: cuisine.imageUrl },
        select: { id: true },
      });

      if (existing) {
        await prisma.media.update({
          where: { id: existing.id },
          data: {
            title: cuisine.name,
            alt: cuisine.name,
            tags: ["am-thuc", "ca-mau"],
            sortOrder: 10 + row.sortOrder,
            isActive: true,
          },
        });
      } else {
        await prisma.media.create({
          data: {
            type: "image",
            url: cuisine.imageUrl,
            title: cuisine.name,
            alt: cuisine.name,
            tags: ["am-thuc", "ca-mau"],
            sortOrder: 10 + row.sortOrder,
            isActive: true,
          },
        });
      }
    }

    console.log(`  ✓ ${row.slug}`);
  }

  const removed = await prisma.cuisine.deleteMany({
    where: { slug: { in: LEGACY_CUISINE_SLUGS } },
  });
  if (removed.count > 0) {
    console.log(`  ✓ Xoá ${removed.count} món cũ khỏi DB`);
  }

  const tour = await prisma.tour.findUnique({
    where: { code: "XMSN-3N2D" },
    select: { id: true },
  });
  if (!tour) {
    throw new Error("Không tìm thấy tour XMSN-3N2D để gắn món ăn");
  }

  const cuisines = await prisma.cuisine.findMany({
    where: { slug: { in: CAMAU_CUISINES.map((c) => c.slug) } },
    select: { id: true },
  });

  await prisma.tourCuisine.deleteMany({ where: { tourId: tour.id } });
  await prisma.tourCuisine.createMany({
    data: cuisines.map((c) => ({ tourId: tour.id, cuisineId: c.id })),
  });

  console.log(`✓ Gắn ${cuisines.length} món với tour XMSN-3N2D`);
} catch (error) {
  console.error("✗ Seed lỗi:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
