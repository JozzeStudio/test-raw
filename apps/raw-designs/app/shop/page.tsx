import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { InvertedClose } from "@/components/chapters/InvertedClose";
import { LayeredObject } from "@/components/chapters/LayeredObject";
import { Plate } from "@/components/chapters/Plate";
import { Reveal } from "@/components/chapters/Reveal";
import { SpineDeck, type DeckCard } from "@/components/chapters/SpineDeck";
import { collections, formatPrice, getProduct, products } from "@/content/catalog";
import { sectionText } from "@/content/i18n";
import { getDictionary } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Every RAW Designs object: furniture and decoration, printed layer by layer.",
};

// Catalog (v7 colour chapters): folder-stack hero → one object on a plate → every object as a deck
// of cards that fold into spines → the idea again, inverted.

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

// Each section keeps its colour everywhere: Interior red, Decoration green, Office blue.
const stock = {
  // Interior cards use a deeper red: small text can't reach 4.5:1 on the brand red.
  interior: { field: "bg-[#a93522] text-cream", tab: "bg-red text-coal", art: "#f1e8d4" },
  decoration: { field: "bg-green text-cream", tab: "bg-green text-cream", art: "#f1e8d4" },
  office: { field: "bg-blue text-cream", tab: "bg-blue text-cream", art: "#f1e8d4" },
} as const;
type SectionSlug = keyof typeof stock;

export default async function ShopPage() {
  const { dict } = await getDictionary();
  const t = dict.catalogPage;
  const featured = getProduct("flame-chair")!;

  // Back to front: Office, Decoration, Interior, then the open "All" folder in front.
  const folders = [...collections].reverse().map((c, i) => ({
    href: `/collections/${c.slug}`,
    label: sectionText(dict, c.slug).name,
    className: stock[c.slug as SectionSlug].tab,
    tabLeft: ["62%", "34%", "6%"][i],
  }));

  const cards: DeckCard[] = products.map((p) => {
    const s = stock[p.collection as SectionSlug];
    return {
      key: p.slug,
      href: `/shop/${p.slug}`,
      title: p.name,
      text: p.blurb,
      price: formatPrice(p.price),
      cta: t.seeIt,
      className: s.field,
      art: <LayeredObject kind={p.kind} id={`deck-${p.slug}`} color={s.art} className="w-full" />,
    };
  });

  return (
    <div className="chapters">
      <Reveal />

      {/* 1. Hero: tabbed folder stack */}
      <section className="relative h-[calc(100svh-97px)] min-h-[620px] overflow-hidden bg-coal text-cream">
        <div className="relative z-10 px-4 pt-[9svh] text-center md:pt-[7svh]">
          <h1 className="giant text-[17vw] leading-[0.85] md:text-[clamp(96px,10vw,160px)]">{dict.table.catalog}</h1>
          <p className="mx-auto mt-4 max-w-[46ch] text-balance font-serif text-[17px] leading-snug md:text-[20px]">{dict.table.lead}</p>
        </div>

        {folders.map((f, i) => (
          <Link
            key={f.href}
            href={f.href}
            className={`ch-folder group top-[calc(48svh+var(--o))] md:top-[calc(51%+var(--o))] ${f.className}`}
            style={{ "--o": `${i * 60}px`, "--i": i } as CSSProperties}
          >
            <span className={`ch-folder__tab ${f.className} transition-transform duration-200 group-hover:-translate-y-1`} style={{ left: f.tabLeft }}>
              {f.label}
            </span>
          </Link>
        ))}

        <div
          className="ch-folder top-[calc(48svh+180px)] bg-mustard text-coal md:top-[calc(51%+192px)]"
          style={{ "--i": 3 } as CSSProperties}
        >
          <span className="ch-folder__tab bg-mustard text-coal" style={{ left: "40%" }}>
            {dict.grid.all}
          </span>
          <div className="p-4 md:p-8">
            <a
              href="#objects"
              className="wordmark inline-grid h-14 w-full place-items-center bg-coal px-6 text-xl text-cream transition-colors hover:bg-cream hover:text-coal md:w-auto"
            >
              {fill(t.seeAll, { n: products.length })}
            </a>
          </div>
        </div>
      </section>

      {/* 2. One object on a plate */}
      <Plate
        product={featured}
        id="catalog-featured"
        fieldClass="bg-cream text-coal"
        plateClass="bg-red"
        objectColor="#f1e8d4"
        tabs={collections.map((c) => ({
          label: sectionText(dict, c.slug).name,
          href: `/collections/${c.slug}`,
          active: c.slug === featured.collection,
        }))}
        description={t.featuredText}
        secondary={{ href: `/shop/${featured.slug}`, label: t.details, className: "bg-[#e3d8c0] text-coal hover:bg-coal hover:text-cream" }}
      />

      {/* 3. Every object: cards that fold into spines */}
      <SpineDeck
        heading={t.deckHeading}
        cards={cards}
        footer={
          <p>
            {fill(t.deckCount, { n: products.length })} {t.bySection}{" "}
            {collections.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="font-semibold underline underline-offset-4 hover:text-mustard">
                  {sectionText(dict, c.slug).name}
                </Link>
                {i < collections.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        }
      />

      {/* 4. The idea again, inverted */}
      <InvertedClose
        fieldClass="bg-cream text-coal"
        lines={[t.closeA, t.closeB]}
        text={t.closeText}
        href="/contact"
        label={t.closeButton}
      />
    </div>
  );
}

