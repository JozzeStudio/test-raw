import { cityIds } from "@/content/boats";
import { fill, type Dictionary } from "@/content/i18n";

// Where to find the boats: the three cities, and dinner and a sail at our restaurant partner.
// Used on home, /rent and each class page.
export function CityList({ dict }: { dict: Dictionary }) {
  const t = dict.home.rent;
  const dinner = dict.pages.rent;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
      {cityIds.map((id) => {
        const city = dict.locations[id];
        return (
          <div key={id} className="flex flex-col rounded-3xl bg-surface p-8">
            <h3 className="font-display text-3xl">{city.name}</h3>
            <p className="mt-3 text-muted">{city.blurb}</p>
            {city.partners.length > 0 && (
              <p className="mt-auto pt-8 text-xs uppercase tracking-[0.3em] text-accent">
                {fill(city.partners.length === 1 ? t.partnerOne : t.partnerMany, { n: city.partners.length })}
              </p>
            )}
          </div>
        );
      })}
      {/* The restaurant experience: book dinner, sail the boat. Rotterdam first. */}
      <div className="flex flex-col rounded-3xl bg-accent p-8 text-accent-fg md:col-span-2 lg:col-span-1">
        <p className="text-xs font-semibold uppercase tracking-[0.3em]">{dinner.dinnerEyebrow}</p>
        <h3 className="mt-4 font-display text-3xl leading-tight">{dinner.dinnerTitle}</h3>
        <p className="mt-3">{dinner.dinnerBody}</p>
      </div>
    </div>
  );
}
