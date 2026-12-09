import type { NextConfig } from "next";

// Cho phép giảm số worker khi build trong container ít RAM (Docker/VPS).
// Local không đặt biến này thì Next dùng mặc định theo số CPU.
const buildCpus = Number(process.env.NEXT_BUILD_CPUS);

/**
 * D10.4 mở lại `remotePatterns` **hẹp** cho Cloudinary. Ưu tiên pathname theo đúng
 * cloud_name trong `CLOUDINARY_URL`; nếu lúc build thiếu env thì fallback `/**` trên
 * cùng host để ảnh vẫn render (validator runtime vẫn chặn host khác).
 */
function cloudinaryCloudName(): string | null {
  const url = process.env.CLOUDINARY_URL;
  if (!url) return null;

  try {
    return new URL(url).hostname || null;
  } catch {
    return null;
  }
}

const cloudName = cloudinaryCloudName();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // SDK/native binary không bundle vào server chunk.
  serverExternalPackages: ["cloudinary", "sharp"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: cloudName ? `/${cloudName}/image/upload/**` : "/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
    ],
  },
  /**
   * Route public đã đổi từ tiếng Việt (và `/tour`) sang tiếng Anh. Giữ redirect vĩnh viễn
   * để link đã chia sẻ/Zalo/Google index vẫn vào đúng trang. Query string được Next giữ
   * nguyên, nên `/dat-tour?tour=...` vẫn khôi phục đúng lựa chọn ở `/booking`.
   */
  async redirects() {
    return [
      { source: "/tour", destination: "/tours", permanent: true },
      { source: "/tour/:slug", destination: "/tours/:slug", permanent: true },
      { source: "/diem-den", destination: "/destinations", permanent: true },
      { source: "/diem-den/:slug", destination: "/destinations/:slug", permanent: true },
      { source: "/am-thuc", destination: "/cuisines", permanent: true },
      { source: "/am-thuc/:slug", destination: "/cuisines/:slug", permanent: true },
      { source: "/kinh-nghiem", destination: "/posts", permanent: true },
      { source: "/kinh-nghiem/:slug", destination: "/posts/:slug", permanent: true },
      { source: "/lien-he", destination: "/contact", permanent: true },
      { source: "/dat-tour", destination: "/booking", permanent: true },
      { source: "/tra-cuu-don", destination: "/order-lookup", permanent: true },
      { source: "/gioi-thieu-chuong-trinh", destination: "/program", permanent: true },
    ];
  },
  experimental: {
    agentUpgrade: "security",
    ...(Number.isInteger(buildCpus) && buildCpus > 0 ? { cpus: buildCpus } : {}),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
