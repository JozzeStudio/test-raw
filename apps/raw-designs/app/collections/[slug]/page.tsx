import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Credits } from "@/components/chapters/Credits";
import { InvertedClose } from "@/components/chapters/InvertedClose";
import { LayeredObject } from "@/components/chapters/LayeredObject";
import { Plate } from "@/components/chapters/Plate";
import { Reveal } from "@/components/chapters/Reveal";
import { look, type Slug } from "@/components/chapters/sectionLook";
import { collections, formatPrice, getCollection, products } from "@/content/catalog";
import { sectionText } from "@/content/i18n";
import { getDictionary } from "@/lib/locale";

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata(props: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const collection = getCollection(slug);
  return collection ? { title: collection.name, description: collection.blurb } : {};
}

// Section page (v7 colour chapters): the section's own symbol at enormous scale → one object on a plate →
// a mosaic of unlike tiles → every object in the section as banded rows → the idea again, inverted.

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function CollectionPage(props: PageProps<"/collections/[slug]">) {
  const { slug } = await props.params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const { dict } = await getDictionary();
  const t = dict.sectionPage;
  const s = slug as Slug;
  const l = look[s];
  const name = sectionText(dict, collection.slug).name;
  const items = products.filter((p) => p.collection === collection.slug);
  const featured = items[0];
  const cheapest = Math.min(...items.map((p) => p.price));

  return (
    <div className="chapters">
      <Reveal />

      {/* 1. Hero: the section's symbol at enormous scale, cropped by the edges */}
      <section className="relative h-[calc(100svh-97px)] min-h-[600px] overflow-hidden bg-cream text-coal">
        <div
          aria-hidden
          className="absolute left-[calc(50%-65vw)] top-[56%] aspect-square w-[130vw] md:left-[calc(78%-62vh)] md:top-[calc(55%-62vh)] md:w-[124vh]"
          style={{ background: l.colour, clipPath: l.shape }}
        />
        <div aria-hidden className="absolute left-[calc(50%-25vw)] top-[66%] w-[50vw] md:left-[calc(78%-22vh)] md:top-[calc(55%-22vh)] md:w-[44vh]">
          <LayeredObject kind={featured.kind} id={`${s}-hero`} color={l.art} className="w-full" />
        </div>
        <div className="relative z-10 px-4 pt-[12svh] md:flex md:h-full md:max-w-[62%] md:flex-col lg:max-w-[50%] md:justify-center md:pl-[8%] md:pt-0">
          <h1 className="wordmark text-[11.5vw] leading-[0.92] tracking-[-0.03em] md:text-[clamp(52px,5.4vw,100px)]">
            <span className="block">{name}</span>
            <span className="block">{t.tags[s]}</span>
          </h1>
          <p className="mt-6 max-w-[34ch] text-[16px] leading-relaxed md:text-[19px]">{sectionText(dict, collection.slug).blurb}</p>
          <a
            href="#objects"
            className={`wordmark mt-8 inline-grid h-16 w-fit place-items-center px-10 text-xl transition-transform duration-200 hover:-translate-y-0.5 ${l.field}`}
            style={{ clipPath: l.button }}
          >
            {fill(t.heroButton, { n: items.length })}
          </a>
        </div>
      </section>

      {/* 2. One object on a plate */}
      <Plate
        product={featured}
        id={`${s}-featured`}
        fieldClass={l.plate.field}
        plateClass={l.plate.plate}
        objectColor={l.plate.object}
        tabs={items.slice(0, 3).map((p) => ({ label: p.name, href: `/shop/${p.slug}`, active: p.slug === featured.slug }))}
        description={featured.blurb}
        secondary={{ href: `/shop/${featured.slug}`, label: t.details, className: l.plate.tone }}
      />

      {/* 3. Mosaic of unlike tiles: no two neighbours hold the same kind of thing */}
      <section className="bg-coal p-2 md:p-3">
        <div className="grid grid-cols-2 gap-[6px] md:grid-cols-12 md:grid-rows-[repeat(8,96px)] md:gap-2">
          <div data-reveal className={`col-span-2 p-6 md:col-span-6 md:row-span-3 ${l.field}`}>
            <h2 className="wordmark text-[9vw] md:text-[4vw]">{fill(t.mosaicHeading, { name })}</h2>
          </div>
          <figure data-reveal style={step(1)} className="relative col-span-2 aspect-[4/5] bg-cream md:col-span-6 md:row-span-5 md:aspect-auto">
            <Image src={l.photo} alt={t.alts[s]} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-0 left-0 max-w-[80%] bg-cream p-4 text-[15px] leading-snug text-coal md:max-w-[60%]">
              {t.captions[s]}
            </figcaption>
          </figure>
          <div data-reveal style={step(2)} className="aspect-square bg-mustard p-5 text-coal md:col-span-3 md:row-span-3 md:aspect-auto md:p-6">
            <p className="giant text-[14vw] leading-none md:text-[6vw]">{formatPrice(cheapest).replace(",00", "")}</p>
            <p className="mt-3 text-[16px] font-semibold">{fill(t.fromCaption, { name })}</p>
          </div>
          <div data-reveal style={step(3)} className="aspect-square bg-[#0f0a09] p-5 text-cream md:col-span-3 md:row-span-3 md:aspect-auto md:p-6">
            <p className="text-[15px] font-semibold">
              {t.builtFrom} · {featured.name}
            </p>
            <ul className="mt-3 space-y-1 text-[17px] md:text-[20px]">
              {featured.parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </div>
          <div data-reveal style={step(2)} className="col-span-2 bg-cream p-6 text-coal md:col-span-6 md:row-span-3">
            <p className="max-w-[24ch] text-[24px] font-semibold leading-tight md:text-[clamp(1.5rem,2.1vw,2rem)]">{t.sentences[s]}</p>
          </div>
          <div data-reveal style={step(3)} className="col-span-2 bg-[#0f0a09] p-6 text-cream md:col-span-3 md:row-span-2">
            <p className="text-[22px] font-semibold leading-tight md:text-[clamp(1.25rem,1.8vw,1.75rem)]">{t.printedNextDoor}</p>
          </div>
          <div data-reveal style={step(4)} aria-hidden className={`hidden md:col-span-3 md:row-span-2 md:block ${l.field}`}>
            <div className="h-full w-full bg-cream" style={{ clipPath: l.shape, transform: "scale(0.6)" }} />
          </div>
        </div>
      </section>

      {/* 4. Every object in the section as banded rows, with the sections as tabs */}
      <section id="objects" className="scroll-mt-16 bg-cream px-4 py-24 text-coal md:px-6 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 data-reveal className="wordmark text-[9vw] leading-[1.02] md:text-[clamp(36px,4vw,60px)]">
            <span className="block text-[#5a4a42]">{fill(t.bandsA, { name })}</span>
            <span className="block">{t.bandsB}</span>
          </h2>
          <Link
            href="/shop"
            className="wordmark grid h-14 place-items-center bg-coal px-8 text-xl text-cream transition-colors hover:bg-mustard hover:text-coal"
          >
            {t.shopAll}
          </Link>
        </div>

        <div className="mt-14 flex flex-col gap-6 md:flex-row md:gap-10">
          <nav aria-label="Sections" className="flex gap-1.5 md:w-[150px] md:shrink-0 md:flex-col">
            {collections.map((c) => {
              const active = c.slug === collection.slug;
              const count = products.filter((p) => p.collection === c.slug).length;
              return (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-16 flex-1 flex-col justify-center px-3 transition-colors md:flex-none ${active ? "bg-coal text-cream" : "bg-[#e3d8c0] hover:bg-[#d9ccb0]"}`}
                >
                  <span className="text-[16px] font-semibold">{sectionText(dict, c.slug).name}</span>
                  <span className="text-[13px]">
                    {count} {dict.hero.objects}
                  </span>
                </Link>
              );
            })}
          </nav>

          <ul className="flex-1 space-y-1">
            {items.map((p, i) => (
              <li key={p.slug} data-reveal style={step(i)}>
                <Link
                  href={`/shop/${p.slug}`}
                  className={`grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 transition-colors hover:bg-mustard md:min-h-[76px] md:grid-cols-[120px_1fr_auto] md:px-5 md:py-2 ${i % 2 ? "bg-[#e1d5bb]" : "bg-[#e9dfc8]"}`}
                >
                  <span className="order-2 text-[20px] font-semibold tabular-nums md:order-none">{formatPrice(p.price)}</span>
                  <span className="order-1 md:order-none">
                    <span className="block text-[18px] font-semibold">{p.name}</span>
                    <span className="block text-[16px]">
                      {p.material} · {p.dimensions}
                    </span>
                  </span>
                  <span className="order-3 col-span-2 flex items-center gap-3 md:order-none md:col-span-1 md:justify-end">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-cream">
                      <LayeredObject kind={p.kind} id={`band-${p.slug}`} color={l.colour} className="w-8" />
                    </span>
                    <span className="text-[15px] font-semibold underline underline-offset-4">{t.view}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. The idea again, inverted */}
      <InvertedClose fieldClass="bg-coal text-cream" lines={[t.closeA, t.closeB]} text={t.closeText} href="/contact" label={t.closeButton} />

      <Credits ids={[l.credit]} />
    </div>
  );
}
