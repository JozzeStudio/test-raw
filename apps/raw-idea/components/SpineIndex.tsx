"use client";

import { useEffect, useRef, useState } from "react";
import { partTypes, type Discipline } from "@/content/projects";
import { Drawing } from "./Drawing";

const colours: Record<Discipline, string> = {
  Marine: "bg-accent text-fg",
  Furniture: "bg-fg text-surface",
  Industry: "bg-surface text-fg",
};

/*
  The industries we make products for, as one column of glass layers, read left to right.
  - Each layer is laid down out of the one above as it scrolls into view, like a printer building
    a part layer by layer, so the list seems to run on out of the section above. It runs back on the way up.
  - On wide screens the list breaks in two from the first layer: each pair starts in the middle and the two
    halves slide apart as they land (01 left, 02 right), so the list reads in two columns and goes faster.
    The words only appear once a layer has landed, so moving layers never show overlapping text.
  - The part name sits at the start of the layer, its industry at the far end.
  - Click a layer to open it in place: it grows to show a render and one line about the part.
    Click again to close.
*/
export function SpineIndex() {
  const listRef = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.children) as HTMLElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.forEach((row) => row.setAttribute("data-done", ""));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      // A layer starts at the bottom edge of the screen and is fully laid down 22% of the screen higher.
      const start = height * 0.98;
      const span = height * 0.22;
      for (const row of rows) {
        const top = row.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (start - top) / span));
        row.style.setProperty("--r", progress.toFixed(3));
        row.toggleAttribute("data-done", progress >= 1);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol
      ref={listRef}
      className="mx-auto grid max-w-[1180px] items-start gap-2 lg:grid-cols-2"
      aria-label="Parts we make, by industry"
    >
      {partTypes.map((part, index) => {
        const isOpen = open === index;
        const side = index % 2 === 0 ? "layer-left" : "layer-right";
        return (
          <li key={part.name} className={`layer relative ${side}`} style={{ zIndex: partTypes.length - index }}>
            <div
              className={`layer-inner glass overflow-hidden rounded-[28px] transition-[background-color,color,translate] duration-300 ${
                isOpen ? "" : "hover:translate-x-2 hover:bg-fg hover:text-surface"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`part-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-3 text-left md:min-h-16 md:px-7"
              >
                <span className="flex min-w-0 items-baseline gap-4 md:gap-6">
                  <span className="label w-6 shrink-0 opacity-50">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-[1.0625rem] font-semibold md:text-[1.375rem]">{part.name}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className={`label rounded-full px-3 py-1 ${colours[part.discipline]}`}>{part.discipline}</span>
                  <span
                    aria-hidden="true"
                    className={`grid size-8 place-items-center rounded-full border border-current text-lg leading-none transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </span>
              </button>
              <div
                id={`part-${index}`}
                inert={!isOpen}
                className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="grid gap-5 px-5 pb-5 md:grid-cols-2 md:items-center md:gap-8 md:px-7 md:pb-7">
                    <Drawing kind={part.render} className="h-[200px] rounded-2xl md:h-[240px]" />
                    <div>
                      <p className="font-display text-sub leading-tight">{part.name}</p>
                      <p className="mt-3 max-w-[44ch]">{part.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
