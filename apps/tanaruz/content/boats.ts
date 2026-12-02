import type { Dictionary } from "./i18n";

// Structure only. All wording (summaries, taglines, spec labels, city blurbs) is in content/i18n.ts.

export type SpecKey =
  | "hull"
  | "generation"
  | "length"
  | "beam"
  | "capacity"
  | "guests"
  | "propulsion"
  | "weight"
  | "material";

// No value: "hull" shows the dictionary's hull text, everything else shows "TBD" in the visitor's language.
export type Spec = { key: SpecKey; value?: string };

export type VariantSlug = "classic" | "sport" | "club";

export type Variant = {
  slug: VariantSlug;
  name: string;
  // The hull colour the variant is shown in. Club stays under its cover until it is unveiled.
  finish: "navy" | "white" | "covered";
  specs: Spec[];
};

// Properties pointed at on the top-down canal drawing. x/y are percentages of the drawing.
// Text per language is in i18n.ts under pages.boat.properties.
export type PropertyId = "hull" | "texture" | "deck" | "helm" | "stern";
export type Property = { id: PropertyId; x: number; y: number; side: "left" | "right" };

export type Boat = {
  slug: string;
  name: string;
  generation: string;
  // The technical sheet on the class page.
  sheet: Spec[];
  properties: Property[];
  variants: Variant[];
  rentable: boolean;
  forSale: boolean;
};

const variantSpecs: Spec[] = [{ key: "length" }, { key: "guests" }, { key: "propulsion" }];

// Classes, newest last. RIVIER is the first; every new class gets its own entry and its own page
// at /classes/<slug>. Images follow media/images/<boat>-<variant>.jpg.
export const boats: Boat[] = [
  {
    slug: "rivier",
    name: "RIVIER",
    generation: "01",
    sheet: [
      { key: "hull" },
      { key: "generation", value: "01" },
      { key: "length" },
      { key: "beam" },
      { key: "weight" },
      { key: "capacity" },
      { key: "propulsion" },
      { key: "material" },
    ],
    properties: [
      { id: "hull", x: 50, y: 18, side: "right" },
      { id: "texture", x: 38, y: 38, side: "left" },
      { id: "deck", x: 50, y: 52, side: "right" },
      { id: "helm", x: 56, y: 70, side: "right" },
      { id: "stern", x: 46, y: 84, side: "left" },
    ],
    variants: [
      { slug: "classic", name: "Classic", finish: "navy", specs: variantSpecs },
      { slug: "sport", name: "Sport", finish: "white", specs: variantSpecs },
      { slug: "club", name: "Club", finish: "covered", specs: variantSpecs },
    ],
    rentable: true,
    forSale: true,
  },
];

export function getBoat(slug: string) {
  return boats.find((boat) => boat.slug === slug);
}

// Only variants that have been unveiled can be booked or bought.
export const variantNames = boats.flatMap((boat) =>
  boat.variants.filter((v) => v.finish !== "covered").map((v) => `${boat.name} ${v.name}`),
);

// Rental cities. Names, blurbs and restaurant partners per language are in i18n.ts under `locations`.
export const cityIds = ["amsterdam", "utrecht", "rotterdam"] as const;

// The render of the RIVIER used until real photography lands (from inspiration/RIVIER.png).
export const rivierRender = "/media/images/rivier-render.jpg";

export function specValue(spec: Spec, dict: Dictionary): string {
  return spec.value ?? (spec.key === "hull" ? dict.specs.hullValue : dict.specs.tbd);
}
