import type { Metadata } from "next";
import { InquiryDialog } from "@/components/InquiryDialog";
import { PageHero } from "@/components/PageHero";
import { getDictionary } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const { dict } = await getDictionary();
  return { title: dict.pages.collaborate.metaTitle, description: dict.pages.collaborate.metaDescription };
}

// For shipyards: how a collaboration runs, what it costs, and one button to start it.
export default async function CollaboratePage() {
  const { dict } = await getDictionary();
  const t = dict.pages.collaborate;

  const start = (
    <InquiryDialog
      kind="shipyard"
      buttonLabel={t.open}
      title={t.formTitle}
      labels={dict.form}
      submitLabel={t.submit}
      successMessage={t.success}
      fields={[
        { name: "company", label: t.company },
        { name: "hullLength", label: t.hullLength, type: "number" },
        { name: "volume", label: t.volume, type: "number" },
        { name: "message", label: t.message, type: "textarea" },
      ]}
    />
  );

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} media="media/images/shipyard-sail.jpg">
        {start}
      </PageHero>

      {/* How it works: the talk, the sail, the design, the first hull, the boat */}
      <section className="tone-light">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.howEyebrow}</p>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">{t.howTitle}</h2>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-5">
            {t.steps.map((step, i) => (
              <li key={step.title} className="flex flex-col bg-bg p-7">
                <p className="font-display text-4xl text-accent">0{i + 1}</p>
                <h3 className="mt-8 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What it costs */}
      <section className="bg-bg">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 md:grid-cols-12 md:py-32">
          <div className="md:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent">{t.rateEyebrow}</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] md:text-6xl">{t.rateTitle}</h2>
            <p className="mt-6 max-w-xl text-lg text-muted">{t.rateBody}</p>
            <div className="mt-10">{start}</div>
          </div>
          <div className="self-end rounded-3xl bg-surface p-8 md:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">{t.rateLabel}</p>
            <p className="mt-2 font-display text-6xl">{t.rate}</p>
            <p className="mt-6 border-t border-line pt-4 font-semibold text-accent">{t.deducted}</p>
          </div>
        </div>
      </section>
    </>
  );
}
