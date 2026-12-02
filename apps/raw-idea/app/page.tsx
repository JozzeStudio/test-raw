import Link from "next/link";
import { CapabilitySheets } from "@/components/CapabilitySheets";
import { ClosingQuestion } from "@/components/ClosingQuestion";
import { HeroArm } from "@/components/HeroArm";
import { ProcessDeck } from "@/components/ProcessDeck";
import { SpineIndex } from "@/components/SpineIndex";
import { audiences } from "@/content/site";

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      <HeroArm />

      {/* Who we build for, and why: a black field between the light hero and the grey process */}
      <section className="bg-fg py-[clamp(88px,11vw,180px)] text-surface">
        <div className="frame grid gap-12 md:grid-cols-12">
          {/* Left: the heading, the paragraph and the answer, together. Right: who that means. */}
          <div className="md:col-span-5">
            <h2 data-reveal className="text-title">
              Anyone with a project or idea
            </h2>
            <p data-reveal style={d(1)} className="mt-10 max-w-[44ch] text-surface/85 md:mt-12">
              The best ideas often stay in a notebook, because bringing them into existence is hard. We help with that,
              and we produce it. You bring the project, our engineers make it buildable, and our machines make it
              real. Whatever your background, whatever you get up for in the morning, whatever idea keeps scratching
              at you:
            </p>
            <p data-reveal style={d(2)} className="mt-8 font-display text-title leading-none">
              let&apos;s make it <span className="mark whitespace-nowrap">a reality.</span>
            </p>
          </div>
          <dl className="space-y-12 md:col-span-6 md:col-start-7 md:pt-3">
            {audiences.map((audience, index) => (
              <div key={audience.who} data-reveal style={d(index)} className="border-l-2 border-surface/25 pl-6">
                <dt className="font-display text-[clamp(1.75rem,3.2vw,3.25rem)] leading-none">
                  <span className="mask-word mask-word-ink">{audience.who}</span>
                </dt>
                <dd className="mt-3 max-w-[40ch] text-surface/80">{audience.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The process of work (two paths), as a row of cards that rise under the pointer */}
      <section id="process" className="relative scroll-mt-24 overflow-x-clip bg-ground py-[clamp(88px,11vw,180px)]">
        <div className="frame">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 data-reveal className="text-title md:col-span-6">
              Two <span className="mark">paths</span>
            </h2>
            <p data-reveal style={d(1)} className="max-w-[46ch] text-body md:col-span-6">
              One where you already have a CAD design, one where we start from scratch, or anywhere in between.
              <span className="hidden lg:inline"> An idea runs along the top; a CAD file takes the short way along the bottom.</span>
              <span className="lg:hidden"> After step 01, an idea takes steps 02 to 04; a CAD file takes one step 02.</span>
            </p>
          </div>
          <div data-reveal style={d(2)} className="mt-10 md:mt-14">
            <ProcessDeck />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="float absolute bottom-0 left-[6%] z-10 size-36 translate-y-1/2 rounded-full bg-fg md:size-56"
        />
      </section>

      {/* Industries we have made products for: glass layers over a lime and a black ball */}
      <section className="relative overflow-x-clip py-[clamp(120px,13vw,200px)]" aria-labelledby="fits">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute top-[42%] left-[12%] size-[340px] rounded-full bg-accent md:size-[480px]" />
          <div className="absolute top-[26%] right-[8%] size-[260px] rounded-full bg-fg md:size-[400px]" />
        </div>
        <div className="frame relative">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="fits" data-reveal className="text-title">
              Industries we have <span className="mark">made products for</span>
            </h2>
          </div>
          <div className="mt-14">
            <SpineIndex />
          </div>
        </div>
      </section>

      {/* Capabilities as stacked sheets */}
      <section className="bg-ground pt-[clamp(88px,11vw,180px)]">
        <div className="frame">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 data-reveal className="text-title">
              What makes our work <span className="mark whitespace-nowrap">special</span>
            </h2>
            <Link href="/capabilities" data-reveal style={d(1)} className="link-arrow">
              All capabilities and materials
            </Link>
          </div>
        </div>
        <div className="frame mt-12 pb-3">
          <CapabilitySheets />
        </div>
      </section>

      <ClosingQuestion />
    </>
  );
}
