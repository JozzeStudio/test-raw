import Image from "next/image";
import { processes, type Capability } from "@/content/capabilities";
import { Caption } from "./Figure";

const tones: Record<Capability["tone"], string> = {
  accent: "bg-accent text-fg",
  ink: "bg-fg text-surface",
  ground: "bg-[#bfc5cc] text-fg",
  paper: "bg-surface text-fg",
};

// Capabilities as stacked sheets: each slides over the last and leaves its title band showing.
// Every sheet ends on the same line (--stack-h below the header), so earlier sheets are taller by one band each.
// That way, once the last sheet lands right under the one before, the whole stack scrolls on together:
// no sheet ever rises past another. Photos share one fixed height that fits inside the last, shortest sheet.
const BAND = 72;
export function CapabilitySheets({ details = false }: { details?: boolean }) {
  return (
    <div
      style={
        {
          "--stack-h": "min(100svh - 92px, 680px)",
          "--fig-h": `calc(var(--stack-h) - ${(processes.length - 1) * BAND + 84}px)`,
        } as React.CSSProperties
      }
    >
      {processes.map((process, index) => (
        <article
          key={process.title}
          className={`${tones[process.tone]} grid grid-cols-1 overflow-hidden rounded-t-card md:sticky md:h-[var(--sheet-h)] md:grid-cols-12`}
          style={
            {
              top: `${80 + index * BAND}px`,
              "--sheet-h": `calc(var(--stack-h) - ${index * BAND}px)`,
            } as React.CSSProperties
          }
        >
          <div className="flex min-w-0 flex-col gap-6 p-6 md:col-span-6 md:p-10">
            <h3 className="text-sub md:h-[40px]">{process.title}</h3>
            <div className="md:mt-2">
              <p className="max-w-[40ch] text-body">{process.summary}</p>
              {details && (
                <ul className="label mt-8 space-y-2 border-l-2 border-current pl-5">
                  {process.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <figure className="relative order-first m-3 aspect-[4/3] overflow-hidden rounded-2xl md:order-none md:col-span-6 md:mt-[72px] md:h-[var(--fig-h)] md:-translate-x-[15%] md:self-start md:aspect-auto">
            <Image
              src={process.photo.src}
              alt={process.photo.alt}
              fill
              // The frame is half the sheet wide but nearly full height, so a wide photo is cropped at the sides
              // and needs more pixels than half the screen: ask for a full-width file.
              sizes="100vw"
              quality={"own" in process.photo ? 90 : 75}
              className={`object-cover ${"own" in process.photo ? "" : "photo-tone"}`}
            />
            <Caption>{process.photo.caption}</Caption>
          </figure>
        </article>
      ))}
      {/* No room after the last sheet: once it lands, the whole stack scrolls on with the page. */}
    </div>
  );
}
