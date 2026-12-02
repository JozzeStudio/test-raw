import type { Metadata } from "next";
import Image from "next/image";
import { getSite } from "@raw/ui";
import { workshop } from "@/content/media";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Founded in 2020 in Rotterdam, RAW Idea BV prints boats, furniture and musical instruments at full scale, with a team of more than 10.",
};

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

const facts = [
  ["Founded", "2020, Rotterdam"],
  ["Founder", "Hans Franke"],
  ["Team", "More than 10"],
  ["Locations", "Rotterdam and Arnhem"],
];

const weprint = ["Boats", "Furniture", "Musical instruments"];

export default function AboutPage() {
  const tanaruz = getSite("tanaruz");

  return (
    <>
      {/* Who we are, in one screen: the name, the start, and the facts beside it */}
      <section className="pt-10 pb-[clamp(72px,9vw,140px)] md:pt-16">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 data-reveal className="text-display">
              About <span className="mark">us</span>
            </h1>
            <p data-reveal style={d(1)} className="mt-8 max-w-[52ch] text-sub leading-snug">
              Founded in 2020 by Hans Franke in Rotterdam, RAW Idea BV has grown from a startup experimenting with
              small and large objects, printing techniques and R&amp;D into a company of more than 10 passionate
              professionals.
            </p>
          </div>
          <dl data-reveal style={d(2)} className="rounded-card bg-fg p-6 text-surface md:p-8 lg:col-span-4 lg:col-start-9">
            {facts.map(([term, value], index) => (
              <div key={term} className={`flex items-baseline justify-between gap-6 py-3 ${index ? "border-t border-surface/20" : ""}`}>{/* taste-skill-ignore: fact rows */}
                <dt className="label text-surface/70">{term}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do today: the story on black, with what we print highlighted */}
      <section className="bg-fg py-[clamp(88px,11vw,180px)] text-surface">
        <div className="frame grid gap-12 md:grid-cols-12">
          <div className="space-y-6 text-surface/85 md:col-span-6">
            <p data-reveal>
              We have generated national and international interest with our innovative approach to large-scale
              additive manufacturing via 3D printing.
            </p>
            <p data-reveal style={d(1)}>
              While our main activity today lies in the production of luxury sloops for our sister company,{" "}
              <a href={tanaruz.url} className="underline decoration-accent decoration-2 underline-offset-4">
                Tanaruz Boats
              </a>
              , our capabilities extend much further. We continuously explore new projects, such as tiny houses and more.
              We are now active at multiple locations, including a branch in Arnhem.
            </p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <h2 data-reveal className="label text-surface/70">
              We specialise in printing
            </h2>
            <ul className="mt-6 space-y-4">
              {weprint.map((item, index) => (
                <li key={item} data-reveal style={d(index)} className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none whitespace-nowrap">
                  <span className="mask-word mask-word-ink">{item}</span>
                </li>
              ))}
              <li data-reveal style={d(3)} className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none text-surface/60">
                Next: tiny houses
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* The ambition, at the largest size */}
      <section className="py-[clamp(88px,11vw,180px)]">
        <div className="frame">
          <p data-reveal className="max-w-[22ch] font-display text-title leading-[1.05]">
            Every day, we push the boundaries of what is possible with 3D printing, driven by a shared passion to
            become <span className="mark whitespace-nowrap">the best</span> 3D printing company in the world.
          </p>
        </div>
      </section>

      {/* How we work, beside a photograph (placeholder until the team photo arrives) */}
      <section className="bg-ground py-[clamp(88px,11vw,180px)]">
        <div className="frame grid items-center gap-12 md:grid-cols-12">
          <figure data-reveal className="relative aspect-[4/5] overflow-hidden rounded-card bg-fg md:col-span-5">
            <Image
              src={workshop.material.src}
              alt={workshop.material.alt}
              fill
              sizes="(min-width: 768px) 42vw, 100vw"
              quality={90}
              className="object-cover"
            />
          </figure>
          <div className="md:col-span-6 md:col-start-7">
            <h2 data-reveal className="text-title">
              From idea to <span className="mark whitespace-nowrap">finished part</span>
            </h2>
            <div className="mt-8 space-y-5">
              <p data-reveal style={d(1)}>
                As we continue to innovate and expand, our commitment to quality and craftsmanship remains unwavering.
                RAW Idea brings your ideas to life through large-scale 3D printing production. From initial design and
                development to final production and finishing, we guide every step of the process.
              </p>
              <p data-reveal style={d(2)}>
                Using advanced CAD software, we refine your concept and make sure it is optimised for 3D printing. After
                production, we focus on the finishing: from detailing and customisation to high-quality
                post-processing. Thanks to fast delivery times and competitive prices, we make 3D printing accessible
                to both businesses and individuals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
