"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ImageAsset } from "@/lib/contracts/home";
import { cn } from "@/lib/utils";

type HeroVideoProps = {
  videoSrc: string;
  poster: ImageAsset;
};

type NetworkInformation = {
  saveData?: boolean;
};

export function HeroVideo({ videoSrc, poster }: HeroVideoProps) {
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: NetworkInformation }
    ).connection;

    const update = () => {
      setEnabled(!motion.matches && !connection?.saveData);
    };

    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden bg-canvas"
    >
      <Image
        src={poster.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="scale-[1.02] object-cover blur-[2px]"
      />

      {enabled ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster.src}
          disablePictureInPicture
          tabIndex={-1}
          onCanPlay={() => setPlaying(true)}
          className={cn(
            "absolute inset-0 size-full scale-[1.02] object-cover blur-[2px] transition-opacity duration-700",
            playing ? "opacity-100" : "opacity-0",
          )}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : null}

      <div className="absolute inset-0 bg-ink/65" />
    </div>
  );
}
