/**
 * Tải 3 ảnh món ăn Cà Mau từ Wikimedia Commons, resize ≤1920 và chuyển WebP.
 *
 *   node scripts/fetch-cuisine-images.mjs
 *
 * Nguồn/giấy phép ghi ở public/images/CREDITS.md.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const OUT_DIR = "public/images/am-thuc";
const USER_AGENT = "xuoi-mien-song-nuoc/1.0 (cuisine image fetcher)";

const IMAGES = [
  {
    file: "ca-loc-nuong.webp",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/C%C3%A1_l%C3%B3c_n%C6%B0%E1%BB%9Bng_trui.JPG/1280px-C%C3%A1_l%C3%B3c_n%C6%B0%E1%BB%9Bng_trui.JPG",
  },
  {
    file: "cua-ca-mau.webp",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/M%C3%B3n_cua_C%C3%A0_Mau_%E1%BB%9F_nh%C3%A0_ng30th7n2023_%281%29.jpg/1280px-M%C3%B3n_cua_C%C3%A0_Mau_%E1%BB%9F_nh%C3%A0_ng30th7n2023_%281%29.jpg",
  },
  {
    file: "ca-ro-kho-to.webp",
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/C%C3%A1_kho_t%E1%BB%99.JPG/1280px-C%C3%A1_kho_t%E1%BB%99.JPG",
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
  const out = `${OUT_DIR}/${image.file}`;
  await sharp(buffer)
    .rotate()
    .resize({
      width: 1920,
      height: 1920,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 78 })
    .toFile(out);

  console.log(`✓ ${out}`);
}
