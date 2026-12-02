import Image from "next/image";
import { productImage } from "@/content/catalog";

// A product photo filling its box, encoded at quality 90 (75 left visible banding in the large tiles).
// The photos are landscape (about 16:9), so in a square or tall box object-cover draws them wider than the
// box: callers' `sizes` must describe that drawn width, not the box width, or the browser picks a file too small. Per-picture framing lives here: desk1.png carries another brand's mark in
// its bottom-right corner, so it is framed to keep that corner out of view until a clean picture replaces it.
const framing: Record<string, string> = {
  "desk1.webp": "object-[25%_35%] scale-[1.14] origin-[0%_0%]",
};

export function ProductPhoto({
  file,
  alt,
  sizes = "(min-width: 768px) 25vw, 50vw",
  priority = false,
  className = "",
}: {
  file: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={productImage(file)}
      alt={alt}
      fill
      sizes={sizes}
      quality={90}
      priority={priority}
      className={`object-cover ${framing[file] ?? ""} ${className}`}
    />
  );
}
