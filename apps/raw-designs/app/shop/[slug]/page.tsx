import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { InvertedClose } from "@/components/chapters/InvertedClose";
import { LayeredObject } from "@/components/chapters/LayeredObject";
import { Plate } from "@/components/chapters/Plate";
import { Reveal } from "@/components/chapters/Reveal";
import { look, type Slug } from "@/components/chapters/sectionLook";
import { formatPrice, getCollection, getProduct, products } from "@/content/catalog";
import { sectionText } from "@/content/i18n";
import { getDictionary } from "@/lib/locale";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(props: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);
  return product ? { title: product.name, description: product.blurb } : {};
}

// Product page (v7 colour chapters): the object on a plate as the first screen → a closer look with
// callouts and the specs → the rest of its section as banded rows → the idea again, inverted.
// Labels are English only for now, like the old product page.

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function ProductPage(props: PageProps<"/shop/[slug]">) {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) notFound();

  const { dict } = await getDictionary();
  const collection = getCollection(product.collection)!;
  const s = collection.slug as Slug;
  const l = look[s];
  const sectionName = sectionText(dict, collection.slug).name;
  const siblings = products.filter((p) => p.collection === collection.slug);
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 4);
  const specs = [
    ["Object", product.code],
    ["Material", product.material],
    ["Size", product.dimensions],
    ["Print time", product.printTime],
  ];

  return (
    <div className="chapters">
      <Reveal />

      {/* 1. The object on a plate */}
      <Plate
        heading="h1"
        product={product}
        id={`${product.slug}-hero`}
        fieldClass={l.plate.field}
        plateClass={l.plate.plate}
        objectColor={l.plate.object}
        tabs={siblings.slice(0, 4).map((p) => ({ label: p.name, href: `/shop/${p.slug}`, active: p.slug === product.slug }))}
        description={product.blurb}
        secondary={{ href: `/collections/${collection.slug}`, label: `Back to ${sectionName}`, className: l.plate.tone }}
      />

      {/* 2. A closer look: the drawing with callouts beside the specs */}
      <section className="grid gap-10 bg-coal px-4 py-24 text-cream md:grid-cols-12 md:gap-6 md:px-6 md:py-32">
        <div className="md:col-span-6">
          <h2 data-reveal className="wordmark text-[9vw] md:text-[clamp(36px,4vw,60px)]">
            Look closer
          </h2>
          <div data-reveal style={step(1)} className="relative mt-10 aspect-square bg-[#2a1f1b]">
            <LayeredObject kind={product.kind} id={`${product.slug}-closer`} color={l.colour} className="absolute inset-[12%]" />
            {product.callouts.map((c, i) => (
              <span
                key={c.label}
                aria-hidden
                className="absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-mustard text-[16px] font-bold text-coal"
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <ol data-reveal style={step(2)} className="mt-6 space-y-2 text-[17px]">
            {product.callouts.map((c, i) => (
              <li key={c.label} className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mustard text-[15px] font-bold text-coal">{i + 1}</span>
                {c.label}
              </li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-[calc(clamp(36px,4vw,60px)+40px)]">
          <p data-reveal className="max-w-[40ch] text-[20px] leading-relaxed">
            The layers aren&apos;t a flaw to sand away. They show how it was made, and every piece is printed when you order it.
          </p>
          <dl data-reveal style={step(1)} className="mt-10 border-t-2 border-cream">
            {specs.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[9rem_1fr] border-b border-cream/30 py-3 text-[17px]">
                <dt>{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 data-reveal className="mt-10 text-[17px] font-semibold">
            Built from
          </h3>
          <ul data-reveal className="mt-3 grid grid-cols-2 gap-2">
            {product.parts.map((part) => (
              <li key={part} className="bg-[#2a1f1b] px-4 py-3 text-[17px]">
                {part}
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-10 text-[16px]">{product.story}</p>
        </div>
      </section>

      {/* 3. More objects, as banded rows */}
      <section className="bg-cream px-4 py-24 text-coal md:px-6 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 data-reveal className="wordmark text-[9vw] leading-[1.02] md:text-[clamp(36px,4vw,60px)]">
            More from the catalog
          </h2>
          <Link
            href="/shop"
            className="wordmark grid h-14 place-items-center bg-coal px-8 text-xl text-cream transition-colors hover:bg-mustard hover:text-coal"
          >
            {dict.sectionPage.shopAll}
          </Link>
        </div>
        <ul className="mt-12 space-y-1">
          {others.map((p, i) => {
            const pl = look[p.collection as Slug];
            return (
              <li key={p.slug} data-reveal style={step(i)}>
                <Link
                  href={`/shop/${p.slug}`}
                  className={`grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 transition-colors hover:bg-mustard md:min-h-[76px] md:grid-cols-[120px_1fr_auto] md:px-5 md:py-2 ${i % 2 ? "bg-[#e1d5bb]" : "bg-[#e9dfc8]"}`}
                >
                  <span className="order-2 text-[20px] font-semibold tabular-nums md:order-none">{formatPrice(p.price)}</span>
                  <span className="order-1 md:order-none">
                    <span className="block text-[18px] font-semibold">{p.name}</span>
                    <span className="block text-[16px]">{p.blurb}</span>
                  </span>
                  <span className="order-3 col-span-2 flex items-center gap-3 md:order-none md:col-span-1 md:justify-end">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-cream">
                      <LayeredObject kind={p.kind} id={`more-${p.slug}`} color={pl.colour} className="w-8" />
                    </span>
                    <span className="text-[15px] font-semibold underline underline-offset-4">{dict.sectionPage.view}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 4. The idea again, inverted */}
      <InvertedClose
        fieldClass="bg-coal text-cream"
        lines={[dict.sectionPage.closeA, dict.sectionPage.closeB]}
        text={dict.sectionPage.closeText}
        href="/contact"
        label={dict.sectionPage.closeButton}
      />
    </div>
  );
}
