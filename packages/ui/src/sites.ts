export type SiteId = "raw-idea" | "tanaruz" | "raw-designs";

export type Site = {
  id: SiteId;
  name: string;
  tagline: string;
  url: string;
};

// URLs come from env so each deployment can point at the real domains.
export const sites: Site[] = [
  {
    id: "raw-idea",
    name: "RAW Idea",
    tagline: "Your idea, manufactured.",
    url: process.env.NEXT_PUBLIC_RAW_IDEA_URL ?? "http://localhost:3000",
  },
  {
    id: "tanaruz",
    name: "Tanaruz",
    tagline: "Boats built layer by layer.",
    url: process.env.NEXT_PUBLIC_TANARUZ_URL ?? "http://localhost:3001",
  },
  {
    id: "raw-designs",
    name: "RAW Designs",
    tagline: "Design that doesn't fit in a box.",
    url: process.env.NEXT_PUBLIC_RAW_DESIGNS_URL ?? "http://localhost:3002",
  },
];

export function getSite(id: SiteId): Site {
  return sites.find((site) => site.id === id)!;
}
