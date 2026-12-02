"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Photo } from "@/content/media";

type CrossfadeProps = {
  photos: Photo[];
  priority?: boolean;
  sizes?: string;
  className?: string;
};

// The signature move: the photograph changes slowly, like light shifting in a hall.
// Holds each picture for 5.5s and fades over 1.6s. Stops when the tab is hidden or motion is reduced.
export function Crossfade({ photos, priority, sizes = "50vw", className = "" }: CrossfadeProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      timer = setInterval(() => setIndex((current) => (current + 1) % photos.length), 5500);
    };
    const onVisibility = () => {
      clearInterval(timer);
      if (!document.hidden) start();
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [photos.length]);

  const current = photos[index];

  return (
    <figure className={`relative overflow-hidden bg-fg ${className}`}>
      {photos.map((photo, photoIndex) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photoIndex === index ? photo.alt : ""}
          aria-hidden={photoIndex !== index}
          fill
          sizes={sizes}
          priority={priority && photoIndex === 0}
          className={`photo-tone object-cover transition-opacity duration-[1600ms] ease-in-out ${
            photoIndex === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <figcaption
        className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-full bg-fg/85 px-4 py-1.5 text-small text-surface"
        aria-live="polite"
      >
        {current.caption}
      </figcaption>
    </figure>
  );
}
