import { prices } from "@/content/process";

// Prices as three black cards: Talk, Engineer, Build. Each name gets the lime highlighter as it comes in,
// as the audiences do on the home page. Money figures get the lime mark.
export function PriceMenu() {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {prices.map((group, groupIndex) => (
        <div
          key={group.name}
          data-reveal
          style={{ "--i": groupIndex } as React.CSSProperties}
          className={`rounded-card bg-fg p-6 text-surface md:p-8 ${
            groupIndex === 2 ? "lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-x-12" : ""
          }`}
        >
          <h3 className="font-display text-title leading-none lg:col-span-2">
            <span className="mask-word mask-word-ink">{group.name}</span>
          </h3>
          {group.items.map((item) => (
            <div key={item.name} className="mt-6 border-t border-surface/20 pt-5">{/* taste-skill-ignore: price rows */}
              <div className="flex items-baseline justify-between gap-6 text-body">
                <span className="font-semibold">{item.name}</span>
                <span className={`tabular shrink-0 font-display ${item.price.includes("€") ? "mark" : "text-accent"}`}>
                  {item.price}
                </span>
              </div>
              <p className="mt-1 max-w-[40ch] text-surface/80">{item.note}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
