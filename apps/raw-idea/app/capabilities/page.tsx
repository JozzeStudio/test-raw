import type { Metadata } from "next";
import { getSite } from "@raw/ui";
import { CapabilitySheets } from "@/components/CapabilitySheets";
import { Drawing } from "@/components/Drawing";
import { PageCard } from "@/components/PageCard";
import { QuoteButton } from "@/components/QuoteButton";
import { Section } from "@/components/Section";
import { included, materials, materialStory, runs } from "@/content/capabilities";
import { photos } from "@/content/media";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "What RAW Idea can build: large-format and precision printing, engineering and FEA, finishing, materials and run sizes.",
};

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function CapabilitiesPage() {
  return (
    <>
      <PageCard
        title="What we can build"
        intro={
          <p>
            This is the sandbox. Large-format and precision printing, engineering with finite element analysis, and the
            finishing that makes a print a product.
          </p>
        }
        photos={[photos.excavatorShow]}
      >
        <QuoteButton />
      </PageCard>

      <section className="bg-ground py-[clamp(88px,11vw,180px)]">
        <div className="frame">
          <h2 data-reveal className="text-title">
            Four things we do well
          </h2>
          <p data-reveal style={d(1)} className="mt-6 max-w-[52ch]">
            Specs below are placeholders until the machine park is published.
          </p>
        </div>
        <div className="frame mt-12">
          <CapabilitySheets details />
        </div>
      </section>

      {/* The printer at work, as a standing film, beside what it prints with. Placeholder footage. */}
      <section className="bg-accent py-[clamp(88px,11vw,180px)]" aria-labelledby="materials">
        <div className="frame grid items-center gap-12 lg:grid-cols-12">
          <figure data-reveal className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-card bg-fg lg:col-span-4">
            <video
              className="aspect-[9/16] w-full object-cover"
              src="/media/video/printing-action.mp4"
              poster="/media/video/printing-action-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="A large printed part on the print bed in the RAW Idea workshop"
            />
          </figure>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2 id="materials" data-reveal className="text-title">
              What we print with
            </h2>
            <div data-reveal style={d(1)} className="mt-10 rounded-card bg-fg p-8 text-surface md:p-12">
              <p className="label text-accent">PPGF · HDPE · PETG</p>
              <p className="mt-6 text-sub leading-snug">{materialStory}</p>
            </div>
          </div>
        </div>
      </section>

      <Section title="Which material for which part" intro="Chosen per part, for load, weather, temperature and finish.">
        <div className="overflow-x-auto" data-reveal>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b-4 border-fg">
                <th className="label py-4 pr-6 font-normal">Material</th>
                <th className="label py-4 pr-6 font-normal">Best for</th>
                <th className="label py-4 font-normal">Data sheet</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((material) => (
                <tr key={material.name} className="border-b border-line">{/* taste-skill-ignore: real table */}
                  <td className="py-5 pr-6 font-display text-sub">{material.name}</td>
                  <td className="py-5 pr-6">{material.use}</td>
                  <td className="py-5 text-muted">{material.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <section className="bg-fg py-[clamp(88px,11vw,180px)] text-surface">
        <div className="frame">
          <h2 data-reveal className="text-title">
            One part or a thousand
          </h2>
          <ul className="mt-12 grid gap-12 md:grid-cols-3">
            {runs.map((run, index) => (
              <li key={run.title} data-reveal style={d(index)}>
                <h3 className="text-sub"><span className="mark">{run.title}</span></h3>
                <p className="mt-4 max-w-[34ch]">{run.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our own brands as proof */}
      <section className="py-[clamp(88px,11vw,180px)]" aria-labelledby="worlds">
        <div className="frame">
          <h2 id="worlds" data-reveal className="text-title">
            Proof you can sail and sit on
          </h2>
          <p data-reveal style={d(1)} className="mt-6 max-w-[52ch]">
            Two of our own brands run on parts from this workshop. Visit them; everything they sell, we printed.
          </p>
          <div className="mt-12 grid gap-3 md:grid-cols-2">
            {[
              { site: getSite("tanaruz"), kind: "hull" as const, line: "Printed boats to rent or buy." },
              { site: getSite("raw-designs"), kind: "chair" as const, line: "Printed furniture and decor." },
            ].map(({ site, kind, line }, index) => (
              <a key={site.id} href={site.url} data-reveal style={d(index + 2)} className="group block">
                <Drawing kind={kind} className="aspect-[3/2] rounded-card transition-transform duration-500 group-hover:scale-[0.985]" />
                <div className="flex items-baseline justify-between gap-4 pt-5">
                  <h3 className="text-sub decoration-accent decoration-4 underline-offset-8 group-hover:underline">{site.name}</h3>
                  <span className="font-semibold">Visit</span>
                </div>
                <p className="mt-1">{line}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ground py-[clamp(88px,11vw,180px)]">
        <div className="frame grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 data-reveal className="text-title">
              In every final quote
            </h2>
            <p data-reveal style={d(1)} className="mt-6 max-w-[40ch]">
              No surprises after the price. This is what you get with every part we print.
            </p>
            <div data-reveal style={d(2)} className="mt-10">
              <QuoteButton />
            </div>
          </div>
          <div data-reveal style={d(2)} className="slip-cut bg-fg text-surface md:col-span-6 md:col-start-7">
            <ul className="space-y-5 p-6 md:p-10">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-4 font-display text-sub leading-tight">
                  <span aria-hidden="true" className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-small text-fg">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
