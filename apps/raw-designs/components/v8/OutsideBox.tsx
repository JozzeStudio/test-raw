"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { ProductPhoto } from "./ProductPhoto";
import { formatPrice, products, type Product } from "@/content/catalog";

// "Outside the box": a board of boxes. Some products fill one box, some fill four. As the cursor moves,
// every product near it lifts out of its box, more the closer it is; a four-box product lifts as one.
// Touch and keyboard: a product lifts on focus or tap-hover.

type Cell =
  | { kind: "product"; slug: string; big?: boolean; area: string }
  | { kind: "note"; text: ReactNode; area: string; className?: string; href?: string }
  | { kind: "heading"; area: string };

// 6 × 4 on desktop. Areas are grid-area values (row-start / col-start / row-end / col-end).
const cells: Cell[] = [
  { kind: "heading", area: "1 / 1 / 2 / 3" },
  { kind: "product", slug: "ripple-coffee-table", big: true, area: "1 / 3 / 3 / 5" },
  { kind: "product", slug: "spiral-vase", area: "1 / 5 / 2 / 6" },
  { kind: "note", text: "Printed to order. Nothing waits in a box.", area: "1 / 6 / 2 / 7" },
  { kind: "product", slug: "flame-chair", big: true, area: "2 / 1 / 4 / 3" },
  { kind: "product", slug: "stub-stool", area: "2 / 5 / 3 / 6" },
  { kind: "note", text: `Shop all ${products.length} →`, area: "2 / 6 / 3 / 7", className: "bg-[#39ff14] text-black", href: "/v8/shop" },
  { kind: "product", slug: "hook-side-table", area: "3 / 3 / 4 / 4" },
  { kind: "note", text: "rPETG and PLA, layer lines on purpose.", area: "3 / 4 / 4 / 5" },
  { kind: "product", slug: "loop-lounger", big: true, area: "3 / 5 / 5 / 7" },
  { kind: "product", slug: "facet-vase", area: "4 / 1 / 5 / 2" },
  { kind: "product", slug: "hush-pod", area: "4 / 2 / 5 / 3" },
  { kind: "note", text: "Designed by people.", area: "4 / 3 / 5 / 4" },
  { kind: "note", text: "Printed by machines.", area: "4 / 4 / 5 / 5", className: "bg-[#111] text-[#ececea]" },
];

// Photos are about 16:9 and the tiles about square, so object-cover draws each photo ~1.8x the tile's height
// wide (rows are max(15vw, 190px) on desktop, 44vw on phones; big tiles span two rows), plus room for the lift.
const smallSizes = "(min-width: 768px) max(28vw, 350px), 82vw";
const bigSizes = "(min-width: 768px) max(56vw + 22px, 720px), 165vw";

function ProductBox({ product, big }: { product: Product; big?: boolean }) {
  return (
    <Link
      href={`/v8/shop/${product.slug}`}
      className="v8-tile relative flex h-full flex-col justify-end overflow-hidden rounded-[8px] bg-[#1a1a1a] p-4 text-[#f4f4f2] outline-none md:p-5"
      onFocus={(e) => e.currentTarget.style.setProperty("--lift", "1")}
      onBlur={(e) => e.currentTarget.style.setProperty("--lift", "0")}
    >
      <ProductPhoto file={product.images[0]} alt="" sizes={big ? bigSizes : smallSizes} />
      {/* A dark fade at the foot of the photo keeps the name and price readable */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(0_0_0/0.7),transparent)]" />
      <span className={`relative ${big ? "text-[17px] font-medium md:text-[19px]" : "text-[14px] font-medium md:text-[15px]"}`}>{product.name}</span>
      <span className="relative mt-1 flex items-end justify-between">
        <span className="text-[13px] text-[#d9d9d6] md:text-[14px]">
          From <span className="font-semibold text-white">{formatPrice(product.price)}</span>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#f4f4f2] text-black" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
            <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </span>
      </span>
    </Link>
  );
}

export function OutsideBox() {
  const board = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = (x: number, y: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = board.current;
      if (!el) return;
      const reach = Math.max(260, el.clientWidth * 0.22);
      el.querySelectorAll<HTMLElement>(".v8-tile").forEach((tile) => {
        const r = tile.getBoundingClientRect();
        // Distance from the cursor to the tile's nearest edge, so a big tile lifts as soon as you're over it.
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        const lift = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
        tile.style.setProperty("--lift", lift.toFixed(3));
      });
    });
  };
  const reset = () => {
    cancelAnimationFrame(frame.current);
    board.current?.querySelectorAll<HTMLElement>(".v8-tile").forEach((t) => t.style.setProperty("--lift", "0"));
  };

  return (
    <section className="px-4 py-24 md:px-8 md:py-32">
      <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
        <h2 className="v8-display text-[clamp(30px,8.4vw,40px)] md:col-span-7 md:text-[clamp(36px,3.6vw,64px)]">
          Designed outside
          <br />
          the box.
        </h2>
        <p className="max-w-[40ch] text-[16px] leading-relaxed text-[#5f5f5c] md:col-span-4 md:col-start-9 md:text-right">
          {products.length} objects, no flat-pack. Move across the board and the pieces come out to meet you.
        </p>
      </div>

      <div
        ref={board}
        onPointerMove={(e) => e.pointerType === "mouse" && move(e.clientX, e.clientY)}
        onPointerLeave={reset}
        className="grid auto-rows-[44vw] grid-cols-2 gap-2 md:grid-cols-6 md:auto-rows-[minmax(190px,15vw)] md:gap-3"
      >
        {cells.map((cell, i) => {
          const desktop = { "--area": cell.area } as CSSProperties;
          const place = "md:[grid-area:var(--area)]";
          if (cell.kind === "heading") {
            return (
              <div key={i} style={desktop} className={`col-span-2 flex items-end rounded-[8px] bg-[#111] p-5 text-[#ececea] ${place}`}>
                <p className="v8-display text-[24px] md:text-[clamp(18px,1.6vw,28px)]">
                  Not flat.
                  <br />
                  Not packed.
                  <br />
                  Not boxed.
                </p>
              </div>
            );
          }
          if (cell.kind === "note") {
            const cls = `flex items-end rounded-[8px] p-4 text-[16px] font-semibold leading-snug md:p-5 md:text-[18px] ${cell.className ?? "bg-[#e2e2df] text-black"} ${place}`;
            return cell.href ? (
              <Link key={i} href={cell.href} style={desktop} className={`${cls} transition-transform hover:-translate-y-1`}>
                {cell.text}
              </Link>
            ) : (
              <div key={i} style={desktop} className={cls}>
                {cell.text}
              </div>
            );
          }
          const product = products.find((p) => p.slug === cell.slug)!;
          return (
            <div key={i} style={desktop} className={`${cell.big ? "col-span-2 row-span-2" : ""} ${place}`}>
              <ProductBox product={product} big={cell.big} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
