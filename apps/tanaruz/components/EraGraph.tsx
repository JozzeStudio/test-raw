import { eras, inherited } from "@/content/story";
import type { Dictionary } from "@/content/i18n";

// Bars run on a log scale up to RUN (% of the width), so 4 years is still a mark next to 10,000.
// The printed row comes first and is the longest: it starts with everything the others learned
// (the hatched part, the length of wood's bar) and adds our own four years on the end.
const RUN = 84;
const scale = (years: number) => (Math.log10(years + 1) / Math.log10(inherited + 1)) * RUN;

export function EraGraph({ dict }: { dict: Dictionary }) {
  const t = dict.pages.story;

  return (
    <ol className="space-y-8 md:space-y-10">
      {eras.map((era) => {
        const text = dict.eras[era.id];
        const us = era.id === "printed";
        return (
          <li key={era.id} className="grid gap-3 md:grid-cols-[16rem_1fr] md:items-center md:gap-8">
            <div>
              <p className={`font-display ${us ? "text-4xl text-accent" : "text-2xl"}`}>{text.material}</p>
              <p className={`mt-1 text-sm ${us ? "text-fg" : "text-muted"}`}>{text.note}</p>
            </div>
            {us ? (
              <div>
                <div className="flex h-14 items-stretch overflow-hidden rounded-full md:h-16">
                  <div
                    className="flex items-center rounded-l-full bg-[repeating-linear-gradient(135deg,var(--raw-surface)_0_10px,var(--raw-line)_10px_12px)] px-5 text-xs uppercase tracking-[0.2em] text-muted"
                    style={{ width: `${RUN}%` }}
                  >
                    <span className="truncate">
                      {t.inheritedLabel} · {dict.eras.wood.label}
                    </span>
                  </div>
                  <div className="flex flex-1 items-center justify-center rounded-r-full bg-accent px-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent-fg">
                    +4
                  </div>
                </div>
                <p className="mt-2 text-right text-sm font-semibold text-accent">{t.oursLabel}</p>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className="h-3 rounded-full bg-gold/70" style={{ width: `${scale(era.years)}%` }} />
                <p className="shrink-0 text-sm text-gold">{text.label}</p>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
