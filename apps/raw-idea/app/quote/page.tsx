import type { Metadata } from "next";
import { JourneySlip } from "@/components/JourneySlip";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get your quotation",
  description:
    "Tell us about your part: details, files, material and finish. The production department will contact you with a quotation.",
};

export default function QuotePage() {
  return (
    <section className="bg-ground">
      <div className="frame grid gap-3 py-3 lg:grid-cols-12 lg:py-[var(--gutter)]">
        <div className="rounded-card bg-surface px-5 py-10 md:px-12 md:py-14 lg:col-span-8">
          <QuoteForm headingLevel="h1" />
        </div>
        <aside
          className="flex flex-col items-center gap-8 px-3 py-12 lg:col-span-4 lg:items-start lg:px-[clamp(16px,2vw,32px)]"
          aria-labelledby="what-happens"
        >
          <h2 id="what-happens" data-reveal className="text-sub">
            What happens next
          </h2>
          <JourneySlip />
        </aside>
      </div>
    </section>
  );
}
