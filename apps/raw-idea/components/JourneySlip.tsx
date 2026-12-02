import { journey, journeyResult } from "@/content/process";

// The process as a dark spec card: what happens on the left, what it takes on the right.
export function JourneySlip() {
  return (
    <div
      data-reveal
      style={{ "--i": 2 } as React.CSSProperties}
      className="w-full max-w-[580px] overflow-hidden rounded-card bg-fg text-surface"
    >
      <div className="px-6 pt-6 md:px-8 md:pt-8">
        <p className="label flex justify-between gap-4">
          <span>Engineering ticket</span>
          <span className="mark tabular whitespace-nowrap">RAW-0001</span>
        </p>
        <ol>
          {journey.map((leg) => (
            <li key={leg.heading} className="pt-8">
              <h3 className="label text-accent">{leg.heading}</h3>
              <ul className="mt-3 space-y-3">
                {leg.stages.map((stage) => (
                  <li key={stage.what}>
                    <div className="flex items-baseline">
                      <span>{stage.what}</span>
                      <span className="leader" aria-hidden="true" />
                      <span className="tabular shrink-0 text-right font-semibold">{stage.value}</span>
                    </div>
                    {stage.detail && <p className="mt-0.5 max-w-[40ch] text-small text-surface/75">{stage.detail}</p>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-8 flex min-h-14 flex-wrap items-center justify-between gap-x-4 bg-accent px-6 py-3 font-semibold text-fg md:px-8">
        <span>{journeyResult.what}</span>
        <span className="font-display">{journeyResult.value}</span>
      </p>
    </div>
  );
}
