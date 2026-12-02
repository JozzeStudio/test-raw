// Misprints: pieces that came off the printer a little wrong but are just as strong, sold for less.
// SAMPLE DATA for the v8 preview: the flaws and prices are made up until real misprints exist.
// Each one is a single piece; `slug` points at the product it was meant to be. shiftAt is where the layer slipped (% from the top).

export type Misprint = { id: string; slug: string; flaw: string; price: number; shiftAt: number };

export const misprints: Misprint[] = [
  { id: "mp-01", slug: "flame-chair", flaw: "Layer shift at the seat", price: 380, shiftAt: 52 },
  { id: "mp-02", slug: "spiral-vase", flaw: "Colour change halfway up", price: 60, shiftAt: 44 },
  { id: "mp-03", slug: "ripple-coffee-table", flaw: "A ripple that ripples twice", price: 650, shiftAt: 46 },
  { id: "mp-04", slug: "stub-stool", flaw: "Seam you can see on the side", price: 150, shiftAt: 48 },
  { id: "mp-05", slug: "facet-vase", flaw: "One facet went its own way", price: 80, shiftAt: 56 },
  { id: "mp-06", slug: "hook-side-table", flaw: "Slight warp at the base", price: 260, shiftAt: 60 },
  { id: "mp-07", slug: "wave-chair", flaw: "Wavier than planned", price: 480, shiftAt: 42 },
  { id: "mp-08", slug: "ribbon-bench", flaw: "Stringing under the seat", price: 690, shiftAt: 50 },
];
