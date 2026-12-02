import type { Metadata } from "next";
import { ContactBar } from "@/components/chapters/ContactBar";
import { InvertedClose } from "@/components/chapters/InvertedClose";
import { LayeredObject } from "@/components/chapters/LayeredObject";
import { Reveal } from "@/components/chapters/Reveal";
import { products } from "@/content/catalog";
import { contact } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, custom orders or just saying hi.",
};

// Contact (v7 colour chapters): a colour field with a two-ink statement → a strip of our objects over the
// form as a three-cell bar → one band per question → the idea again, inverted. English only for now.

// Sample answers: confirm lead times, shipping and materials before launch.
const questions = [
  {
    q: "Can I pick the colour?",
    a: "Yes. Everything is printed when you order it, so most pieces come in any of our filament colours. Ask if you want one we don't list.",
  },
  {
    q: "How long does it take?",
    a: "Usually one to two weeks from order to door, depending on the piece and the queue at the printers. (To confirm.)",
  },
  {
    q: "Do you do custom orders?",
    a: "Yes: other sizes, other colours, and now and then an object that doesn't exist yet. Tell us what you need and we'll tell you what's possible.",
  },
  {
    q: "What are the objects made of?",
    a: "Mostly rPETG, a tough plastic that can come from recycled bottles, and a PLA blend for decoration. Each product page lists its material.",
  },
  {
    q: "Are the layer lines a flaw?",
    a: "No. They're the texture of the piece and the proof of how it was made. We leave them on purpose.",
  },
  {
    q: "Where do you ship?",
    a: "To be confirmed before launch. Until then, ask us and we'll tell you.",
  },
];

// The strip: each object drawn on its section's colour, repeated so the drift loops.
const tile: Record<string, { bg: string; ink: string }> = {
  interior: { bg: "bg-red", ink: "#1a1210" },
  decoration: { bg: "bg-mustard", ink: "#1a1210" },
  office: { bg: "bg-cream", ink: "#2a4ea6" },
};
const widths = ["w-[112px]", "w-[150px]", "w-[225px]"];

export default function ContactPage() {
  const strip = [...products, ...products];

  return (
    <div className="chapters">
      <Reveal />

      {/* 1. Hero: one colour field, a two-ink statement */}
      <section className="relative h-[calc(100svh-97px)] min-h-[560px] overflow-hidden bg-green">
        {/* Contact's own symbol, the speech bubble, at enormous scale, cropped by the right edge. */}
        <div
          aria-hidden
          className="absolute -right-[18vw] top-[34%] aspect-[4/3] w-[80vw] bg-mustard md:-right-[8vw] md:top-[18%] md:w-[62vw]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 72%, 42% 72%, 18% 100%, 22% 72%, 0 72%)" }}
        />
        <a
          href="#write"
          className="wordmark absolute right-4 top-4 z-10 inline-grid h-12 place-items-center bg-mustard px-5 text-lg text-coal transition-colors hover:bg-coal hover:text-mustard md:right-[3%] md:top-[3%] md:h-14 md:px-7 md:text-xl"
        >
          Write to us
        </a>
        <h1 className="giant absolute left-4 top-[16%] text-[30vw] leading-[0.82] tracking-[-0.01em] md:left-[3%] md:top-[15%] md:text-[clamp(110px,22vw,320px)]">
          <span className="block text-cream">Say</span>
          <span className="block text-coal">hi.</span>
        </h1>
        <p className="absolute bottom-6 left-4 w-[80%] text-[16px] leading-snug text-cream md:bottom-[5%] md:left-auto md:right-[3%] md:w-[36%] md:text-right md:text-[17px] lg:w-[24%]">
          Questions, custom orders or a colour we haven&apos;t printed yet. Write to{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-4">
            {contact.email}
          </a>{" "}
          or use the form below.
        </p>
      </section>

      {/* 2. A strip of our objects, then the form as one three-cell bar */}
      <section id="write" className="scroll-mt-16 overflow-hidden bg-blue pb-24 pt-12 text-cream">
        <div aria-hidden className="overflow-hidden">
          <div className="ch-strip flex w-max gap-2">
            {strip.map((p, i) => {
              const t = tile[p.collection];
              return (
                <div key={`${p.slug}-${i}`} className={`grid h-[110px] place-items-center md:h-[150px] ${widths[i % 3]} ${t.bg}`}>
                  <LayeredObject kind={p.kind} id={`strip-${p.slug}-${i}`} color={t.ink} className="h-[70%]" />
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-4 md:px-6">
          <h2 data-reveal className="wordmark mt-[72px] text-[9vw] md:text-[clamp(36px,4vw,60px)]">
            Write to us
          </h2>
          <div data-reveal className="mt-10">
            <ContactBar />
          </div>
        </div>
      </section>

      {/* 3. One band per question */}
      <section>
        <div className="flex h-[30svh] items-end bg-mustard px-5 pb-6 text-coal md:h-[40svh] md:px-6 md:pb-8">
          <h2 data-reveal className="giant text-[13vw] leading-[0.9] md:text-[7vw]">
            Good questions
          </h2>
        </div>
        {questions.map((item, i) => (
          <div
            key={item.q}
            className={`grid gap-3 px-5 py-8 md:grid-cols-12 md:gap-6 md:px-6 md:py-14 ${i % 2 ? "bg-[#e3d8c0] text-coal" : "bg-cream text-coal"}`}
          >
            <h3 data-reveal className="text-[22px] font-bold leading-tight md:col-span-5 md:text-[clamp(1.75rem,2.2vw,2rem)]">
              {item.q}
            </h3>
            <p data-reveal className="max-w-[52ch] text-[17px] font-medium leading-[1.5] md:col-span-6 md:col-start-7 md:text-[18px]">
              {item.a}
            </p>
          </div>
        ))}
      </section>

      {/* 4. The idea again, inverted */}
      <InvertedClose
        fieldClass="bg-coal text-cream"
        lines={["Or just", "say hi."]}
        text={`No form needed: ${contact.email} reaches the studio directly.`}
        href={`mailto:${contact.email}`}
        label="Email us"
      />
    </div>
  );
}
