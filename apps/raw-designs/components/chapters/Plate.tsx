import Link from "next/link";
import type { CSSProperties } from "react";
import { AddToCart } from "@/components/AddToCart";
import type { Product } from "@/content/catalog";
import { formatPrice } from "@/content/catalog";
import { LayeredObject } from "./LayeredObject";

// "Square plate, spare text": one object on a square plate, three text tabs, a title, two action cells.
export function Plate({
  product,
  id,
  fieldClass,
  plateClass,
  objectColor,
  tabs,
  description,
  secondary,
  heading: Heading = "h2",
}: {
  product: Product;
  id: string;
  fieldClass: string;
  plateClass: string;
  objectColor: string;
  tabs: { label: string; href: string; active: boolean }[];
  description: string;
  // The second action cell, a tone off the field: "See details" elsewhere, "Back to the section" on a product page.
  secondary: { href: string; label: string; className: string };
  // h1 when the plate is the page's first screen (the product page).
  heading?: "h1" | "h2";
}) {
  return (
    <section className={`grid min-h-[88svh] md:grid-cols-2 ${fieldClass}`}>
      <div className="flex items-center p-4 md:p-10">
        <div data-reveal className={`ch-shutter grid aspect-square w-full place-items-center ${plateClass}`}>
          <LayeredObject kind={product.kind} id={id} color={objectColor} className="w-[72%]" />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-10 px-4 pb-10 md:py-10 md:pl-4 md:pr-10">
        <nav data-reveal className="flex flex-wrap gap-x-6 gap-y-2 text-[17px] md:text-[18px]">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={tab.active ? "page" : undefined}
              className={tab.active ? "font-bold underline decoration-2 underline-offset-[6px]" : "hover:underline"}
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <div data-reveal style={{ "--i": 1 } as CSSProperties}>
          <Heading
            className={`wordmark ${Heading === "h1" ? "text-[13vw] md:text-[clamp(3.5rem,6vw,6rem)]" : "text-[28px] md:text-[clamp(2rem,2.8vw,2.5rem)]"}`}
          >
            {product.name}
          </Heading>
          <p className="mt-2 text-[18px] font-semibold tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-10 max-w-[34ch] text-[18px] leading-relaxed md:mt-12">{description}</p>
          <p className="mt-4 text-[15px]">
            {product.material} · {product.dimensions}
          </p>
        </div>

        <div data-reveal style={{ "--i": 2 } as CSSProperties} className="grid gap-2 md:grid-cols-2">
          <div className="h-[60px] md:h-[72px]">
            <AddToCart slug={product.slug} className="h-full bg-coal text-cream hover:bg-cream hover:text-coal" />
          </div>
          <Link
            href={secondary.href}
            className={`grid h-[60px] place-items-center text-lg font-semibold transition-colors md:h-[72px] ${secondary.className}`}
          >
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
