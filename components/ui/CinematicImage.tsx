"use client";

import Image from "next/image";
import { useState } from "react";

interface CinematicImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
}

export function CinematicImage({
  src,
  alt,
  sizes,
  className = "",
  priority = false,
  objectPosition = "50% 50%",
}: CinematicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="image-fallback" role="img" aria-label={alt}>
        <span>W$</span>
        <small>{document.documentElement.lang === "ru" ? "АРХИВНЫЙ КАДР НЕДОСТУПЕН" : "ARCHIVE FRAME UNAVAILABLE"}</small>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      className={`cinematic-image ${className}`}
      style={{ objectPosition }}
      onError={() => setFailed(true)}
    />
  );
}
