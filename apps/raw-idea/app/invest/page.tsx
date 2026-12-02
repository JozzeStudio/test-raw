import type { Metadata } from "next";
import { investmentNotes, offerings, reasons } from "@/content/invest";

export const metadata: Metadata = {
  title: "Invest",
  description:
    "Invest in RAW Idea: certificates from EUR 1,000, bonds from EUR 100,000, or a direct investment from EUR 500,000.",
};

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

// "Support us ——— INVEST IN RAW IDEA": a small label, a rule, then the title, as in the owner's layout.
function SectionHead({ label, title, as: Tag = "h2", id }: { label: string; title: string; as?: "h1" | "h2"; id?: string }) {
  return (
    <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
      <span className="shrink-0">{label}</span>
      <span aria-hidden="true" className="hidden h-0.5 w-24 shrink-0 bg-fg md:block" />
      <Tag id={id} className="text-title uppercase">
        {title}
      </Tag>
    </div>
  );
}

function Dot({ lime }: { lime?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-[0.55em] size-2.5 shrink-0 rounded-full ${lime ? "bg-accent" : "bg-current opacity-45"}`}
    />
  );
}

export default function InvestPage() {
  return (
    <>
      {/* Invest in RAW Idea: the three ways in */}
      <section className="pt-10 pb-[clamp(72px,9vw,140px)] md:pt-16" aria-labelledby="invest-title">
        <div className="frame">
          <SectionHead label="Support us" title="Invest in RAW Idea" as="h1" id="invest-title" />

          <ul className="mt-10 grid gap-3 md:mt-14 lg:grid-cols-3">
            {offerings.map((offer, index) => (
              <li
                key={offer.kind}
                data-reveal
                style={d(index + 1)}
                className={`flex flex-col rounded-card p-6 md:p-8 ${
                  offer.featured ? "bg-fg text-surface" : "bg-surface text-fg"
                }`}
              >
                <p>{offer.kind}</p>
                <h2 className="mt-1 font-display text-sub">{offer.amount}</h2>
                <ul className="mt-8 space-y-4">
                  <li className="flex gap-3 font-bold">
                    <Dot lime />
                    {offer.headline}
                  </li>
                  {offer.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <Dot />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-10">
                  {offer.featured ? (
                    <a
                      href="#contact"
                      className="flex items-center justify-between gap-4 rounded-2xl bg-accent px-7 py-5 font-bold text-fg transition-colors hover:bg-[#e4f78a]"
                    >
                      Discover all investment opportunities
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <div className="grid grid-cols-2 rounded-2xl bg-fg p-1.5 font-bold">
                      <a
                        href="#contact"
                        className="rounded-xl px-4 py-3 text-center text-surface transition-colors hover:bg-white/10"
                      >
                        Invest
                      </a>
                      <a
                        href="#investment-notes"
                        className="rounded-xl bg-surface px-4 py-3 text-center text-fg transition-colors hover:bg-accent"
                      >
                        Features
                      </a>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div
            id="investment-notes"
            data-reveal
            className="mt-10 grid scroll-mt-28 gap-6 rounded-card bg-surface/60 p-6 md:grid-cols-[auto_1fr] md:p-10"
          >
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full border-2 border-muted font-bold text-muted"
            >
              !
            </span>
            <div className="space-y-5 text-muted">
              {investmentNotes.map((note) => (
                <p key={note.slice(0, 24)}>{note}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why invest? */}
      <section className="bg-ground py-[clamp(88px,11vw,180px)]" aria-labelledby="why-invest">
        <div className="frame">
          <SectionHead label="Additive manufacturing" title="Why invest?" id="why-invest" />
          <ul className="mt-10 grid gap-3 md:mt-14 lg:grid-cols-3">
            {reasons.map((reason, index) => (
              <li
                key={reason.title}
                data-reveal
                style={d(index + 1)}
                className={`rounded-card p-6 md:p-8 ${reason.featured ? "bg-fg text-surface" : "bg-surface text-fg"}`}
              >
                <h3 className="font-sans text-sub font-bold leading-tight">{reason.title}</h3>
                <div className="mt-8 flex gap-3">
                  <Dot lime />
                  <div className="space-y-5">
                    {reason.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}
