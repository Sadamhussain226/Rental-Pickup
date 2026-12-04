import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ImageAspectRatio = "16/10" | "16/9" | "4/3" | "square";

const ASPECT_CLASSES: Record<ImageAspectRatio, string> = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  square: "aspect-square",
};

interface ImageContainerProps {
  src: string;
  alt: string;
  sizes: string;
  aspectRatio?: ImageAspectRatio;
  priority?: boolean;
  loading?: "eager" | "lazy";
  hoverZoom?: boolean;
  overlay?: ReactNode;
  className?: string;
  imageClassName?: string;
}

/**
 * Standardized responsive media frame keeping consistent card & section image ratios.
 */
export function ImageContainer({
  src,
  alt,
  sizes,
  aspectRatio = "16/10",
  priority = false,
  loading,
  hoverZoom = false,
  overlay,
  className,
  imageClassName,
}: ImageContainerProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-light-bg",
        ASPECT_CLASSES[aspectRatio],
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : loading}
        className={cn(
          "object-cover transition-transform duration-300",
          hoverZoom && "group-hover:scale-105",
          imageClassName
        )}
      />
      {overlay}
    </div>
  );
}
