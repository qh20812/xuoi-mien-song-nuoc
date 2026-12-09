/**
 * Tải ảnh điểm đến từ Wikimedia Commons rồi chuẩn hoá về WebP.
 *
 *   node scripts/fetch-destination-images.mjs
 *
 * Nguồn/giấy phép ghi ở public/images/CREDITS.md.
 * Ảnh điểm đến lấy từ bộ ảnh chuyến đi có sẵn trong public/images (không tải lại).
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "public/images/diem-den";
const USER_AGENT = "xuoi-mien-song-nuoc/1.0 (destination image fetcher)";

const IMAGES = [
  {
    file: "dat-mui.webp",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Mui_Ca_Mau_005.JPG/1280px-Mui_Ca_Mau_005.JPG",
  },
  {
    file: "vqg-mui-ca-mau.webp",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mudflats_in_Dat_Mui.jpg/1280px-Mudflats_in_Dat_Mui.jpg",
  },
];

await mkdir(OUT_DIR, { recursive: true });

for (const image of IMAGES) {
  const response = await fetch(image.url, {
    headers: { "user-agent": USER_AGENT },
  });
  if (!response.ok) {
    throw new Error(`${image.file}: HTTP ${response.status}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const target = path.join(OUT_DIR, image.file);

  await sharp(buffer)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toFile(target);

  const meta = await sharp(target).metadata();
  console.log(`✓ ${target} (${meta.width}x${meta.height})`);
}
