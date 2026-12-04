"use client";

import Link from "next/link";
import { formatPrice, getProduct, products } from "@/content/catalog";
import { useCart } from "@/context/CartContext";
import { ButtonLink, SectionHead } from "./parts";
import { ProductCard } from "./ProductCard";
import { ProductPhoto } from "./ProductPhoto";

// The bag. Empty: a line, a button and three pieces to start with. Filled: one row per piece, then the
// total on black with checkout still to come. The cart lives in memory (context/CartContext.tsx).
export function Bag() {
  const { items, remove } = useCart();
  const lines = items.map((item) => ({ ...item, product: getProduct(item.slug) })).filter((line) => line.product);
  const total = lines.reduce((sum, line) => sum + line.product!.price * line.quantity, 0);

  if (lines.length === 0) {
    return (
      <section className="bg-[#f4f4f2] px-4 pb-24 pt-16 text-[#111] md:px-12 md:pt-24">
        <h1 className="v8-display text-[clamp(40px,11vw,56px)] md:text-[clamp(56px,6vw,110px)]">Your bag is empty.</h1>
        <p className="mt-5 max-w-[42ch] text-[16px] leading-snug text-[#5f5f5c] md:text-[18px]">
          Suspiciously empty. Everything we make is printed when you order it, so nothing is ever sold out.
        </p>
        <div className="mt-8">
          <ButtonLink href="/shop">Shop the collection</ButtonLink>
        </div>
        <div className="mt-20">
          <SectionHead title="To start with" link={{ href: "/shop#all", label: "View all products" }} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {[products[2], products[4], products[0]].filter(Boolean).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-[#f4f4f2] px-4 pb-16 pt-16 text-[#111] md:px-12 md:pt-24">
        <h1 className="v8-display text-[clamp(40px,11vw,56px)] md:text-[clamp(56px,6vw,110px)]">Your bag</h1>
        <ul className="mt-10 divide-y divide-[#d9d9d5] border-y border-[#d9d9d5]">
          {lines.map(({ slug, quantity, product }) => (
            <li key={slug} className="grid grid-cols-[80px_1fr_auto] items-center gap-4 py-5 md:grid-cols-[112px_1fr_auto_auto] md:gap-8">
              <Link href={`/shop/${slug}`} className="relative block aspect-square overflow-hidden bg-[#e9e9e6]">
                <ProductPhoto file={product!.images[0]} alt={product!.name} sizes="112px" />
              </Link>
              <span>
                <Link href={`/shop/${slug}`} className="block text-[18px] font-semibold hover:underline">
                  {product!.name}
                </Link>
                <span className="block text-[15px] text-[#5f5f5c]">Quantity {quantity}</span>
              </span>
              <span className="text-[18px] font-semibold tabular-nums md:text-[20px]">{formatPrice(product!.price * quantity)}</span>
              <button
                type="button"
                onClick={() => remove(slug)}
                className="col-span-3 justify-self-start text-[15px] underline underline-offset-4 hover:no-underline md:col-span-1"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-6 bg-[#0b0b0b] px-4 py-14 text-[#f4f4f2] md:grid-cols-12 md:items-end md:px-12 md:py-20">
        <div className="md:col-span-7">
          <h2 className="text-[16px] font-semibold">Total</h2>
          <p className="v8-display mt-2 text-[clamp(48px,14vw,72px)] md:text-[clamp(64px,6vw,112px)]">{formatPrice(total)}</p>
          <p className="mt-4 max-w-[40ch] text-[16px] text-[#c9c9c5]">
            Every piece is printed when you order it. Delivery time and shipping cost come at checkout.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="v8-ui h-12 bg-[#39ff14] px-6 text-[14px] font-bold uppercase tracking-[0.04em] text-black opacity-70 md:col-span-4 md:col-start-9"
        >
          Checkout (coming soon)
        </button>
      </section>
    </>
  );
}
