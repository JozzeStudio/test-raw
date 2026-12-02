import { photos, workshop, type OwnPhoto, type Photo } from "./media";

export type Capability = {
  title: string;
  summary: string;
  details: string[];
  photo: Photo | OwnPhoto;
  tone: "accent" | "ink" | "paper" | "ground";
};

// Placeholder specs. Replace TBD values with the real machine park.
export const processes: Capability[] = [
  {
    title: "Large-format printing",
    summary:
      "Parts the size of a boat hull, printed in one piece. Fewer joints, fewer moulds, no minimum order.",
    details: ["Build volume: TBD", "Layer height: TBD", "Typical lead time: TBD"],
    photo: workshop.largeFormat,
    tone: "accent",
  },
  {
    title: "Engineering",
    summary:
      "Every final quote carries a finite element analysis. We know where the part takes load before we print it.",
    details: ["Load and stiffness checks", "Design changes with you", "Written warranty"],
    photo: workshop.printing,
    tone: "ink",
  },
  {
    title: "Detail",
    summary: "Functional parts, fixtures and housings where the fit has to be right the first time.",
    details: ["Build volume: TBD", "Typical tolerance: TBD", "Typical lead time: TBD"],
    photo: workshop.material,
    tone: "ground",
  },
  {
    title: "Finish, assembly and shipping",
    summary: "Machining, sanding, coating and fitting, then packed and shipped, so the part arrives ready to use.",
    details: ["Post-machining", "Surface finishing", "Assembly and inserts", "Packing and shipping"],
    // Placeholder until RAW Idea's own finishing photograph arrives.
    photo: photos.house,
    tone: "paper",
  },
];

// From RAW Idea's own material note. Uses beyond PPGF are placeholders until confirmed.
export const materials = [
  {
    name: "PPGF",
    use: "Our most used material. Recyclable when it stays pure and free from post-processing.",
    note: "TBD",
  },
  { name: "HDPE", use: "Use: TBD", note: "TBD" },
  { name: "PETG", use: "Use: TBD", note: "TBD" },
];

export const materialStory =
  "Although RAW Idea uses a wide range of materials in its 3D printing work, including PPGF, HDPE and PETG, PPGF is the most used material in our production. PPGF has the advantage of being recyclable when it remains pure and free from post-processing. As a result, many of our products can be shredded and reused. This approach supports our commitment to sustainability in production.";

export const runs = [
  { title: "One part", body: "A single prototype to test fit, form and function before you commit." },
  { title: "A batch", body: "Small and medium series for pilots, spare parts or a first product launch." },
  { title: "Ongoing production", body: "Repeat orders on your schedule, with the same settings every time." },
];

export const included = [
  "Finite element analysis on every final quote",
  "A written warranty on the part",
  "Finishing to the agreed spec",
  "Packing and shipping to your door",
  "Engineering hours deducted from the print",
];
