"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatPrice, getCollection, products } from "@/content/catalog";
import { ProductPhoto } from "./ProductPhoto";
import { useReducedMotion } from "./useReducedMotion";

// The catalog roulette: a brushed-aluminium drum that fills the whole screen under the header. Scrolling
// turns it a full turn; clicking a face opens that product. With fewer than 12 products each sits on the drum
// twice, so the faces stay narrow and the cylinder reads round, and every face is lit by its angle to the viewer:
// bright at the front, falling into shadow as it turns away. Reduced motion: a plain stack of plates.

const N = products.length;
const FACES = N >= 12 ? N : N * 2;
const STEP = 360 / FACES;
// Face height for a cylinder of radius r with FACES sides: 2 · r · tan(180° / FACES).
const FACE_RATIO = 2 * Math.tan(Math.PI / FACES);

const wrap180 = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

// On the drum the big name is the piece's own name ("Stub"), and what it is goes on the right ("Stool").
const kinds: Record<string, string> = {
  Benches: "Bench",
  Chairs: "Chair",
  "Lounge chairs": "Lounge chair",
  "Coffee tables": "Table",
  "Side tables": "Side table",
  Stools: "Stool",
  Shelves: "Shelf",
  Vases: "Vase",
  Desks: "Desk",
  Pods: "Pod",
};
const kindOf = (type: string) => kinds[type] ?? type;
const shortName = (name: string) => name.replace(/\s+(Lounge Chair|Lounger|Coffee Table|Side Table|Bench|Chair|Table|Stool|Shelf|Vase|Desk|Pod)$/i, "");

export function Roulette() {
  const wrap = useRef<HTMLDivElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const faces = useRef<(HTMLAnchorElement | null)[]>([]);
  const still = useReducedMotion();
  const [front, setFront] = useState(0);

  useEffect(() => {
    if (still) return;
    let frame = 0;
    const turn = (angle: number) => {
      const d = drum.current;
      if (!d) return;
      d.style.transform = `translateZ(calc(var(--r) * -1)) rotateX(${angle}deg)`;
      // Light each face by how squarely it faces the viewer, worked out at its top and bottom edges (and the
      // middle, for the highlight). Neighbouring faces share an edge, so they meet at the same value and the
      // light runs on around the drum without steps: it reads as one rounded cylinder.
      const shade = (deg: number) => Math.min(0.92, Math.pow(1 - Math.cos((deg * Math.PI) / 180), 0.85) * 1.15);
      const glint = (deg: number) => Math.pow(Math.max(0, Math.cos((deg * Math.PI) / 180)), 10) * 0.6;
      faces.current.forEach((el, f) => {
        if (!el) return;
        const mid = wrap180(f * STEP - angle);
        const top = mid - STEP / 2; // faces above the front have negative angles; their top edge is further round
        const bottom = mid + STEP / 2;
        el.style.setProperty("--dt", shade(top).toFixed(3));
        el.style.setProperty("--db", shade(bottom).toFixed(3));
        el.style.setProperty("--gt", glint(top).toFixed(3));
        el.style.setProperty("--gm", glint(mid).toFixed(3));
        el.style.setProperty("--gb", glint(bottom).toFixed(3));
      });
      setFront(((Math.round(angle / STEP) % FACES) + FACES) % FACES);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = wrap.current;
        if (!el) return;
        const travel = el.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(1, travel)));
        // A full turn over the pinned stretch: every face passes the front once.
        turn(p * 360);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [still]);

  const face = (f: number, flat = false) => {
    const p = products[f % N];
    const section = getCollection(p.collection)?.name ?? "";
    const isFront = flat || f === front;
    return (
      <Link
        key={`${p.slug}-${f}`}
        ref={(el) => {
          faces.current[f] = el;
        }}
        href={`/v8/shop/${p.slug}`}
        tabIndex={isFront ? 0 : -1}
        aria-hidden={isFront ? undefined : true}
        aria-label={`${p.name}, ${section} ${kindOf(p.type).toLowerCase()}, ${formatPrice(p.price)}`}
        className={`v8-face flex items-center gap-4 overflow-hidden md:gap-10 ${flat ? "relative h-[160px] rounded-[10px] px-5 md:px-12" : "px-[calc(14%+20px)] md:px-[calc(14%+48px)]"}`}
        style={flat ? undefined : { transform: `rotateX(${-f * STEP}deg) translateZ(var(--r))` }}
      >
        {/* Fixed-width columns, so the number, photo, labels and price line up on every face */}
        <span className="relative z-10 w-8 shrink-0 text-[14px] font-semibold tabular-nums text-[#3a3a3a] md:w-14 md:text-[16px]">
          {String((f % N) + 1).padStart(2, "0")}
        </span>
        <span className="v8-display relative z-10 min-w-0 flex-1 truncate leading-none" style={flat ? { fontSize: "3.6vw" } : { fontSize: "min(calc(var(--h) * 0.34), 3.8vw)" }}>
          {shortName(p.name)}
        </span>
        <span className={`relative z-10 hidden shrink-0 overflow-hidden rounded-[4px] md:block ${flat ? "h-[110px] w-[180px]" : "h-[calc(var(--h)*0.72)] w-[calc(var(--h)*1.25)]"}`}>
          <ProductPhoto file={p.images[0]} alt="" sizes="220px" />
        </span>
        <span className="relative z-10 w-[104px] shrink-0 md:w-[150px]">
          <span className="block text-[13px] text-[#3a3a3a] md:text-[15px]">{section}</span>
          <span className="v8-ui block text-[15px] font-bold md:text-[20px]">{kindOf(p.type)}</span>
        </span>
        <span className="relative z-10 hidden w-[150px] shrink-0 text-right text-[24px] font-semibold tabular-nums md:block">{formatPrice(p.price)}</span>
      </Link>
    );
  };

  return (
    <section aria-labelledby="roulette-title">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 pb-10 pt-24 md:px-8 md:pt-32">
        <h2 id="roulette-title" className="v8-display text-[clamp(30px,8.4vw,40px)] md:text-[clamp(36px,3.6vw,64px)]">
          The catalog
        </h2>
        <p className="text-[15px] text-[#5f5f5c] md:text-[16px]">{N} objects · scroll to spin · click to open</p>
      </div>

      {still ? (
        <div className="grid gap-2 px-4 pb-24 md:px-8">{products.map((_, i) => face(i, true))}</div>
      ) : (
        <div ref={wrap} className="relative h-[340svh]">
          {/* The whole screen under the header is the drum */}
          <div
            className="sticky top-[68px] h-[calc(100svh-68px)] overflow-hidden bg-[#0b0b0b]"
            style={{ "--r": "calc((100svh - 68px) * 0.6)", "--h": `calc(var(--r) * ${FACE_RATIO.toFixed(4)})` } as CSSProperties}
          >
            {/* Wider than the screen, so the drum's outline at the top and bottom falls outside the view */}
            <div className="absolute -inset-x-[14%] top-1/2 h-[var(--h)] -translate-y-1/2 [perspective:1700px]">
              <div ref={drum} className="v8-drum relative h-full w-full" style={{ transform: "translateZ(calc(var(--r) * -1)) rotateX(0deg)" }}>
                {Array.from({ length: FACES }, (_, f) => face(f))}
              </div>
            </div>
            {/* Neon pointer at the front, and the hint */}
            <span aria-hidden className="absolute left-0 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[16px] border-l-[20px] border-y-transparent border-l-[#39ff14]" />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-2 text-[13px] text-[#f4f4f2] backdrop-blur">
              Scroll to spin · click to open
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
