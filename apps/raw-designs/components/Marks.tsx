// Each destination owns one symbol everywhere (the menu, the section pages' giant shapes, Contact's speech bubble).
// The symbols were first drawn for the v6 poster kit; the rest of that kit is in /snapshots.
const shapes = [
  "polygon(18% 50%, 32% 22%, 68% 22%, 82% 50%, 68% 78%, 32% 78%)", // hexagon
  "ellipse(30% 20% at 50% 50%)", // oval
  "polygon(12% 50%, 50% 30%, 88% 50%, 50% 70%)", // diamond
  "polygon(20% 50%, 30% 32%, 42% 38%, 50% 30%, 58% 38%, 70% 32%, 80% 50%, 70% 68%, 58% 62%, 50% 70%, 42% 62%, 30% 68%)", // wavy
  "polygon(30% 35%, 70% 35%, 82% 50%, 70% 65%, 30% 65%, 18% 50%)", // lozenge
  "polygon(22% 28%, 78% 28%, 78% 62%, 46% 62%, 32% 76%, 34% 62%, 22% 62%)", // speech bubble (Contact)
];

// Each destination keeps one symbol everywhere (colour grid, menu hover).
const marks: Record<string, { shape: number; color: string }> = {
  "/collections/interior": { shape: 0, color: "bg-red" },
  "/collections/decoration": { shape: 1, color: "bg-green" },
  "/collections/office": { shape: 2, color: "bg-blue" },
  "/shop": { shape: 3, color: "bg-mustard" },
  "/about": { shape: 4, color: "bg-cream" },
  "/contact": { shape: 5, color: "bg-cream" },
};

// The symbol on its own, e.g. beside a menu link. Same geometry as the grid, drawn in a 4:3 box.
export function Mark({ href, className = "" }: { href: string; className?: string }) {
  const mark = marks[href];
  if (!mark) return null;
  return <span aria-hidden className={`inline-block aspect-[4/3] ${mark.color} ${className}`} style={{ clipPath: shapes[mark.shape] }} />;
}
