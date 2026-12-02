import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getSite } from "@raw/ui";
import { ButtonLink, Caption, SectionHead } from "@/components/v8/parts";
import { ProductPhoto } from "@/components/v8/ProductPhoto";
import { getProduct } from "@/content/catalog";

// v8 About: the v7 about page's arrangement in the v8 style. A photo panel beside an index column (light to
// dark, ending in neon) → "Layers included" tiles and the mission text → how it's made as an accordion of five
// stages, dark to light (radio + :has, no script; mechanics in chapters.css) → the story with highlighted facts
// → come see the printers. Stage copy, Vol. 01 and autumn 2026 are sample facts to confirm with the studio.

export const metadata: Metadata = { title: "About us" };

const index = [
  { href: "#layers", label: "Layers included", className: "bg-[#f7f7f5] text-[#111]" },
  { href: "#making", label: "How it's made", className: "bg-[#e2e2df] text-[#111]" },
  { href: "#story", label: "Our story", className: "bg-[#c9c9c5] text-[#111]" },
  { href: "#visit", label: "Visit the printers", className: "bg-[#2b2b2b] text-[#f4f4f2]" },
  { href: "#contact", label: "Say hi", className: "bg-[#39ff14] text-black" },
];

type Stage = { name: string; text: string; className: string; picture?: ReactNode };

const stages: Stage[] = [
  {
    name: "Sketch",
    text: "Every object starts on paper in our studio, with one question: what would this look like if it didn't have to fit in?",
    className: "bg-[#111] text-[#f4f4f2]",
    picture: <Image src="/media/v8/hand.webp" alt="A hand reaching down, from Michelangelo's Creation of Adam" width={707} height={1400} sizes="30vw" className="v8-mono absolute -bottom-[2%] left-1/2 h-[150%] w-auto max-w-none -translate-x-[60%]" />,
  },
  {
    name: "Model",
    text: "The sketch becomes a 3D model, split into parts a printer can build standing up, without support to cut away.",
    className: "bg-[#2b2b2b] text-[#f4f4f2]",
  },
  {
    name: "Filament",
    text: "We pick the material and the colour: rPETG for furniture, a PLA blend for decoration. You can pick the colour too.",
    className: "bg-[#5f5f5c] text-[#f4f4f2]",
  },
  {
    name: "Print",
    text: "Next door at RAW Idea, the printer lays the object down one layer at a time. A chair takes most of a day (to confirm).",
    className: "bg-[#c9c9c5] text-[#111]",
    picture: <Image src="/media/v8/robot-arm.webp" alt="RAW Idea's robotic print arm, nozzle first" width={1336} height={1800} sizes="30vw" className="v8-mono absolute -bottom-[6%] left-1/2 h-[112%] w-auto max-w-none -translate-x-[30%]" />,
  },
  {
    name: "Check",
    text: "We check every part by hand, fit the glides and caps, and leave the layer lines exactly where the printer put them.",
    className: "bg-[#f7f7f5] text-[#111]",
    picture: <ProductPhoto file={getProduct("stub-stool")!.images[0]} alt="The Stub Stool, finished" sizes="30vw" />,
  },
];

// The facts a scanning reader wants, marked like highlighter.
function Mark({ children, className = "bg-[#39ff14] text-black" }: { children: ReactNode; className?: string }) {
  return <span className={`ch-mark ${className}`}>{children}</span>;
}

export default function V8About() {
  const rawIdea = getSite("raw-idea");
  const hero = getProduct("drift-bench")!;
  const shelf = getProduct("wave-shelf")!;

  return (
    <>
      {/* 1. Photo panel beside the index column */}
      <section className="grid md:h-[calc(100svh-101px)] md:min-h-[620px] md:grid-cols-12">
        <div className="relative h-[72svh] overflow-hidden bg-[#2b2b2b] text-[#f4f4f2] md:col-span-9 md:h-full">
          <ProductPhoto file={hero.images[0]} alt={`The ${hero.name}, its printed layers catching the light`} sizes="(min-width: 768px) 75vw, 100vw" priority className="object-[60%_50%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_20/0.6),transparent_55%)] md:bg-[linear-gradient(90deg,rgb(20_20_20/0.75),rgb(20_20_20/0.25)_45%,transparent_65%)]" />
          <Caption lines={["About us", "RAW Designs"]} className="absolute left-4 top-[22px] md:left-12 md:top-[43px]" />
          <div className="absolute inset-x-4 top-[17%] md:inset-x-auto md:left-12 md:top-[24%] md:max-w-[min(48vw,720px)]">
            <h1 className="v8-display v8-layered text-[clamp(34px,10vw,48px)] md:text-[clamp(44px,4.9vw,88px)]">Who we are</h1>
            <p className="mt-5 max-w-[38ch] text-[16px] leading-snug text-[#e4e4e1] md:text-[18px]">
              RAW Designs is one of the worlds inside RAW Idea, the park that prints them.
            </p>
          </div>
          <div className="absolute bottom-[22px] left-4 md:bottom-[28px] md:left-12">
            <ButtonLink href={rawIdea.url} light>
              Visit RAW Idea
            </ButtonLink>
          </div>
        </div>

        <nav aria-label="On this page" className="grid md:col-span-3 md:grid-rows-5">
          {index.map((c, i) => (
            <a key={c.href} href={c.href} className={`v8-ui group flex h-[60px] items-center justify-between gap-3 px-4 text-[17px] font-bold md:h-auto md:items-start md:p-6 md:text-[19px] ${c.className}`}>
              <span>
                <span className="mr-3 text-[13px] tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                {c.label}
              </span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          ))}
        </nav>
      </section>

      {/* 2. Layers included: statement tiles and the mission */}
      <section id="layers" className="scroll-mt-[68px] px-4 py-20 md:px-8 md:py-28">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-12 md:grid-rows-[34svh_34svh] md:gap-3">
          <div className="col-span-2 flex min-h-[42svh] items-end bg-[#111] p-6 text-[#f4f4f2] md:col-span-7 md:row-span-2 md:min-h-0 md:p-10">
            <h2 className="v8-display text-[clamp(36px,10vw,52px)] md:text-[clamp(48px,5.4vw,96px)]">
              Layers
              <br />
              included
            </h2>
          </div>
          <div className="flex aspect-square items-end bg-[#39ff14] p-6 text-black md:col-span-5 md:aspect-auto md:p-8">
            <p className="v8-display text-[clamp(36px,10vw,52px)] md:text-[clamp(48px,5.4vw,96px)]">Raw.</p>
          </div>
          <div className="relative aspect-square overflow-hidden bg-[#1a1a1a] md:col-span-5 md:aspect-auto">
            <ProductPhoto file={shelf.images[0]} alt={`The ${shelf.name}, printed in ribs you can count`} sizes="(min-width: 768px) 40vw, 50vw" />
          </div>
        </div>
        <div className="mt-12 grid md:mt-16 md:grid-cols-12">
          <Caption lines={["The mission"]} className="text-[#5f5f5c] md:col-span-4" />
          <p className="mt-6 text-[18px] leading-[1.5] text-[#2b2b2b] md:col-span-7 md:col-start-6 md:mt-0 md:text-[21px]">
            We&apos;re here to shatter the idea that design has to fit in a box. Identity tends to fall outside the
            stereotype, and so do our objects. Every piece starts as a sketch in our own studio, not in a supplier&apos;s
            catalogue. Then it goes next door to RAW Idea and comes off a printer one line of material at a time, thousands
            of times over. We don&apos;t sand the layers away. Run your hand along a Drift Bench and you feel them; hold a
            Spiral Vase to the light and you see them. They&apos;re the proof that it was made, and made for you.
          </p>
        </div>
      </section>

      {/* 3. How it's made: five stages, dark to light */}
      <section id="making" className="scroll-mt-[68px] bg-[#0b0b0b] px-4 py-20 text-[#f4f4f2] md:px-8 md:py-28">
        <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-12 md:items-end">
          <h2 className="v8-display text-[clamp(30px,8.4vw,40px)] md:col-span-6 md:text-[clamp(36px,3.6vw,64px)]">From sketch to your door</h2>
          <p className="max-w-[46ch] text-[16px] leading-relaxed text-[#bdbdba] md:col-span-5 md:col-start-8">
            Five steps, and only one of them happens in a factory. Open each one to see what happens to a piece on its way to
            you.
          </p>
        </div>
        <div className="ch-acc v8-acc">
          {stages.map((s, i) => (
            <div key={s.name} className={`ch-acc__panel ${s.className}`}>
              <input type="radio" name="v8-stage" id={`v8-stage-${i}`} defaultChecked={i === 0} aria-label={s.name} />
              <label htmlFor={`v8-stage-${i}`} className="ch-acc__sliver">
                <span>
                  {String(i + 1).padStart(2, "0")} {s.name}
                </span>
              </label>
              <div className={`ch-acc__body ${s.picture ? "md:grid-cols-2" : ""}`}>
                <div className="flex flex-col justify-between p-6 md:p-10">
                  <div>
                    <span className="text-[14px] font-semibold tracking-[0.2em] text-[#39ff14] [text-shadow:0_0_1px_rgb(0_0_0/0.4)]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="v8-display mt-4 text-[32px] md:text-[44px]">{s.name}</h3>
                  </div>
                  <p className="mt-6 max-w-[36ch] text-[17px] leading-relaxed md:text-[18px]">{s.text}</p>
                </div>
                {s.picture && <div className="relative hidden overflow-hidden bg-[#161616] md:block">{s.picture}</div>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Our story, with highlighted facts */}
      <section id="story" className="scroll-mt-[68px] px-4 py-20 md:px-8 md:py-28">
        <SectionHead title="Our story" />
        <p className="hyphens-auto text-[20px] font-bold leading-[1.4] md:columns-2 md:gap-12 md:text-[clamp(20px,1.6vw,24px)]" lang="en">
          RAW Designs is the in-house design label of <Mark className="bg-[#111] text-[#f4f4f2]">RAW Idea</Mark>, a
          manufacturing park that prints everything from boats to bookends. We design furniture and objects for people whose
          taste doesn&apos;t fit a stereotype, and we take that seriously, even when the objects don&apos;t. Our first
          collection, <Mark>Vol. 01</Mark>, arrives in <Mark className="bg-[#d6d6d2]">autumn 2026</Mark> in three parts:
          Interior, Decoration and Office. Most pieces are printed in <Mark>rPETG</Mark>, a tough plastic that can come from
          recycled bottles. We <Mark className="bg-[#111] text-[#f4f4f2]">print to order</Mark>, so nothing waits in a
          warehouse and every piece can come in the colour you pick. The layers stay, because they show how it was made.{" "}
          <Link href="#contact" className="ch-mark bg-[#39ff14] text-black underline-offset-4 hover:underline">
            Want something printed that doesn&apos;t exist yet? Tell us.
          </Link>
        </p>
      </section>

      {/* 5. Come see the printers: a tile cropped from a longer row */}
      <section id="visit" className="scroll-mt-[68px] overflow-hidden pb-20 md:pb-28">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-12 md:gap-3">
          <div className="relative hidden h-[380px] overflow-hidden bg-[#3c3c3c] md:col-span-3 md:block">
            <Image src="/media/v8/hero-mirrors.webp" alt="RAW Idea's print robot on its plinth" fill sizes="25vw" className="object-cover object-[50%_50%]" />
          </div>
          <div className="col-span-2 mx-4 flex min-h-[320px] flex-col justify-center bg-[#111] p-6 text-[#f4f4f2] md:col-span-7 md:mx-0 md:h-[380px] md:p-12">
            <Caption lines={["Next door"]} className="text-[#a3a3a0]" />
            <h2 className="v8-display mt-6 text-[clamp(28px,7vw,36px)] md:text-[clamp(32px,3vw,52px)]">Come see the printers</h2>
            <p className="mt-4 max-w-[48ch] text-[17px] leading-snug text-[#d9d9d6]">
              Every RAW Designs piece is printed at RAW Idea, the park next door. The machines that print our chairs also
              print boats.
            </p>
            <div className="mt-8">
              <ButtonLink href={rawIdea.url} light>
                Visit RAW Idea
              </ButtonLink>
            </div>
          </div>
          <div className="mr-4 hidden h-[380px] bg-[#39ff14] md:col-span-2 md:-mr-0 md:block" />
        </div>
      </section>
    </>
  );
}
