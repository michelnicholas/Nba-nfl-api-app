"use client";

import Image from "next/image";
import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
}

export default function SafeImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = "",
}: SafeImageProps) {
  const [error, setError] = useState(false);

  // Default images based on context
  const getDefaultImage = (src: string) => {
    if (src.includes("/nfl/")) {
      return "/placeholders/nfl-placeholder.svg";
    } else if (src.includes("/blog/")) {
      return "/placeholders/blog-placeholder.svg";
    } else if (src === "/nba-logo.png") {
      return "/placeholders/nba-placeholder.svg";
    } else if (src === "/default-avatar.png") {
      return "/placeholders/avatar-placeholder.svg";
    }
    return "/placeholders/default-placeholder.svg";
  };

  return (
    <Image
      src={error ? getDefaultImage(src) : src}
      alt={alt}
      width={width}
      height={height}
      fill={fill}
      className={className}
      onError={() => setError(true)}
    />
  );
}
