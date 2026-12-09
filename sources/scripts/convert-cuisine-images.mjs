/**
 * Chuyển ảnh món ăn do chủ dự án cung cấp (JPG) sang WebP và lưu bản gốc.
 *
 *   node scripts/convert-cuisine-images.mjs
 *
 * - Đọc ảnh trong public/images/am-thuc/*.jpg
 * - Resize cạnh dài ≤1600, WebP q80, strip EXIF
 * - Ghi public/images/am-thuc/<slug>.webp
 * - Chuyển ảnh gốc sang assets/images-originals/am-thuc/
 */
import { mkdir, rename, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = "public/images/am-thuc";
const ORIGINALS_DIR = "assets/images-originals/am-thuc";

/** Ảnh gốc -> tên file WebP đích (theo slug món ăn). */
const IMAGES = [
  { source: "ca-loc-nuong.jpg", target: "ca-loc-nuong.webp" },
  { source: "cua-bien-ca-mau.jpg", target: "cua-ca-mau.webp" },
  { source: "vot-nuong-mo-hanh.jpg", target: "hau-nuong-mo-hanh.webp" },
  { source: "lau-mam.jpg", target: "lau-mam.webp" },
  { source: "ca-thoi-loi-nuong.jpg", target: "ca-thoi-loi-nuong.webp" },
  { source: "oc-len-xao-chuoi.jpg", target: "oc-len-xao-dua.webp" },
  { source: "cum-num.jpg", target: "cum-num.webp" },
  { source: "ga-ham-xa.jpg", target: "ga-ham-xa.webp" },
  { source: "lau-ca-duoi.jpg", target: "lau-ca-duoi.webp" },
  { source: "ca-ro-kho-to.jpg", target: "ca-ro-kho-to.webp" },
];

await mkdir(ORIGINALS_DIR, { recursive: true });

for (const image of IMAGES) {
  const sourcePath = path.join(PUBLIC_DIR, image.source);
  const targetPath = path.join(PUBLIC_DIR, image.target);

  await sharp(sourcePath)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toFile(targetPath);

  const meta = await sharp(targetPath).metadata();
  const size = await stat(targetPath);

  await rename(sourcePath, path.join(ORIGINALS_DIR, image.source));

  console.log(
    `✓ ${image.source} → ${image.target} (${meta.width}x${meta.height}, ${(size.size / 1024).toFixed(0)} KB)`,
  );
}
