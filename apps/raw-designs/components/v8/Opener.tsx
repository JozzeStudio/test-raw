import Image from "next/image";
import { ButtonLink, Caption, TextLink } from "./parts";

// The first screen, after the STANQ reference (inspiration 2/style inspo page.jpg): the photo full-bleed
// ("hero header copy.png"), a small spaced caption top-left and bottom-right, a black button and an
// underlined link bottom-left. The other v8 pages repeat it with PageOpener (parts.tsx).

export function V8Opener() {
  return (
    <section className="v8-opener relative h-[calc(100svh-101px)] min-h-[560px] overflow-hidden bg-[#3c3c3c] text-[#f4f4f2]">
      <Image
        src="/media/v8/hero-mirrors.webp"
        alt="A white industrial robot arm on a concrete plinth, reflected six ways in tall mirrors"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
      />

      {/* Clean photo for now. The giant white logo behind the machine (raw-designs-logo-white.svg under the
          robot cut-out hero-robot.webp) is set aside; the heading stays for screen readers. */}
      <h1 className="sr-only">RAW Designs</h1>

      <Caption lines={["Ideas start", "with people"]} className="absolute left-4 top-[22px] z-30 md:left-12 md:top-[43px]" />

      <div className="absolute inset-x-4 bottom-[22px] z-30 flex flex-col items-start gap-4 md:inset-x-12 md:bottom-[28px] md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <ButtonLink href="/v8/shop">Shop the collection</ButtonLink>
          <TextLink href="/v8/process">See how it&apos;s made</TextLink>
        </div>
        <Caption lines={["Printed by", "machines"]} className="hidden text-[#111] md:block" />
      </div>
    </section>
  );
}
