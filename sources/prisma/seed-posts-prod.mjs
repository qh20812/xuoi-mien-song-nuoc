/**
 * Seed bộ bài viết "Kinh nghiệm" lên production.
 *
 *   node scripts/with-db.mjs prod node prisma/seed-posts-prod.mjs --confirm=xuoi_mien_song_nuoc_db
 *
 * Chỉ upsert đúng bộ slug bài viết và media ảnh bìa; không đụng bảng khác.
 */
import { PrismaClient } from "@prisma/client";
import { CAMAU_POSTS, CAMAU_POST_MEDIA } from "./posts-camau.mjs";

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
  console.log(`→ Seed ${CAMAU_POSTS.length} bài viết vào ${database}`);

  const tourCodes = Array.from(
    new Set(CAMAU_POSTS.flatMap((post) => post.relatedTourCodes)),
  );
  const tours = await prisma.tour.findMany({
    where: { code: { in: tourCodes }, status: "published" },
    select: { code: true },
  });
  const publishedCodes = new Set(tours.map((tour) => tour.code));
  const missing = tourCodes.filter((code) => !publishedCodes.has(code));
  if (missing.length > 0) {
    throw new Error(
      `Bài viết tham chiếu tour chưa publish hoặc không tồn tại: ${missing.join(", ")}`,
    );
  }

  for (const [index, item] of CAMAU_POST_MEDIA.entries()) {
    const existing = await prisma.media.findFirst({
      where: { url: item.url },
      select: { id: true },
    });

    const data = {
      title: item.title,
      alt: item.alt,
      tags: ["kinh-nghiem", "ca-mau"],
      sortOrder: 50 + index,
      isActive: true,
    };

    if (existing) {
      await prisma.media.update({ where: { id: existing.id }, data });
    } else {
      await prisma.media.create({
        data: { type: "image", url: item.url, ...data },
      });
    }
  }

  for (const [index, post] of CAMAU_POSTS.entries()) {
    const row = await prisma.post.upsert({
      where: { slug: post.slug },
      update: { ...post, status: "published" },
      create: { ...post, status: "published" },
    });

    if (post.coverImageUrl) {
      const existing = await prisma.media.findFirst({
        where: { url: post.coverImageUrl },
        select: { id: true },
      });

      const data = {
        title: post.title,
        alt: `${post.title} - kinh nghiệm du lịch Cà Mau`,
        tags: ["kinh-nghiem", "ca-mau"],
        sortOrder: 50 + index,
        isActive: true,
      };

      if (existing) {
        await prisma.media.update({ where: { id: existing.id }, data });
      } else {
        await prisma.media.create({
          data: { type: "image", url: post.coverImageUrl, ...data },
        });
      }
    }

    console.log(`  ✓ ${row.slug}`);
  }

  console.log(`✓ Đã seed ${CAMAU_POSTS.length} bài viết (published)`);
} catch (error) {
  console.error("✗ Seed lỗi:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
