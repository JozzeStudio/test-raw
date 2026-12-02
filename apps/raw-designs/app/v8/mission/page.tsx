import type { Metadata } from "next";
import Image from "next/image";
import { getSite } from "@raw/ui";
import { Band, ButtonLink, Caption, PageOpener } from "@/components/v8/parts";

// v8 Mission: why we print. The opener is the hand reaching for the print arm (inspiration 2/mission2.png);
// then the mission large, three beliefs on the black strip, and RAW Idea's print arm beside the facts
// (from the v7 About chapter, inspiration 2/mission.png). Layer height and lead time are sample facts to confirm.

export const metadata: Metadata = { title: "Mission" };

const beliefs = [
  { n: "01", title: "Layers are the point", text: "We don't sand them away. Every line shows how the piece was made, and no two prints are quite alike." },
  { n: "02", title: "Printed next door", text: "RAW Idea's machines are a wall away from where we draw. Short trips, no warehouse, no flat-pack." },
  { n: "03", title: "Made when you order", text: "Nothing waits in a box. Your piece starts printing when you order it, in the colour you pick." },
];

const facts = [
  ["Printed at", "RAW Idea, next door"],
  ["Materials", "rPETG and PLA blend"],
  ["Layer height", "0.2 mm"],
  ["Lead time", "1–2 weeks"],
];

export default function V8Mission() {
  const rawIdea = getSite("raw-idea");
  return (
    <>
      <PageOpener
        full
        dark
        caption={["The idea is human", "the machine prints it"]}
        title="Why we print"
        lead="Furniture usually arrives flat in a box. Ours comes off a printer next door, one layer at a time, and we leave the layers on so you can see how it was made."
        actions={[
          { href: "/v8/shop", label: "Shop the collection" },
          { href: "/v8/process", label: "See how it's made" },
        ]}
        corner={["Never", "boxed"]}
        visual={
          <Image
            src="/media/v8/mission-hand-and-machine.webp"
            alt="A human hand reaching toward RAW Idea's print arm, after Michelangelo's Creation of Adam"
            fill
            priority
            sizes="100vw"
            className="origin-[0%_0%] scale-[1.14] object-cover object-[60%_50%]"
          />
        }
      />

      {/* The mission, large */}
      <section className="px-4 py-24 md:px-8 md:py-36">
        <Caption lines={["The mission"]} className="text-[#5f5f5c]" />
        <p className="v8-display mt-8 max-w-[18ch] text-[clamp(32px,9vw,44px)] md:text-[clamp(44px,5vw,92px)]">Design doesn&apos;t fit in a box.</p>
        <p className="mt-10 max-w-[48ch] text-[18px] leading-relaxed text-[#3a3a3a] md:ml-[42%] md:text-[21px]">
          Identity tends to fall outside the stereotype. So do our objects: drawn in-house, printed to order, and never
          flat-packed. Playful to look at, serious about holding you up.
        </p>
      </section>

      {/* Three beliefs on the black strip */}
      <Band>
        <ul className="grid divide-y divide-[#2a2a2a] md:grid-cols-3 md:divide-x md:divide-y-0">
          {beliefs.map((b) => (
            <li key={b.n} className="px-4 py-10 md:px-8 md:py-14">
              <span className="text-[14px] font-semibold tracking-[0.2em] text-[#39ff14]">{b.n}</span>
              <h2 className="v8-display mt-6 text-[clamp(24px,2.2vw,36px)]">{b.title}</h2>
              <p className="mt-4 max-w-[36ch] text-[17px] leading-relaxed text-[#d9d9d6]">{b.text}</p>
            </li>
          ))}
        </ul>
      </Band>

      {/* RAW Idea's print arm beside the facts */}
      <section className="grid md:grid-cols-2">
        <div className="v8-studio relative min-h-[460px] overflow-hidden md:min-h-[680px]">
          <Image
            src="/media/v8/robot-arm.webp"
            alt="RAW Idea's robotic print arm, with the RAW mark on its side"
            width={1336}
            height={1800}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="v8-mono absolute bottom-[-4%] left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2"
          />
          <Caption lines={["The machine", "next door"]} className="absolute left-4 top-6 text-[#f4f4f2] md:left-12 md:top-12" />
        </div>
        <div className="flex flex-col justify-center px-4 py-20 md:px-12 md:py-28">
          <h2 className="v8-display text-[clamp(32px,9vw,44px)] md:text-[clamp(40px,3.8vw,68px)]">
            Made in
            <br />
            the park
          </h2>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-[#3a3a3a] md:text-[19px]">
            RAW Designs is one of the worlds in the RAW park. RAW Idea prints the worlds and makes them real; we draw the
            furniture.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#d9d9d5] pt-8">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[14px] text-[#5f5f5c]">{label}</dt>
                <dd className="mt-1 text-[18px] font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
            <ButtonLink href={rawIdea.url}>Visit RAW Idea</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
