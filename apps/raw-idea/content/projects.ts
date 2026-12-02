export type Drawing = "hull" | "chair" | "bracket";

export type Project = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  summary: string;
  process: string;
  quantity: string;
  drawing: Drawing;
};

// Placeholder case studies. Replace with real projects and photos in public/media/images.
export const projects: Project[] = [
  {
    slug: "tanaruz-hull",
    title: "A printed boat hull",
    client: "Tanaruz",
    sector: "Marine",
    summary: "A full-size hull printed in one piece for canal use.",
    process: "Large-format printing",
    quantity: "Series",
    drawing: "hull",
  },
  {
    slug: "raw-designs-furniture",
    title: "Furniture for RAW Designs",
    client: "RAW Designs",
    sector: "Furniture",
    summary: "Chairs, tables and lamps printed as finished products.",
    process: "Large-format printing and finishing",
    quantity: "Batch",
    drawing: "chair",
  },
  {
    slug: "engineering-prototype",
    title: "A mounting bracket, three versions",
    client: "Placeholder client",
    sector: "Industry",
    summary: "A functional prototype changed three times in two weeks, then made in a batch.",
    process: "Precision printing",
    quantity: "One part, then a batch",
    drawing: "bracket",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export type Discipline = "Marine" | "Furniture" | "Industry";

export type PartType = {
  name: string;
  discipline: Discipline;
  /** One line shown when the spine is opened. */
  description: string;
  /** Placeholder render until real renders land in public/media/images. */
  render: Drawing;
};

// The industries we make products for, and the parts in each. Shown as the glass index on home and /discover.
// Placeholder copy: confirm each line before launch.
export const partTypes: PartType[] = [
  { name: "Boat hulls", discipline: "Marine", render: "hull", description: "Full hulls printed in one piece for canal and harbour boats." },
  { name: "Deck fittings", discipline: "Marine", render: "hull", description: "Cleats, hatches and fittings that stand up to salt water and sun." },
  { name: "Fenders and bumpers", discipline: "Marine", render: "hull", description: "Impact parts shaped to the boat they protect." },
  { name: "Dinghies", discipline: "Marine", render: "hull", description: "Small craft printed whole, light enough to carry." },
  { name: "Chairs", discipline: "Furniture", render: "chair", description: "Seating designed for its load and printed as one piece." },
  { name: "Tables", discipline: "Furniture", render: "chair", description: "Tops and frames printed to size for the room." },
  { name: "Lamps", discipline: "Furniture", render: "chair", description: "Shades and bodies with the layer lines left as the finish." },
  { name: "Shelving", discipline: "Furniture", render: "chair", description: "Wall and standing units in one material, with no fixings to lose." },
  { name: "Planters", discipline: "Furniture", render: "chair", description: "Indoor and outdoor planters for interior design projects." },
  { name: "Garden furniture", discipline: "Furniture", render: "chair", description: "Benches and loungers made for rain and sun." },
  { name: "Jigs and fixtures", discipline: "Industry", render: "bracket", description: "Hold the work in place on the line, made to fit your part." },
  { name: "Mounting brackets", discipline: "Industry", render: "bracket", description: "Brackets shaped to the load and checked by analysis." },
  { name: "Housings", discipline: "Industry", render: "bracket", description: "Enclosures for electronics and machines." },
  { name: "Ducts", discipline: "Industry", render: "bracket", description: "Air and cable ducts in shapes sheet metal cannot make." },
  { name: "Moulds", discipline: "Industry", render: "bracket", description: "Moulds and formwork for short runs." },
  { name: "Spare parts", discipline: "Industry", render: "bracket", description: "Parts no longer sold, measured and printed again." },
];
