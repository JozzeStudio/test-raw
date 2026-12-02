import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { Caption, SectionHead } from "@/components/v8/parts";
import { ProductCard } from "@/components/v8/ProductCard";
import { ProductPhoto } from "@/components/v8/ProductPhoto";
import { formatPrice, getCollection, getProduct, products } from "@/content/catalog";

// v8 product page: the photos large on the left, on the right what it is, the name, the price, the black
// Add to bag button and the facts; then more of the same type (or section). Facts marked TBD are placeholders.

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/v8/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getProduct(slug)?.name ?? "Not found" };
}

export default async function V8Product({ params }: PageProps<"/v8/shop/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const section = getCollection(p.collection);
  const sameType = products.filter((o) => o.type === p.type && o.slug !== p.slug);
  const more = (sameType.length >= 2 ? sameType : products.filter((o) => o.collection === p.collection && o.slug !== p.slug)).slice(0, 4);

  const facts = [
    ["Section", section?.name ?? ""],
    ["Type", p.type],
    ["Material", p.material],
    ["Size", p.dimensions],
    ["Printed at", "RAW Idea, next door"],
    ["Lead time", "1–2 weeks"],
  ];

  return (
    <>
      <section className="grid md:grid-cols-12">
        {/* Photos: the first one fills the screen height, any others follow */}
        <div className="grid gap-1 md:col-span-7">
          {p.images.map((file, i) => (
            <div key={file} className={`relative overflow-hidden bg-[#1a1a1a] ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-[calc(100svh-101px)] md:min-h-[560px]" : "aspect-[16/9]"}`}>
              <ProductPhoto file={file} alt={i === 0 ? p.name : `${p.name}, another view`} sizes="(min-width: 768px) 58vw, 100vw" priority={i === 0} />
            </div>
          ))}
        </div>

        <div className="px-4 py-10 md:col-span-5 md:px-12 md:py-14">
          <div className="md:sticky md:top-[102px]">
            <Link href={`/v8/shop?section=${p.collection}#all`} className="text-[14px] underline-offset-4 hover:underline">
              ← {section?.name}
            </Link>
            <Caption lines={[p.type, p.code]} className="mt-8 text-[#5f5f5c]" />
            <h1 className="v8-display mt-6 text-[clamp(32px,9vw,44px)] md:text-[clamp(36px,3.4vw,60px)]">{p.name}</h1>
            <p className="mt-5 max-w-[38ch] text-[18px] leading-snug text-[#3a3a3a] md:text-[20px]">{p.blurb}</p>
            <p className="mt-8 text-[28px] font-semibold tabular-nums md:text-[32px]">{formatPrice(p.price)}</p>
            <div className="mt-6 max-w-[420px]">
              <AddToCart slug={p.slug} className="v8-ui bg-[#111] text-[15px] font-bold uppercase tracking-[0.04em] text-[#f4f4f2] hover:bg-[#39ff14] hover:text-black" />
            </div>
            <p className="mt-4 text-[14px] text-[#5f5f5c]">Printed when you order it. Layer lines included.</p>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-[#d9d9d5] pt-8">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[14px] text-[#5f5f5c]">{label}</dt>
                  <dd className="mt-1 text-[17px] font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="px-4 py-20 md:px-8 md:py-28">
          <SectionHead
            title={sameType.length >= 2 ? `More ${p.type.toLowerCase()}` : `More ${section?.name.toLowerCase()}`}
            link={{ href: "/v8/shop#all", label: "View all products" }}
          />
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
            {more.map((o) => (
              <ProductCard key={o.slug} product={o} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
