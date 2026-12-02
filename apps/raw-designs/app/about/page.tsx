import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { getSite } from "@raw/ui";
import { Credits } from "@/components/chapters/Credits";
import { Reveal } from "@/components/chapters/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Why RAW Designs exists: design that doesn't fit in a box.",
};

// About (v7 colour chapters): a photo panel beside a swatch column that is also the page's index →
// statement tiles → the making as an accordion, dark to light → the story with highlighted facts →
// the action tile. English only for now, like the old about page.

const step = (i: number) => ({ "--i": i }) as CSSProperties;

// The swatch column: each block is the ground colour of the chapter it links to, light to dark.
const chapters = [
  { href: "#layers", label: "Layers included", className: "bg-cream text-coal" },
  { href: "#making", label: "How it's made", className: "bg-mustard text-coal" },
  { href: "#story", label: "Our story", className: "bg-red text-coal" },
  { href: "#visit", label: "Visit the printers", className: "bg-green text-cream" },
  { href: "/contact", label: "Say hi", className: "bg-coal text-cream" },
];

// Dark to light, one stage per panel. Copy is sample text to confirm with the studio.
const stages = [
  {
    name: "Sketch",
    text: "Every object starts on paper in our studio, with one question: what would this look like if it didn't have to fit in?",
    className: "bg-coal text-cream",
    photo: { src: "/media/chapters/design-for-a-chair.jpg", alt: "A watercolour design for a wooden side chair, about 1820", blend: true },
  },
  {
    name: "Model",
    text: "The sketch becomes a 3D model, split into parts a printer can build standing up, without support to cut away.",
    className: "bg-blue text-cream",
  },
  {
    name: "Filament",
    text: "We pick the material and the colour: rPETG for furniture, a PLA blend for decoration. You can pick the colour too.",
    className: "bg-green text-cream",
    photo: { src: "/media/chapters/pla-filament.jpg", alt: "A spool of white PLA filament in its bag", blend: false },
  },
  {
    name: "Print",
    text: "Next door at RAW Idea, the printer lays the object down one layer at a time. A chair takes most of a day (to confirm).",
    className: "bg-red text-coal",
    photo: { src: "/media/chapters/print-timelapse-poster.jpg", alt: "A 3D printer building a grey object layer by layer", blend: false },
  },
  {
    name: "Check",
    text: "We check every part by hand, fit the glides and caps, and leave the layer lines exactly where the printer put them.",
    className: "bg-cream text-coal",
  },
];

// The story, with the facts a scanning reader wants marked in flat highlighter colours.
function Mark({ children, className }: { children: ReactNode; className: string }) {
  return <span className={`ch-mark ${className}`}>{children}</span>;
}

export default function AboutPage() {
  const rawIdea = getSite("raw-idea");

  return (
    <div className="chapters">
      <Reveal />

      {/* 1. Hero: photo panel beside a swatch column that indexes the page */}
      <section className="grid gap-0 bg-cream p-2 md:h-[calc(100svh-97px)] md:min-h-[620px] md:grid-cols-12 md:p-[10px]">
        <div className="relative h-[64svh] overflow-hidden rounded-[12px] md:col-span-10 md:h-full">
          <Image
            src="/media/chapters/printed-layers.jpg"
            alt="Close-up of a small 3D-printed boat in pale filament, with the layer lines visible along its hull"
            fill
            priority
            sizes="(min-width: 768px) 84vw, 100vw"
            className="object-cover"
          />
          <h1 className="absolute inset-x-0 top-[12%] px-4 text-center font-serif text-[12vw] leading-[0.95] text-coal md:text-[clamp(72px,8.6vw,132px)]">
            <span className="block">Why we</span>
            <span className="block">print</span>
          </h1>
          <p className="absolute bottom-9 left-7 hidden max-w-[32ch] bg-cream p-4 text-[18px] leading-snug text-coal md:block">
            RAW Designs is one of the worlds inside RAW Idea, the park that prints them.
          </p>
          <a
            href={rawIdea.url}
            className="wordmark absolute bottom-9 left-1/2 inline-grid h-14 -translate-x-1/2 place-items-center bg-mustard px-7 text-xl text-coal transition-colors hover:bg-coal hover:text-mustard"
          >
            Visit RAW Idea
          </a>
        </div>

        <nav aria-label="On this page" className="grid md:col-span-2 md:grid-rows-5">
          {chapters.map((c) => (
            <a key={c.href} href={c.href} className={`flex h-[52px] items-center px-4 text-[19px] font-bold transition-[padding] hover:pl-6 md:h-auto md:items-start md:p-5 ${c.className}`}>
              {c.label}
            </a>
          ))}
        </nav>
        <p className="px-2 pt-6 text-[17px] leading-snug text-coal md:hidden">
          RAW Designs is one of the worlds inside RAW Idea, the park that prints them.
        </p>
      </section>

      {/* 2. Statement tiles */}
      <section id="layers" className="scroll-mt-16 bg-cream p-2 text-coal md:p-2">
        <div className="grid grid-cols-2 gap-[6px] md:grid-cols-12 md:grid-rows-[38svh_38svh] md:gap-2">
          <div data-reveal className="col-span-2 flex h-[46svh] items-end bg-coal p-5 text-cream md:col-span-8 md:row-span-2 md:h-auto">
            <h2 className="giant text-[17vw] leading-[0.86] md:text-[clamp(64px,9vw,132px)]">
              <span className="block">Layers</span>
              <span className="block">included</span>
            </h2>
          </div>
          <div data-reveal style={step(1)} className="flex aspect-square items-end overflow-hidden bg-mustard p-5 md:col-span-4 md:aspect-auto">
            <p className="giant text-[17vw] leading-[0.86] md:text-[clamp(64px,9vw,132px)]">Raw.</p>
          </div>
          <div data-reveal style={step(2)} className="relative aspect-square md:col-span-4 md:aspect-auto">
            <Image
              src="/media/chapters/printed-objects.jpg"
              alt="Small 3D-printed objects in pale and brown filament on a table next to a tape measure"
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="col-span-2 px-2 py-10 md:col-span-12 md:grid md:grid-cols-12 md:px-0 md:py-0">
            <p data-reveal className="text-[18px] leading-[1.35] md:col-span-6 md:col-start-7 md:p-10 md:text-[clamp(1.375rem,1.7vw,1.5rem)]">
              We&apos;re here to shatter the idea that design has to fit in a box. Identity tends to fall outside the
              stereotype, and so do our objects. Every piece starts as a sketch in our own studio, not in a supplier&apos;s
              catalogue. Then it goes next door to RAW Idea and comes off a printer one line of material at a time,
              thousands of times over. We don&apos;t sand the layers away. Run your hand along a Layer Desk and you feel
              them; hold a Loud Vase to the light and you see them. They&apos;re the proof that it was made, and made for
              you.
            </p>
          </div>
        </div>
      </section>

      {/* 3. How it's made: accordion of panels, dark to light (radio inputs + :has, works without script) */}
      <section id="making" className="scroll-mt-16 bg-mustard px-4 py-24 text-coal md:px-6 md:py-32">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 data-reveal className="wordmark text-[9vw] md:col-span-5 md:text-[clamp(36px,4vw,60px)]">
            From sketch to your door
          </h2>
          <p data-reveal style={step(1)} className="max-w-[46ch] text-[18px] leading-relaxed md:col-span-5 md:col-start-7">
            Five steps, and only one of them happens in a factory. Open each one to see what happens to a piece on its
            way to you.
          </p>
        </div>

        <div data-reveal style={step(2)} className="ch-acc mt-16">
          {stages.map((s, i) => (
            <div key={s.name} className={`ch-acc__panel ${s.className}`}>
              <input type="radio" name="stage" id={`stage-${i}`} defaultChecked={i === 0} aria-label={s.name} />
              <label htmlFor={`stage-${i}`} className="ch-acc__sliver">
                <span>{s.name}</span>
              </label>
              <div className={`ch-acc__body ${s.photo ? "md:grid-cols-2" : ""}`}>
                <div className="flex flex-col justify-between p-6 md:p-8">
                  <h3 className="wordmark text-[28px] md:text-[40px]">{s.name}</h3>
                  <p className="mt-6 max-w-[36ch] text-[17px] leading-relaxed md:text-[18px]">{s.text}</p>
                </div>
                {s.photo && (
                  <div className={`relative hidden md:block ${s.photo.blend ? "bg-cream" : ""}`}>
                    <Image
                      src={s.photo.src}
                      alt={s.photo.alt}
                      fill
                      sizes="30vw"
                      className={s.photo.blend ? "object-contain p-6 mix-blend-multiply" : "object-cover"}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. The story, with highlighted facts */}
      <section id="story" className="scroll-mt-16 bg-red px-[18px] py-[120px] text-coal md:px-6">
        <p
          data-reveal
          className="hyphens-auto text-[20px] font-bold leading-[1.3] md:columns-2 md:gap-8 md:text-justify md:text-[clamp(20px,1.6vw,24px)] md:leading-[1.3]"
          lang="en"
        >
          <span>RAW Designs</span> is the in-house design label of <Mark className="bg-cream">RAW Idea</Mark>, a manufacturing
          park that prints everything from boats to bookends. We design furniture and objects for people whose taste
          doesn&apos;t fit a stereotype, and we take that seriously, even when the objects don&apos;t. Our first collection,{" "}
          <Mark className="bg-mustard">Vol. 01</Mark>, arrives in <Mark className="bg-cream">autumn 2026</Mark> in three parts:
          Interior, Decoration and Office. Most pieces are printed in <Mark className="bg-mustard">rPETG</Mark>, a tough
          plastic that can come from recycled bottles. We <Mark className="bg-blue text-cream">print to order</Mark>, so
          nothing waits in a warehouse and every piece can come in the colour you pick. The layers stay, because they show
          how it was made.{" "}
          <Link href="/contact" className="ch-mark bg-coal text-cream underline-offset-4 hover:underline">
            Want something printed that doesn&apos;t exist yet? Tell us.
          </Link>
        </p>
      </section>

      {/* 5. The action tile, cropped from a longer row */}
      <section id="visit" className="scroll-mt-16 overflow-hidden bg-green py-16 md:py-24">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-3">
          <div data-reveal className="relative hidden h-[360px] md:col-span-2 md:-ml-6 md:block">
            <Image src="/media/chapters/printer-farm.jpg" alt="Rows of desktop 3D printers on white shelves" fill sizes="20vw" className="object-cover" />
          </div>
          <div data-reveal style={step(1)} className="col-span-2 mx-4 flex min-h-[300px] flex-col justify-center bg-mustard p-6 text-coal md:col-span-8 md:mx-0 md:h-[360px] md:p-10">
            <h2 className="wordmark text-[28px] md:text-[40px]">Come see the printers</h2>
            <p className="mt-3 max-w-[48ch] text-[17px] leading-snug">
              Every RAW Designs piece is printed at RAW Idea, the park next door. The machines that print our chairs also
              print boats.
            </p>
            <a
              href={rawIdea.url}
              className="wordmark mt-6 inline-grid h-14 w-full place-items-center bg-coal px-7 text-xl text-cream transition-colors hover:bg-cream hover:text-coal md:w-fit"
            >
              Visit RAW Idea
            </a>
          </div>
          <div data-reveal style={step(2)} className="relative ml-4 h-[120px] md:hidden">
            <Image src="/media/chapters/printer-farm.jpg" alt="" fill sizes="50vw" className="object-cover" />
          </div>
          <div data-reveal style={step(2)} className="mr-4 h-[120px] bg-blue md:col-span-2 md:-mr-6 md:h-[360px]" />
        </div>
      </section>

      <Credits ids={["printedLayers", "printedObjects", "chairDesign", "plaFilament", "timelapse", "printerFarm"]} />
    </div>
  );
}
