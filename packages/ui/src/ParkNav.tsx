import { RawIdeaMark } from "./RawIdeaMark";
import { sites, type SiteId } from "./sites";

type ParkNavProps = {
  current: SiteId;
};

// Thin bar above each site's own header that links the three worlds together.
export function ParkNav({ current }: ParkNavProps) {
  const park = sites.find((site) => site.id === "raw-idea")!;

  return (
    <div className="border-b border-(--raw-park-border) bg-(--raw-park-bg) text-(--raw-park-fg) text-xs">
      <nav
        aria-label="RAW Idea worlds"
        className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2 sm:px-6"
      >
        <a href={park.url} className="flex items-center gap-2 opacity-90 hover:opacity-100">
          <RawIdeaMark className="h-3.5 w-auto" />
          <span className="sr-only">Home</span>
        </a>
        <span className="hidden opacity-60 sm:inline">
          {current === "raw-idea" ? "The park" : "A RAW Idea world"}
        </span>
        <ul className="ml-auto flex items-center gap-4">
          {sites.map((site) => (
            <li key={site.id}>
              <a
                href={site.url}
                aria-current={site.id === current ? "page" : undefined}
                className={
                  site.id === current
                    ? "font-semibold underline underline-offset-4"
                    : "opacity-70 hover:opacity-100"
                }
              >
                {site.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
