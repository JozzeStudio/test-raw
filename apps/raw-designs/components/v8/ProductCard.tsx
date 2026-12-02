import Link from "next/link";
import { formatPrice, type Product } from "@/content/catalog";
import { AddButton } from "./AddButton";
import { ProductPhoto } from "./ProductPhoto";

// A product as a card, after the STANQ cards: the photo, what it is, the name, the price and a black plus.
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <li className="flex flex-col bg-[#f7f7f5]">
      <Link href={`/v8/shop/${p.slug}`} className="group flex flex-1 flex-col">
        <span className="relative block aspect-[4/3] overflow-hidden bg-[#1a1a1a]">
          <ProductPhoto file={p.images[0]} alt={p.name} className="transition-transform duration-500 group-hover:scale-[1.05]" />
        </span>
        <span className="px-4 pt-4 text-[13px] text-[#5f5f5c] md:px-5">{p.type}</span>
        <span className="v8-ui px-4 pt-1 text-[15px] font-bold group-hover:underline md:px-5 md:text-[17px]">{p.name}</span>
      </Link>
      <div className="flex items-center justify-between gap-3 px-4 pb-4 pt-3 md:px-5 md:pb-5">
        <span className="text-[16px] font-semibold tabular-nums md:text-[18px]">{formatPrice(p.price)}</span>
        <AddButton slug={p.slug} name={p.name} />
      </div>
    </li>
  );
}
