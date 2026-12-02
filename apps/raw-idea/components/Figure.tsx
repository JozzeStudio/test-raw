import Image from "next/image";
import type { OwnPhoto, Photo } from "@/content/media";

type FigureProps = {
  photo: Photo | OwnPhoto;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  drift?: boolean;
  caption?: boolean;
};

// A photograph filled into its box and captioned for what it is. Found photos are toned to the workshop grey;
// RAW Idea's own stay in colour.
export function Figure({
  photo,
  className = "aspect-[4/3]",
  imageClassName = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority,
  drift,
  caption = true,
}: FigureProps) {
  return (
    <figure className={`relative overflow-hidden bg-fg ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`${"own" in photo ? "" : "photo-tone"} object-cover ${drift ? "drift" : ""} ${imageClassName}`}
      />
      {caption && <Caption>{photo.caption}</Caption>}
    </figure>
  );
}

export function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full bg-fg/85 px-4 py-1.5 text-small text-surface">
      {children}
    </figcaption>
  );
}
