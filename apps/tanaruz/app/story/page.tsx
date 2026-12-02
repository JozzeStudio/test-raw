import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { EraGraph } from "@/components/EraGraph";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { PageHero } from "@/components/PageHero";
import { PirateFlag } from "@/components/PirateFlag";
import { getDictionary } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.pages.story.metaTitle, description: dict.pages.story.metaDescription };
}

const stepImages = ["media/images/rivier-printing.jpg", "media/images/rivier-finishing.jpg", "media/images/rivier-on-water.jpg"];

// Story: where we start (10,000 years in) → not a proof of concept, a boat → building boats.
export default async function StoryPage() {
  const { dict } = await getDictionary();
  const t = dict.pages.story;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      {/* Years of boatbuilding, printed first */}
      <section className="bg-bg">
        <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 md:pb-32">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.erasEyebrow}</p>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">{t.erasTitle}</h2>
          <div className="mt-14">
            <EraGraph dict={dict} />
          </div>
          <p className="mt-10 text-xs text-muted">{t.scaleNote}</p>
        </div>
      </section>

      {/* Them vs us, under the flag */}
      <section className="bg-deep text-mist">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.punchEyebrow}</p>
              <h2 className="mt-4 font-display text-5xl leading-[1.02] md:text-8xl">{t.punchTitle}</h2>
              <p className="mt-6 max-w-xl text-lg text-mist/75">{t.punchIntro}</p>
            </div>
            <PirateFlag className="w-40 md:col-span-4 md:w-full md:max-w-72 md:justify-self-end" />
          </div>

          <ol className="mt-16 grid gap-8 md:mt-24 md:grid-cols-4">
            {dict.milestones.map((m, i) => (
              <li key={m.title} className={`border-t-2 pt-5 ${i === dict.milestones.length - 1 ? "border-accent" : "border-mist/25"}`}>
                <p className="text-xs uppercase tracking-[0.3em] text-mist/60">{m.when}</p>
                <h3 className={`mt-2 font-display text-2xl ${i === dict.milestones.length - 1 ? "text-accent" : ""}`}>{m.title}</h3>
                <p className="mt-2 text-mist/70">{m.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-20 md:mt-28">
            <div className="hidden grid-cols-2 gap-8 pb-4 text-xs uppercase tracking-[0.3em] md:grid">
              <p className="text-mist/50">{t.themLabel}</p>
              <p className="text-accent">{t.usLabel}</p>
            </div>
            <div className="divide-y divide-mist/15 border-y border-mist/15">
              {t.contrasts.map((row) => (
                <div key={row.us} className="grid gap-2 py-8 md:grid-cols-2 md:gap-8">
                  <p className="font-display text-2xl text-mist/45 line-through decoration-1 md:text-3xl">{row.them}</p>
                  <p className="font-display text-2xl md:text-3xl">{row.us}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Building boats */}
      <section id="building" className="scroll-mt-24 tone-light">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.buildingEyebrow}</p>
              <h2 className="mt-4 font-display text-5xl md:text-7xl">{t.buildingTitle}</h2>
            </div>
            <div className="space-y-5 text-lg md:col-span-5 md:col-start-8">
              {t.buildingBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.label}>
                <MediaPlaceholder label={stepImages[i]} className="aspect-[4/5] rounded-3xl" />
                <p className="mt-5 text-xs uppercase tracking-[0.3em] text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{step.label}</h3>
                <p className="mt-2 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 py-20 sm:px-6">
          <h2 className="font-display text-4xl md:text-6xl">{t.closeTitle}</h2>
          <ButtonLink href="/rent">{dict.nav.rentCta}</ButtonLink>
        </div>
      </section>
    </>
  );
}
