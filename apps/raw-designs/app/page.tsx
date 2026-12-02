import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { AddToCart } from "@/components/AddToCart";
import { LayeredChair } from "@/components/chapters/LayeredChair";
import { Reveal } from "@/components/chapters/Reveal";
import { formatPrice, getProduct, products } from "@/content/catalog";
import type { Dictionary } from "@/content/i18n";
import { asset } from "@/lib/asset";
import { getDictionary } from "@/lib/locale";

// Homepage (v7): "Colour chapters", dealt by tasteskill with the brand palette and faces kept.
// Every section is one layer of colour stacked on the last; the hero headline is cut where the print stops.
// The v6 poster homepage lives in /snapshots.

type HomeText = Dictionary["home"];

const chair = getProduct("flame-chair")!;
const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

// One stagger step per element inside a section.
const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M12 36L36 12M16 12H36V32" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" />
    </svg>
  );
}

/* ---------- 1. Hero: waterline headline ---------- */

function HeroTitle({ t, as: Tag, hidden = false, className }: { t: HomeText; as: "h1" | "div"; hidden?: boolean; className: string }) {
  return (
    <Tag className={`ch-hero__title ${className}`} aria-hidden={hidden || undefined}>
      <span className="ch-hero__stack">
        {/* The lower copy only needs the line the seam cuts; an empty line keeps the spacing. */}
        <span className="ch-line">{hidden ? <span>&nbsp;</span> : <span>{t.line1}</span>}</span>
        <span className="ch-line">
          <span>{t.line2}</span>
        </span>
      </span>
    </Tag>
  );
}

function Hero({ t }: { t: HomeText }) {
  return (
    <section className="ch-hero">
      <div className="ch-hero__top">
        <HeroTitle t={t} as="h1" className="ch-hero__title--above" />
      </div>
      <div className="ch-hero__bottom">
        <HeroTitle t={t} as="div" hidden className="ch-hero__title--below" />
      </div>

      <Link
        href="/shop"
        className="ch-hero__after wordmark absolute right-4 top-4 z-10 inline-flex h-11 items-center bg-mustard px-4 text-lg text-coal transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coal md:right-7 md:top-7 md:h-14 md:px-6 md:text-2xl"
      >
        {t.shop}
      </Link>

      <p className="ch-hero__after absolute inset-x-4 bottom-8 z-10 max-w-[34ch] text-balance text-[17px] font-semibold leading-snug text-cream md:inset-x-0 md:bottom-10 md:mx-auto md:max-w-[46ch] md:text-center md:text-[20px]">
        {t.lead}
      </p>
    </section>
  );
}

/* ---------- 2. Showcase: one photograph cut across a board of tiles ---------- */

type Tile = { kind: "photo" } | { kind: "tile"; className: string; span?: number; content: ReactNode; href?: string };

function boards(t: HomeText) {
  const photo: Tile = { kind: "photo" };
  const heading = (span?: number): Tile => ({
    kind: "tile",
    span,
    className: "bg-red text-coal",
    content: <h2 className="wordmark text-[clamp(1.75rem,6vw,2.4rem)] md:text-[2.6vw]">{t.boardHeading}</h2>,
  });
  const fact = (text: string, className: string): Tile => ({
    kind: "tile",
    className,
    content: <p className="text-[15px] font-semibold leading-snug md:text-[14px] lg:text-[18px]">{text}</p>,
  });
  const action: Tile = {
    kind: "tile",
    href: "/shop",
    className: "bg-mustard text-coal transition-colors duration-200 hover:bg-coal hover:text-mustard",
    content: (
      <span className="flex h-full flex-col justify-between">
        <span className="wordmark text-[clamp(1.25rem,4.5vw,1.75rem)] md:text-[1.9vw]">{fill(t.shopAll, { n: products.length })}</span>
        <Arrow className="h-8 w-8 self-end md:h-10 md:w-10" />
      </span>
    ),
  };
  const f1 = fact(t.facts3[0], "bg-green text-cream");
  const f2 = fact(t.facts3[1], "bg-blue text-cream");
  const f3 = fact(t.facts3[2], "bg-coal text-cream");

  // 6 × 4 on desktop, 3 × 6 on a phone. Colour tiles never touch each other.
  return {
    desktop: [
      heading(), photo, photo, f1, photo, photo,
      photo, photo, photo, photo, photo, f2,
      photo, f3, photo, photo, photo, photo,
      photo, photo, photo, photo, action, photo,
    ] as Tile[],
    phone: [
      heading(2), photo,
      photo, photo, f1,
      photo, photo, photo,
      f2, photo, photo,
      photo, photo, photo,
      photo, action, photo,
    ] as Tile[],
  };
}

function Board({ tiles, alt, className }: { tiles: Tile[]; alt: string; className: string }) {
  return (
    <div className={`relative ${className}`}>
      <Image src="/media/chapters/printer-farm.jpg" alt={alt} fill sizes="100vw" className="object-cover" />
      {tiles.map((tile, i) => {
        // Each cell carries a 4px border in the ground colour: together they make the 8px gaps.
        const frame = "relative border-4 border-cream";
        if (tile.kind === "photo") return <div key={i} className={`${frame} aspect-square`} />;
        const cell = tile.span === 2 ? `${frame} col-span-2` : `${frame} aspect-square`;
        const inner = <div className="h-full p-3 md:p-4">{tile.content}</div>;
        return tile.href ? (
          <Link key={i} href={tile.href} className={`${cell} block ${tile.className}`}>
            {inner}
          </Link>
        ) : (
          <div key={i} className={`${cell} ${tile.className}`}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

function Showcase({ t }: { t: HomeText }) {
  const { desktop, phone } = boards(t);
  return (
    <section className="bg-cream px-3 pb-10 pt-3 text-coal md:px-5 md:pb-14 md:pt-5">
      <div data-reveal>
        <Board tiles={desktop} alt={t.altFarm} className="hidden grid-cols-6 md:grid" />
        <Board tiles={phone} alt={t.altFarm} className="grid grid-cols-3 md:hidden" />
      </div>
      <p data-reveal style={step(1)} className="mt-4 px-1 text-[14px]">
        {t.pictured}
      </p>
    </section>
  );
}

/* ---------- 3. How it works: tiles that grow ---------- */

function HowItWorks({ t }: { t: HomeText }) {
  return (
    <section className="bg-blue px-4 py-24 text-cream md:px-6 md:py-32">
      <div className="relative">
        <h2
          data-reveal
          className="wordmark mb-8 max-w-[14ch] text-[30px] md:absolute md:left-0 md:top-0 md:mb-0 md:text-[clamp(2.5rem,3.4vw,3.25rem)]"
        >
          {t.howHeading}
        </h2>

        <div className="grid gap-7 md:grid-cols-12 md:items-end md:gap-[10px]">
          <div data-reveal style={step(1)} className="md:col-span-3">
            <div className="relative h-[34vw] bg-cream md:h-[30vh]">
              <Image
                src="/media/chapters/design-for-a-chair.jpg"
                alt={t.altDrawing}
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="object-contain p-1 mix-blend-multiply"
              />
            </div>
          </div>
          <div data-reveal style={step(2)} className="md:col-span-4">
            <div className="relative h-[46vw] bg-red md:h-[44vh]">
              <video
                className="absolute inset-[8%] h-[84%] w-[84%] object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={asset("/media/chapters/print-timelapse-poster.jpg")}
                aria-hidden
              >
                <source src={asset("/media/chapters/print-timelapse.webm")} type="video/webm" />
              </video>
            </div>
          </div>
          <div data-reveal style={step(3)} className="md:col-span-5">
            <div className="ch-picker relative grid h-[62vw] place-items-center bg-cream md:h-[60vh]">
              <LayeredChair id="stage" className="h-[86%] w-auto max-w-[90%]" />
            </div>
          </div>
        </div>

        <ol className="mt-5 grid gap-7 md:grid-cols-12 md:gap-[10px]">
          {t.stages.map((s, i) => (
            <li key={s.name} data-reveal style={step(i + 1)} className={["md:col-span-3", "md:col-span-4", "md:col-span-5"][i]}>
              <p className="text-[20px] font-semibold">{s.name}</p>
              <p className="mt-1 max-w-[40ch] text-[16px] leading-relaxed">{s.text}</p>
              <p className="mt-2 text-[14px]">{s.note ?? `${chair.name}, ${formatPrice(chair.price)}`}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4. The live thing: pick a filament (works without script, via :has in chapters.css) ---------- */

const filaments = [
  { id: "red", swatch: "bg-red" },
  { id: "blue", swatch: "bg-blue" },
  { id: "green", swatch: "bg-[#2f7a4a]" },
  { id: "mustard", swatch: "bg-mustard" },
  { id: "cream", swatch: "bg-cream" },
] as const;

function FilamentPicker({ t }: { t: HomeText }) {
  return (
    <section className="ch-picker bg-coal px-4 py-24 text-cream md:px-6 md:py-32">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <h2 data-reveal className="wordmark text-[30px] md:text-[clamp(2.5rem,3.4vw,3.25rem)]">
            {t.pickerHeading}
          </h2>
          <p data-reveal style={step(1)} className="mt-4 max-w-[38ch] text-[18px] leading-relaxed">
            {t.pickerText}
          </p>

          <fieldset data-reveal style={step(2)} className="mt-8">
            <legend className="text-[14px] font-semibold">{fill(t.pickerLegend, { name: chair.name })}</legend>
            <div className="mt-3 flex flex-wrap gap-4">
              {filaments.map((f) => (
                <label key={f.id} className="ch-swatch relative flex cursor-pointer flex-col items-center gap-2">
                  <input type="radio" name="filament" id={`fil-${f.id}`} value={f.id} defaultChecked={f.id === "red"} />
                  <span className={`ch-swatch__dot ${f.swatch}`} />
                  <span className="text-[14px]">{t.filaments[f.id]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <p data-reveal style={step(3)} className="mt-8 text-[18px]" aria-live="polite">
            {fill(t.pickerBefore, { name: chair.name })}{" "}
            {filaments.map((f) => (
              <span key={f.id} data-c={f.id} className="ch-fil-name font-semibold">
                {t.filaments[f.id].toLocaleLowerCase()}
              </span>
            ))}
            {t.pickerAfter} <span className="font-semibold">{formatPrice(chair.price)}</span>
          </p>
          <div data-reveal style={step(4)} className="mt-5 max-w-sm">
            <AddToCart slug={chair.slug} className="bg-mustard text-coal hover:bg-cream" />
          </div>
        </div>

        <div data-reveal style={step(2)} className="md:col-span-7">
          <LayeredChair id="picker" className="mx-auto w-full max-w-[640px]" />
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. List: one object per poster line ---------- */

function Catalogue({ t }: { t: HomeText }) {
  return (
    <section className="bg-cream px-4 py-20 text-coal md:px-6">
      <h2 data-reveal className="wordmark text-[30px] md:text-[clamp(2.5rem,3.4vw,3.25rem)]">
        {t.listHeading}
      </h2>
      <ul className="mt-10">
        {products.map((p, i) => (
          <li key={p.slug} data-reveal style={step(i % 4)}>
            <Link
              href={`/shop/${p.slug}`}
              className="group flex flex-col py-2 transition-colors duration-150 hover:text-red focus-visible:text-red md:flex-row md:items-baseline md:justify-between md:gap-6"
            >
              <span className="giant text-[12vw] leading-none md:text-[clamp(64px,8.5vw,150px)]">{p.name}</span>
              <span className="mb-5 mt-1.5 text-[15px] font-semibold tabular-nums md:mb-0 md:mt-0 md:text-[20px]">
                {formatPrice(p.price)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 6. About: wide photo, colour tile, facts ---------- */

function About({ t }: { t: HomeText }) {
  return (
    <section className="bg-green px-4 py-24 text-cream md:px-6 md:py-32">
      <h2 data-reveal className="wordmark text-[9vw] md:text-[clamp(2.5rem,4vw,3.75rem)]">
        {t.aboutHeading}
      </h2>
      <p data-reveal style={step(1)} className="mt-6 max-w-[46ch] text-[18px] leading-relaxed md:text-[22px]">
        {t.aboutLead}
      </p>

      <div className="mt-[72px] grid gap-4 md:grid-cols-12">
        <figure data-reveal style={step(2)} className="relative md:col-span-8">
          <div className="relative aspect-[4/3] md:aspect-[16/10]">
            <Image src="/media/chapters/extruder.jpg" alt={t.altExtruder} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="bg-cream p-5 text-[16px] leading-snug text-coal md:absolute md:right-0 md:top-0 md:w-[320px]">
            {t.aboutCaption}
          </figcaption>
        </figure>

        <div data-reveal style={step(3)} className="md:col-span-4">
          <div className="grid aspect-[3/2] place-items-center bg-mustard p-6 text-coal md:aspect-[4/3]">
            {/* The park as one shape, with a dot where the printing happens. */}
            <svg viewBox="0 0 200 140" className="h-full w-full" role="img" aria-label={t.mapAria}>
              <path d="M20 40C20 24 34 14 52 16L150 22C170 24 182 38 180 58L174 104C172 120 158 128 140 126L44 120C28 118 18 104 18 88Z" fill="#1a1210" />
              <circle cx="100" cy="58" r="9" fill="#f1e8d4" />
              <text x="100" y="90" fill="#f1e8d4" fontSize="14" fontWeight="600" textAnchor="middle">
                RAW Idea
              </text>
            </svg>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 text-[14px]">
            {t.facts.map(([term, value]) => (
              <div key={term}>
                <dt className="font-semibold">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. CTA: one word is the button ---------- */

function Cta({ t }: { t: HomeText }) {
  // Sized so the word spans the width whatever its length in each language.
  const size = Math.min(29, 174 / t.ctaWord.length);
  return (
    <Link
      href="/shop"
      className="group relative flex h-[46svh] flex-col justify-between overflow-hidden bg-mustard px-4 pb-6 pt-5 text-coal hover:bg-coal hover:text-mustard focus-visible:bg-coal focus-visible:text-mustard md:h-[60svh] md:px-6"
    >
      <span className="flex items-start justify-between gap-6">
        <span className="max-w-[30ch] text-[17px] font-semibold leading-snug md:text-[20px]">{t.ctaText}</span>
        <Arrow className="h-8 w-8 shrink-0 md:h-12 md:w-12" />
      </span>
      <span className="giant block leading-[0.75]" style={{ fontSize: `min(${size}vw, 52svh)` }}>
        {t.ctaWord}
      </span>
    </Link>
  );
}

/* ---------- Credits for the found pictures (replace with our own photography) ---------- */

const credits = [
  ["3D printer farm at Hackerspace Wrocław", "Majabojarska", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:3D_printer_farm_at_Hackerspace_Wroc%C5%82aw.jpg"],
  ["Design for a Chair", "Gillows of Lancaster and London (The Met)", "CC0", "https://commons.wikimedia.org/wiki/File:Design_for_a_Chair_MET_DP807029.jpg"],
  ["3D printing time-lapse 2026", "BoardGamesN3Dprint", "CC0", "https://commons.wikimedia.org/wiki/File:3D_printing_time-lapse_2026.webm"],
  ["Extruder, complete", "syvwlch", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Extruder,_complete_(5813276256).jpg"],
];

function Credits({ t }: { t: HomeText }) {
  return (
    <p className="bg-coal px-4 py-6 text-[14px] leading-relaxed text-cream md:px-6">
      {t.pictures}{" "}
      {credits.map(([title, by, licence, href], i) => (
        <span key={title}>
          <a href={href} className="underline underline-offset-2 hover:text-mustard">
            “{title}”
          </a>{" "}
          by {by}, {licence}
          {i < credits.length - 1 ? " · " : `, ${t.via}`}
        </span>
      ))}
    </p>
  );
}

export default async function Home() {
  const { dict } = await getDictionary();
  const t = dict.home;

  return (
    <div className="chapters">
      <Reveal />
      <Hero t={t} />
      <Showcase t={t} />
      <HowItWorks t={t} />
      <FilamentPicker t={t} />
      <Catalogue t={t} />
      <About t={t} />
      <Cta t={t} />
      <Credits t={t} />
    </div>
  );
}
