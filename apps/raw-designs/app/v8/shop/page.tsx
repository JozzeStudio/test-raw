import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Band, PageOpener, SectionHead } from "@/components/v8/parts";
import { ProductCard } from "@/components/v8/ProductCard";
import { ProductPhoto } from "@/components/v8/ProductPhoto";
import { collections, formatPrice, getCollection, getProduct, products, productTypes } from "@/content/catalog";

// v8 catalog, after the STANQ reference: the opener (a product photo full-bleed), the black strip of the three
// sections, then every product as a card with its price and a black plus. ?section= and ?type= filter the cards.

export const metadata: Metadata = { title: "Catalog" };

// The picture that stands for each section on the strip.
const sectionPick: Record<string, string> = { interior: "flame-chair", decoration: "spiral-vase", office: "hush-pod" };

function href(section?: string, type?: string) {
  const q = new URLSearchParams();
  if (section) q.set("section", section);
  if (type) q.set("type", type);
  const s = q.toString();
  return `/v8/shop${s ? `?${s}` : ""}#all`;
}

export default async function V8Shop({ searchParams }: PageProps<"/v8/shop">) {
  // The GitHub Pages preview is static, so it can't read ?section= or ?type=: it always shows everything.
  const params: Record<string, string | string[] | undefined> =
    process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1" ? {} : await searchParams;
  const current = typeof params.section === "string" ? getCollection(params.section) : undefined;
  const inSection = current ? products.filter((p) => p.collection === current.slug) : products;
  const types = productTypes.filter((t) => inSection.some((p) => p.type === t));
  const type = typeof params.type === "string" && types.includes(params.type) ? params.type : undefined;
  const shown = type ? inSection.filter((p) => p.type === type) : inSection;
  const prices = products.map((p) => p.price);
  const hero = getProduct("ripple-coffee-table")!;

  return (
    <>
      <PageOpener
        full
        caption={[`${products.length} objects`, "printed to order"]}
        title="The catalog"
        lead="Furniture and objects drawn in-house and printed next door at RAW Idea. Layer lines included."
        actions={[
          { href: "#all", label: "Browse everything" },
          { href: "/v8/misprints", label: "See the misprints" },
        ]}
        corner={[`From ${formatPrice(Math.min(...prices))}`, `to ${formatPrice(Math.max(...prices))}`]}
        visual={<ProductPhoto file={hero.images[0]} alt={hero.name} sizes="100vw" priority className="object-[70%_50%]" />}
      />

      {/* The sections, as the STANQ category strip */}
      <Band>
        <ul className="grid divide-y divide-[#2a2a2a] md:grid-cols-3 md:divide-x md:divide-y-0">
          {collections.map((c) => {
            const count = products.filter((p) => p.collection === c.slug).length;
            const active = current?.slug === c.slug;
            const pick = getProduct(sectionPick[c.slug])!;
            return (
              <li key={c.slug}>
                <Link
                  href={active ? href() : href(c.slug)}
                  aria-current={active ? "true" : undefined}
                  className="group flex items-center gap-6 px-4 py-8 transition-colors hover:bg-[#161616] md:px-8 md:py-10"
                >
                  <span className={`relative h-24 w-32 shrink-0 overflow-hidden md:h-28 md:w-40 ${active ? "outline outline-2 outline-offset-4 outline-[#39ff14]" : ""}`}>
                    <ProductPhoto file={pick.images[0]} alt="" sizes="160px" className="transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[20px] font-semibold md:text-[22px]">{c.name}</span>
                    <span className="mt-1 block text-[15px] text-[#a3a3a0]">
                      {count} objects · {c.blurb}
                    </span>
                  </span>
                  <Arrow className={`h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${active ? "text-[#39ff14]" : ""}`} />
                </Link>
              </li>
            );
          })}
        </ul>
      </Band>

      <section id="all" className="scroll-mt-[68px] px-4 py-20 md:px-8 md:py-28">
        <SectionHead
          title={type ?? current?.name ?? "Choose your object"}
          note={current ? current.blurb : "Every piece is printed when you order it. Prices include the layer lines."}
          link={current || type ? { href: href(), label: "Show everything" } : { href: "/v8/misprints", label: "Misprints" }}
        />

        <nav aria-label="Filter by type" className="mb-8 flex flex-wrap gap-2">
          {[undefined, ...types].map((t) => {
            const active = t === type;
            return (
              <Link
                key={t ?? "all"}
                href={href(current?.slug, t)}
                aria-current={active ? "true" : undefined}
                className={`v8-ui inline-flex h-11 items-center px-5 text-[14px] font-bold uppercase tracking-[0.04em] transition-colors ${active ? "bg-[#111] text-[#f4f4f2]" : "bg-[#e2e2df] hover:bg-[#d6d6d2]"}`}
              >
                {t ?? (current ? `All ${current.name}` : "All")}
              </Link>
            );
          })}
        </nav>

        <p className="mb-4 text-[14px] text-[#5f5f5c]">{shown.length} objects</p>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 xl:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </ul>
      </section>
    </>
  );
}
