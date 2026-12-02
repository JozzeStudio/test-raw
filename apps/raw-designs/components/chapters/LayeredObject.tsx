import type { ProductKind } from "@/content/catalog";
import { drawings } from "../LineArt";

// Any product drawn as printed: the line drawing's strokes made thick and painted with layer lines.
// The same graphic language as LayeredChair. Stands in for product photography until it exists.
// `id` must be unique on the page (it names the SVG pattern).
export function LayeredObject({
  kind,
  id,
  color = "var(--fil, currentColor)",
  className = "",
}: {
  kind: ProductKind;
  id: string;
  color?: string;
  className?: string;
}) {
  const pattern = `lo-${id}`;
  return (
    <svg viewBox="-4 -4 108 108" className={className} aria-hidden>
      <defs>
        <pattern id={pattern} width="108" height="2.6" patternUnits="userSpaceOnUse">
          <rect width="108" height="2.6" style={{ fill: color }} />
          <rect y="2" width="108" height="0.6" fill="#000" opacity="0.22" />
        </pattern>
      </defs>
      <path
        d={drawings[kind]}
        fill="none"
        stroke={`url(#${pattern})`}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
