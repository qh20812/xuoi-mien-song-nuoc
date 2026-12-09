/**
 * Seed bộ điểm đến Cà Mau lên production.
 *
 *   node scripts/with-db.mjs prod node prisma/seed-destinations-prod.mjs --confirm=xuoi_mien_song_nuoc_db
 *
 * Chỉ upsert/xoá đúng bộ slug điểm đến Cà Mau; không đụng các bảng khác.
 */
import { PrismaClient } from "@prisma/client";
import {
  CAMAU_DESTINATIONS,
  LEGACY_DESTINATION_SLUGS,
} from "./destinations-camau.mjs";

process.loadEnvFile(".env");

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Thiếu DATABASE_URL");
  process.exit(1);
}

const database = decodeURIComponent(new URL(url).pathname.replace(/^\//, ""));
const confirm = process.argv
  .find((arg) => arg.startsWith("--confirm="))
  ?.split("=")[1];
if (confirm !== database) {
  console.error(`Từ chối chạy. Cần: --confirm=${database} (đang trỏ ${database})`);
  process.exit(1);
}

const prisma = new PrismaClient({ log: ["error"] });

try {
  console.log(
    `→ Seed ${CAMAU_DESTINATIONS.length} điểm đến Cà Mau vào ${database}`,
  );

  for (const destination of CAMAU_DESTINATIONS) {
    const row = await prisma.destination.upsert({
      where: { slug: destination.slug },
      update: { ...destination },
      create: { ...destination },
    });

    if (destination.coverImageUrl) {
      const existing = await prisma.media.findFirst({
        where: { url: destination.coverImageUrl },
        select: { id: true },
      });

      const data = {
        title: destination.name,
        alt: `${destination.name} - điểm đến Cà Mau`,
        tags: ["diem-den", "ca-mau"],
        sortOrder: 30 + row.sortOrder,
        isActive: true,
      };

      if (existing) {
        await prisma.media.update({ where: { id: existing.id }, data });
      } else {
        await prisma.media.create({
          data: { type: "image", url: destination.coverImageUrl, ...data },
        });
      }
    }

    console.log(`  ✓ ${row.slug}`);
  }

  const removed = await prisma.destination.deleteMany({
    where: { slug: { in: LEGACY_DESTINATION_SLUGS } },
  });
  if (removed.count > 0) {
    console.log(`  ✓ Xoá ${removed.count} điểm đến cũ khỏi DB`);
  }

  const tour = await prisma.tour.findUnique({
    where: { code: "XMSN-3N2D" },
    select: { id: true },
  });
  if (!tour) {
    throw new Error("Không tìm thấy tour XMSN-3N2D để gắn điểm đến");
  }

  const destinations = await prisma.destination.findMany({
    where: { slug: { in: CAMAU_DESTINATIONS.map((d) => d.slug) } },
    select: { id: true, slug: true },
  });

  await prisma.tourDestination.deleteMany({ where: { tourId: tour.id } });
  await prisma.tourDestination.createMany({
    data: CAMAU_DESTINATIONS.map((destination, index) => {
      const match = destinations.find((d) => d.slug === destination.slug);
      if (!match) throw new Error(`Thiếu điểm đến ${destination.slug}`);
      return { tourId: tour.id, destinationId: match.id, sortOrder: index };
    }),
  });

  console.log(`✓ Gắn ${destinations.length} điểm đến với tour XMSN-3N2D`);
} catch (error) {
  console.error("✗ Seed lỗi:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
