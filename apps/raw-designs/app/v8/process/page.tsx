import type { Metadata } from "next";
import Image from "next/image";
import { Band, ButtonLink, Caption, PageOpener, SectionHead, TextLink } from "@/components/v8/parts";
import { ProductPhoto } from "@/components/v8/ProductPhoto";
import { formatPrice, getProduct } from "@/content/catalog";

// v8 Process: from drawing to doorstep. The opener has the hand of the idea reaching in; the three steps
// (from the v7 "How it works" chapter, inspiration 2/process.png) sit on the black strip; then the machine
// close up beside the copy, and the facts. Layer height, materials and lead time are sample facts to confirm.

export const metadata: Metadata = { title: "Process" };

const chair = getProduct("flame-chair")!;

const steps = [
  {
    n: "01",
    title: "Drawn",
    text: "Chairs have been drawn like this for two hundred years. Ours start the same way, by hand, in-house.",
    note: "The idea is human",
  },
  {
    n: "02",
    title: "Printed",
    text: "Then a printer lays it down, one layer at a time, for hours. Next door at RAW Idea.",
    note: "The machine makes it real",
  },
  {
    n: "03",
    title: "Yours",
    text: "It leaves the printer with every layer showing. That's the point, not a flaw.",
    note: `${chair.name}, ${formatPrice(chair.price)}`,
  },
];

const facts = [
  { value: "0.2 mm", label: "Layer height" },
  { value: "rPETG + PLA", label: "Materials" },
  { value: "1–2 weeks", label: "From order to door" },
  { value: "Next door", label: "Printed at RAW Idea" },
];

function StepPicture({ n }: { n: string }) {
  if (n === "01")
    return <Image src="/media/v8/hand.webp" alt="A hand reaching down, from Michelangelo's Creation of Adam" width={707} height={1400} className="v8-mono absolute -bottom-[2%] left-1/2 h-[175%] w-auto max-w-none -translate-x-[64%]" />;
  if (n === "02")
    return <Image src="/media/v8/robot-arm.webp" alt="RAW Idea's robotic print arm, nozzle first" width={1336} height={1800} className="v8-mono absolute -bottom-[6%] left-1/2 h-[112%] w-auto max-w-none -translate-x-[28%]" />;
  return <ProductPhoto file={chair.images[0]} alt={chair.name} sizes="(min-width: 768px) 30vw, 100vw" />;
}

export default function V8Process() {
  return (
    <>
      <PageOpener
        caption={["Drawn by hand", "printed by machine"]}
        title={
          <>
            From drawing
            <br />
            to doorstep
          </>
        }
        lead="Every piece starts as a sketch at RAW Designs and leaves RAW Idea's printers one layer at a time."
        actions={[
          { href: "/v8/shop", label: "Shop the collection" },
          { href: "/v8/mission", label: "Why we print" },
        ]}
        corner={["Three steps", "one object"]}
        visual={
          <Image
            src="/media/v8/hand.webp"
            alt="A human hand reaching down, from Michelangelo's Creation of Adam"
            width={707}
            height={1400}
            priority
            className="v8-mono absolute -top-[4%] left-[60%] h-[112%] w-auto max-w-none -translate-x-1/2 md:-top-[8%] md:left-[46%] md:h-[86%]"
          />
        }
      />

      {/* The three steps on the black strip */}
      <Band>
        <ol className="grid divide-y divide-[#2a2a2a] md:grid-cols-3 md:divide-x md:divide-y-0">
          {steps.map((s) => (
            <li key={s.n} className="flex flex-col px-4 pb-10 pt-8 md:px-8 md:pb-14 md:pt-10">
              <span className="text-[14px] font-semibold tracking-[0.2em] text-[#39ff14]">{s.n}</span>
              <div className={`relative mt-6 aspect-[4/3] overflow-hidden bg-[#161616]`}>
                <StepPicture n={s.n} />
              </div>
              <h2 className="v8-display mt-8 text-[clamp(32px,2.8vw,48px)]">{s.title}</h2>
              <p className="mt-4 max-w-[36ch] text-[17px] leading-relaxed text-[#d9d9d6]">{s.text}</p>
              <Caption lines={[s.note]} className="mt-6 text-[#a3a3a0]" />
            </li>
          ))}
        </ol>
      </Band>

      {/* The machine close up beside the copy, as the STANQ "precision" band */}
      <section className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-20 md:px-12 md:py-28">
          <h2 className="v8-display text-[clamp(32px,9vw,44px)] md:text-[clamp(40px,3.8vw,68px)]">
            Layer
            <br />
            by layer
          </h2>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-[#3a3a3a] md:text-[19px]">
            A bead of plastic thinner than a matchstick, laid down thousands of times. We leave the layer lines on so you
            can see how it was made.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href="/v8/shop">Pick your object</ButtonLink>
            <TextLink href="/v8/misprints">When a layer slips</TextLink>
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden bg-[#3c3c3c] md:min-h-[640px]">
          <Image
            src="/media/v8/hero-mirrors.webp"
            alt="The print robot on its plinth, close up"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="scale-[1.45] object-cover object-[50%_55%]"
          />
        </div>
      </section>

      {/* Facts */}
      <section className="px-4 pb-24 md:px-8 md:pb-32">
        <SectionHead title="The numbers" note="Sample figures until the first pieces are measured." />
        <dl className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          {facts.map((f) => (
            <div key={f.label} className="flex min-h-[180px] flex-col justify-between bg-[#f7f7f5] p-5 md:min-h-[220px]">
              <dt className="text-[14px] text-[#5f5f5c]">{f.label}</dt>
              <dd className="v8-display text-[clamp(22px,2vw,36px)]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
