"use client";

import { useEffect } from "react";

// Starts the homepage chapter entrances: marks the page as scripted (so [data-reveal] may start hidden),
// then reveals each block once as it scrolls into view. With reduced motion the loops are paused.
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("chapters-js");

    const items = document.querySelectorAll<HTMLElement>(".chapters [data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    items.forEach((el) => io.observe(el));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLVideoElement>(".chapters video").forEach((v) => v.pause());
    }

    return () => {
      io.disconnect();
      root.classList.remove("chapters-js");
    };
  }, []);

  return null;
}
