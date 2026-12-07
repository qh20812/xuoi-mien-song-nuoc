import type { ImageAsset } from "@/lib/contracts/home";

export const heroMedia = {
  videoSrc: "/videos/hero-mua-5.mp4",
  poster: {
    src: "/videos/hero-mua-5-poster.webp",
    alt: "Cột cờ Đất Mũi nhìn qua rừng đước",
  } satisfies ImageAsset,
};

export const closingImage: ImageAsset = {
  src: "/images/47-du-khach-ghe-may-hoang-hon.webp",
  alt: "Đoàn khách trên ghe máy lúc hoàng hôn trên vùng nước Đất Mũi",
};
