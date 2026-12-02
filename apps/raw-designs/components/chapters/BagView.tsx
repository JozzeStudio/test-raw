"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice, getProduct, products } from "@/content/catalog";
import { LayeredObject } from "./LayeredObject";
import { look, type Slug } from "./sectionLook";

// The bag (v7 colour chapters). Empty: one mustard field with a two-ink statement and three objects to start
// with. Filled: banded rows on cream, then a coal total band. The cart is in memory and checkout isn't built yet.
export function BagView() {
  const { items, remove } = useCart();
  const lines = items.map((item) => ({ ...item, product: getProduct(item.slug)! })).filter((line) => line.product);
  const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  if (lines.length === 0) {
    const picks = [products[2], products[4], products[0]];
    return (
      <section className="min-h-[calc(100svh-97px)] bg-mustard px-4 pb-16 pt-[10svh] text-coal md:px-6">
        <h1 className="giant text-[22vw] leading-[0.84] md:text-[clamp(110px,15vw,240px)]">
          <span className="ch-line">
            <span>Your bag</span>
          </span>
          <span className="ch-line text-blue">
            <span>is empty.</span>
          </span>
        </h1>
        <div className="ch-hero__after mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[34ch] text-[18px] font-semibold leading-snug md:text-[20px]">
            Suspiciously empty. Everything we make is printed when you order it, so nothing is ever sold out.
          </p>
          <Link
            href="/shop"
            className="wordmark grid h-14 place-items-center bg-coal px-8 text-xl text-cream transition-colors hover:bg-cream hover:text-coal"
          >
            Shop the catalog
          </Link>
        </div>
        <ul className="ch-hero__after mt-14 grid gap-2 md:grid-cols-3">
          {picks.map((p) => {
            const l = look[p.collection as Slug];
            return (
              <li key={p.slug}>
                <Link href={`/shop/${p.slug}`} className="group flex h-full items-center gap-4 bg-cream p-5 text-coal transition-colors hover:bg-coal hover:text-cream">
                  <LayeredObject kind={p.kind} id={`bag-pick-${p.slug}`} color={l.colour} className="w-20 shrink-0 transition-transform duration-300 group-hover:-translate-y-1" />
                  <span>
                    <span className="wordmark block text-[24px]">{p.name}</span>
                    <span className="block text-[16px] font-semibold tabular-nums">{formatPrice(p.price)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <>
      <section className="bg-cream px-4 pb-16 pt-[8svh] text-coal md:px-6">
        <h1 className="giant text-[22vw] leading-[0.84] md:text-[clamp(110px,12vw,200px)]">
          <span className="ch-line">
            <span>Your bag</span>
          </span>
        </h1>
        <ul className="ch-hero__after mt-10 space-y-1">
          {lines.map((line, i) => {
            const l = look[line.product.collection as Slug];
            return (
              <li
                key={line.slug}
                className={`grid grid-cols-[56px_1fr_auto] items-center gap-4 px-4 py-4 md:grid-cols-[64px_1fr_auto_auto] md:px-5 ${i % 2 ? "bg-[#e1d5bb]" : "bg-[#e9dfc8]"}`}
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-cream md:h-16 md:w-16">
                  <LayeredObject kind={line.product.kind} id={`bag-${line.slug}`} color={l.colour} className="w-10" />
                </span>
                <span>
                  <Link href={`/shop/${line.slug}`} className="block text-[18px] font-semibold hover:underline">
                    {line.product.name}
                  </Link>
                  <span className="block text-[16px]">Quantity {line.quantity}</span>
                </span>
                <span className="text-[20px] font-semibold tabular-nums">{formatPrice(line.product.price * line.quantity)}</span>
                <button
                  type="button"
                  onClick={() => remove(line.slug)}
                  className="col-span-3 justify-self-start text-[15px] font-semibold underline underline-offset-4 hover:no-underline md:col-span-1"
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="grid gap-6 bg-coal px-4 py-14 text-cream md:grid-cols-12 md:items-end md:px-6 md:py-20">
        <div className="md:col-span-6">
          <h2 className="text-[17px] font-semibold">Total</h2>
          <p className="giant mt-2 text-[18vw] leading-none md:text-[8vw]">{formatPrice(total)}</p>
          <p className="mt-4 max-w-[40ch] text-[16px]">Every piece is printed when you order it. Delivery time and shipping cost come at checkout.</p>
        </div>
        <button
          type="button"
          disabled
          className="wordmark h-14 bg-mustard px-8 text-xl text-coal opacity-70 md:col-span-3 md:col-start-10"
        >
          Checkout (coming soon)
        </button>
      </section>
    </>
  );
}
