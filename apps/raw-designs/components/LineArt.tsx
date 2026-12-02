import type { ProductKind } from "@/content/catalog";

// Line drawings per product type. Stand-ins until product photography exists.
export const drawings: Record<ProductKind, string> = {
  desk: "M10 44H90M12 44V48H88V44M18 48V86M82 48V86M14 86H22M78 86H86M62 48V62H82",
  cabinet: "M28 18H72V40H28ZM28 40H72V62H28ZM28 62H72V84H28ZM46 29H54M46 51H54M46 73H54M32 84V88M68 84V88",
  chair: "M34 14C34 10 40 10 40 14V54M40 54H70C74 54 74 60 70 60H40M44 60L38 88M66 60L72 88M40 34H60C64 34 64 28 60 28H40",
  table: "M18 36C18 30 82 30 82 36C82 42 18 42 18 36ZM46 42C42 52 58 60 50 70C44 78 56 80 50 86M36 88H64",
  vase: "M42 14H58M44 14C44 24 32 30 32 52C32 72 40 86 50 86C60 86 68 72 68 52C68 30 56 24 56 14M36 40H64",
  bowl: "M16 50H84M16 50C18 70 32 80 50 80C68 80 82 70 84 50M26 50C30 46 34 54 38 50C42 46 46 54 50 50C54 46 58 54 62 50C66 46 70 54 74 50",
  bookend: "M20 86V34H34V74H44V86ZM56 86V50L72 40V86ZM18 86H82",
};

// Colour comes from the parent (currentColor), so it works on paper and on black pages.
export function LineArt({ kind, className = "" }: { kind: ProductKind; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d={drawings[kind]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
