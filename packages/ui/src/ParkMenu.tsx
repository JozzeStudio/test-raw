"use client";

import { useEffect, useRef } from "react";
import { sites, type SiteId } from "./sites";

// Set only when an app is built under a sub-path (the GitHub Pages preview); empty everywhere else.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type ParkMenuProps = {
  current: SiteId;
  className?: string;
};

/*
  "RAW World": the same button in the corner of all three headers. It drops down the three worlds,
  each with its logo, name and line.
  - Logos are served by each app from public/media/park/<site id>.png, with a shape mask beside it
    (<site id>-mask.png). Every app keeps its own copy, because apps never share files.
  - Hover a world and its logo turns into a silhouette: the colour logo fades out and its shape is
    filled with the panel's text colour.
  - The button takes the header's own text colour; the panel takes --raw-park-bg / --raw-park-fg from the app.
  - Built on <details>, so it opens without script. Script closes it on Escape, an outside click or a choice.
*/
export function ParkMenu({ current, className = "" }: ParkMenuProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const close = () => menu.removeAttribute("open");
    const onPointer = (event: PointerEvent) => {
      if (!menu.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.open) {
        close();
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className={`group relative ${className}`}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border-2 border-current px-4 text-sm font-semibold whitespace-nowrap select-none [&::-webkit-details-marker]:hidden">
        RAW World
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="size-3 transition-transform duration-200 group-open:rotate-180"
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </summary>
      <nav
        aria-label="RAW worlds"
        className="absolute top-[calc(100%+10px)] right-0 z-50 w-[min(23rem,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-(--raw-park-bg) p-2 text-(--raw-park-fg) shadow-2xl"
      >
        <ul>
          {sites.map((site) => {
            const here = site.id === current;
            const mask = `url(${base}/media/park/${site.id}-mask.png) center / contain no-repeat`;
            return (
              <li key={site.id}>
                <a
                  href={site.url}
                  aria-current={here ? "page" : undefined}
                  onClick={() => ref.current?.removeAttribute("open")}
                  className="group/world flex items-center gap-4 rounded-xl p-2.5 transition-colors hover:bg-current/10 focus-visible:bg-current/10"
                >
                  {/* The logo on a light tile; on hover the tile clears and the logo's silhouette shows. */}
                  <span className="relative grid h-14 w-28 shrink-0 place-items-center rounded-lg bg-(--raw-park-fg) transition-colors duration-300 group-hover/world:bg-transparent group-focus-visible/world:bg-transparent">
                    {/* eslint-disable-next-line @next/next/no-img-element -- a shared component; each app serves its own copy */}
                    <img
                      src={`${base}/media/park/${site.id}.png`}
                      alt=""
                      className="max-h-10 max-w-24 object-contain transition-opacity duration-300 group-hover/world:opacity-0 group-focus-visible/world:opacity-0"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-2 bg-current opacity-0 transition-opacity duration-300 group-hover/world:opacity-100 group-focus-visible/world:opacity-100"
                      style={{ mask, WebkitMask: mask }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold">{site.name}</span>
                    <span className="block text-sm opacity-70">{site.tagline}</span>
                  </span>
                  {here && (
                    <span className="size-2 shrink-0 rounded-full bg-current" title="You are here">
                      <span className="sr-only">You are here</span>
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </details>
  );
}
