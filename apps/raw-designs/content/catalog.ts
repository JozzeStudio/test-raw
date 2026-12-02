export type Tag = "blue" | "pink" | "yellow" | "mint";

export type Collection = {
  slug: string;
  name: string;
  blurb: string;
  tag: Tag;
};

export type ProductKind = "desk" | "cabinet" | "chair" | "table" | "vase" | "bowl" | "bookend";

export type Callout = {
  label: string;
  // Position on the product image, in percent.
  x: number;
  y: number;
};

export type Product = {
  slug: string;
  code: string;
  name: string;
  collection: string;
  // What it is, as named in the picture files ("Chairs", "Coffee tables"): the finer filter in the v8 shop.
  type: string;
  // Photos in public/media/products, first one leads. Use productImage() to get the URL.
  images: string[];
  // Line drawing used by the v7 pages, which have no photos: the nearest of the drawings in LineArt.
  kind: ProductKind;
  price: number;
  blurb: string;
  story: string;
  material: string;
  dimensions: string;
  printTime: string;
  callouts: Callout[];
  parts: string[];
};

// The three main branches, in menu order.
export const collections: Collection[] = [
  { slug: "interior", name: "Interior", blurb: "Chairs and tables with opinions.", tag: "pink" },
  { slug: "decoration", name: "Decoration", blurb: "Vases and shelves that start conversations.", tag: "mint" },
  { slug: "office", name: "Office", blurb: "Desks and quiet pods for people who don't work in a box.", tag: "blue" },
];

// The catalogue: our products, one per picture in public/media/products (a second picture of the same piece,
// like coffeetable1.1, joins its product). Names, prices and specs are PLACEHOLDERS to confirm; prices in EUR.
// story, material, dimensions, printTime, callouts and parts feed the v7 product page.
export const products: Product[] = [
  {
    slug: "drift-bench",
    code: "RD-IN-001",
    name: "Drift Bench",
    collection: "interior",
    type: "Benches",
    images: ["bench1.webp"],
    kind: "table",
    price: 1290,
    blurb: "A bench that rolls like a dune, one layer at a time.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "ribbon-bench",
    code: "RD-IN-002",
    name: "Ribbon Bench",
    collection: "interior",
    type: "Benches",
    images: ["bench2.webp"],
    kind: "table",
    price: 980,
    blurb: "One red ribbon, folded into a seat.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "wave-chair",
    code: "RD-IN-003",
    name: "Wave Chair",
    collection: "interior",
    type: "Chairs",
    images: ["chair1.webp"],
    kind: "chair",
    price: 690,
    blurb: "Sit inside a wave. It holds still.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "dune-chair",
    code: "RD-IN-004",
    name: "Dune Chair",
    collection: "interior",
    type: "Chairs",
    images: ["chair2.webp"],
    kind: "chair",
    price: 690,
    blurb: "Soft curves, stacked in layers you can count.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "flame-chair",
    code: "RD-IN-005",
    name: "Flame Chair",
    collection: "interior",
    type: "Chairs",
    images: ["chair3.webp"],
    kind: "chair",
    price: 540,
    blurb: "One bent sheet of layers. Looks like it moves.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "loop-lounger",
    code: "RD-IN-006",
    name: "Loop Lounger",
    collection: "interior",
    type: "Lounge chairs",
    images: ["lounge chair1.webp"],
    kind: "chair",
    price: 1450,
    blurb: "A chaise drawn in a single looping line.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "fold-lounge-chair",
    code: "RD-IN-007",
    name: "Fold Lounge Chair",
    collection: "interior",
    type: "Lounge chairs",
    images: ["lounge chair 2.webp"],
    kind: "chair",
    price: 1190,
    blurb: "A printed fold with a cushion that invites you in.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "curl-coffee-table",
    code: "RD-IN-008",
    name: "Curl Coffee Table",
    collection: "interior",
    type: "Coffee tables",
    images: ["coffeetable1.webp", "coffeetable1.1.webp"],
    kind: "table",
    price: 860,
    blurb: "A black curl holding up a sheet of glass.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "basin-coffee-table",
    code: "RD-IN-009",
    name: "Basin Coffee Table",
    collection: "interior",
    type: "Coffee tables",
    images: ["coffe table 2.webp"],
    kind: "table",
    price: 920,
    blurb: "A layered basin under glass. Put your keys in the valley.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "ripple-coffee-table",
    code: "RD-IN-010",
    name: "Ripple Coffee Table",
    collection: "interior",
    type: "Coffee tables",
    images: ["coffee table3.webp"],
    kind: "table",
    price: 940,
    blurb: "White waves frozen under a glass top.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "hook-side-table",
    code: "RD-IN-011",
    name: "Hook Side Table",
    collection: "interior",
    type: "Side tables",
    images: ["side table1.webp"],
    kind: "table",
    price: 380,
    blurb: "A side table that curls back on itself.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "stub-stool",
    code: "RD-IN-012",
    name: "Stub Stool",
    collection: "interior",
    type: "Stools",
    images: ["stool1.webp"],
    kind: "table",
    price: 220,
    blurb: "Short, sturdy and a little smug about it.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "wave-shelf",
    code: "RD-DE-001",
    name: "Wave Shelf",
    collection: "decoration",
    type: "Shelves",
    images: ["shelf1.webp"],
    kind: "bookend",
    price: 640,
    blurb: "A wall shelf in ribs, rolling like a wave.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "spiral-vase",
    code: "RD-DE-002",
    name: "Spiral Vase",
    collection: "decoration",
    type: "Vases",
    images: ["vase1.webp"],
    kind: "vase",
    price: 95,
    blurb: "One continuous line, turned as it rises.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "facet-vase",
    code: "RD-DE-003",
    name: "Facet Vase",
    collection: "decoration",
    type: "Vases",
    images: ["vase2.webp"],
    kind: "vase",
    price: 120,
    blurb: "Clear, faceted, catches every light in the room.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "gem-vase",
    code: "RD-DE-004",
    name: "Gem Vase",
    collection: "decoration",
    type: "Vases",
    images: ["vase3.webp"],
    kind: "vase",
    price: 120,
    blurb: "The facet vase's moodier sibling.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "strata-desk",
    code: "RD-OF-001",
    name: "Strata Desk",
    collection: "office",
    type: "Desks",
    images: ["desk1.webp"],
    kind: "desk",
    price: 2400,
    blurb: "A reception desk built up in strata, lit from below.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
  {
    slug: "hush-pod",
    code: "RD-OF-002",
    name: "Hush Pod",
    collection: "office",
    type: "Pods",
    images: ["silent pod.webp"],
    kind: "cabinet",
    price: 6900,
    blurb: "A quiet pod for calls and focus, printed by RAW Idea.",
    story: "Placeholder: the story of the piece, why it looks the way it does, and who it's for.",
    material: "rPETG (TBD)",
    dimensions: "TBD",
    printTime: "TBD h",
    callouts: [
      { label: "Visible print layers", x: 34, y: 38 },
      { label: "Printed in one piece", x: 64, y: 66 },
    ],
    parts: ["TBD"],
  },
];

// The finer filter of the v8 shop, in the order it is shown.
export const productTypes = ["Chairs", "Lounge chairs", "Benches", "Stools", "Coffee tables", "Side tables", "Shelves", "Vases", "Desks", "Pods"];

// URL of a product photo (file names keep the spaces they were saved with).
export function productImage(file: string) {
  return `/media/products/${encodeURIComponent(file)}`;
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(price);
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
