import { credits, type CreditId } from "@/content/credits";

// The credit line for the found pictures on a page, set small on coal above the footer.
export function Credits({ ids, label = "Pictures:", via = "via Wikimedia Commons and the Art Institute of Chicago." }: { ids: CreditId[]; label?: string; via?: string }) {
  return (
    <p className="bg-coal px-4 py-6 text-[16px] leading-relaxed text-cream md:px-6">
      <span className="block max-w-[110ch]">
      {label}{" "}
      {ids.map((id, i) => {
        const c = credits[id];
        return (
          <span key={id}>
            <a href={c.href} className="underline underline-offset-2 hover:text-mustard">
              “{c.title}”
            </a>{" "}
            by {c.by}, {c.licence}
            {i < ids.length - 1 ? " · " : `, ${via}`}
          </span>
        );
      })}
      </span>
    </p>
  );
}
