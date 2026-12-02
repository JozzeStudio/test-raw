import Image from "next/image";
import { heroArm } from "@/content/media";
import { HeroOrb } from "./HeroOrb";

/*
  The first screen: RAW Idea's own print arm on the page's own grey, so it stands in the page rather than in a frame.
  The photograph is always shown whole, on the right, and served as the original file, uncompressed.
  The big lime circle is the way in: "Start your own project" opens the quotation form.
*/
export function HeroArm() {
  return (
    <section id="hero" className="relative z-10 bg-bg" aria-labelledby="hero-title">
      <div className="relative overflow-hidden xl:h-[calc(100svh-112px)] xl:min-h-[680px]">
        {/* Words and the way in */}
        <div
          className="frame relative z-10 flex flex-col pb-4 xl:h-full xl:pb-10"
          style={{ paddingTop: "calc(var(--logo-drop, 0px) + clamp(2rem, 3vw, 3rem))" }}
        >
          <h1 id="hero-title" data-reveal className="text-display xl:max-w-[9ch]">
            Your idea, <span className="mark">full size</span>
          </h1>
          <div
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
            className="mt-8 max-w-[44ch] xl:mt-auto xl:max-w-[330px]"
          >
            <span aria-hidden="true" className="mb-5 block h-[5px] w-12 bg-fg" />
            <p>
              We engineer and 3D-print large parts for individuals, entrepreneurs, companies and institutions.
              Prototype or final product.
            </p>
            <HeroOrb />
            <a href="#process" className="link-arrow mt-6 inline-block font-display text-[1.25rem] font-normal">
              How it works
            </a>
          </div>
        </div>

        {/* The arm, whole */}
        <div
          data-reveal
          style={{ "--i": 2, aspectRatio: `${heroArm.width} / ${heroArm.height}` } as React.CSSProperties}
          className="relative mt-6 w-full xl:absolute xl:right-0 xl:bottom-0 xl:mt-0 xl:w-[min(100%,calc(max(680px,100svh-112px)*2688/1520))]"
        >
          <Image
            src={heroArm.src}
            alt={heroArm.alt}
            fill
            priority
            unoptimized
            className="object-contain object-bottom"
            // The photo's ground is a shade lighter than the page: fade its top and left edges into the page
            // so no pale line shows under the header.
            style={{
              maskImage: "linear-gradient(to bottom, transparent, #000 72px), linear-gradient(to right, transparent, #000 72px)",
              maskComposite: "intersect",
              WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 72px), linear-gradient(to right, transparent, #000 72px)",
              WebkitMaskComposite: "source-in",
            }}
          />
        </div>
      </div>
    </section>
  );
}
