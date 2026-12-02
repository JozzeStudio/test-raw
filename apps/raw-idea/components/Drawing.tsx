import type { Drawing as DrawingKind } from "@/content/projects";

// Flat drawings of our own projects, built from printed layers, until real photographs land.
// Each shape is made of horizontal bands, the way the printer builds it.

const ink = "var(--raw-fg)";
const accent = "var(--raw-accent)";
const paper = "var(--raw-surface)";

function Layers({ x, y, width, height, step = 9, fill = ink }: { x: number; y: number; width: number; height: number; step?: number; fill?: string }) {
  const rows = Math.floor(height / step);
  return (
    <g>
      {Array.from({ length: rows }, (_, row) => (
        <rect key={row} x={x} y={y + row * step} width={width} height={step - 3} fill={fill} />
      ))}
    </g>
  );
}

function Hull() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" role="img" aria-label="Drawing of a printed boat hull, built in layers">
      <defs>
        <clipPath id="hull-shape">
          <path d="M40 150 H560 L520 250 Q480 300 380 300 H170 Q90 300 70 240 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#hull-shape)">
        <Layers x={0} y={150} width={600} height={160} />
      </g>
      <rect x="40" y="138" width="520" height="12" fill={ink} />
      <rect x="0" y="318" width="600" height="10" fill={ink} opacity="0.25" />
      <rect x="60" y="340" width="480" height="8" fill={ink} opacity="0.15" />
    </svg>
  );
}

function Chair() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" role="img" aria-label="Drawing of a printed chair, built in layers">
      <defs>
        <clipPath id="chair-shape">
          <path d="M210 40 H390 V200 H420 V360 H380 V250 H220 V360 H180 V200 H210 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#chair-shape)">
        <Layers x={150} y={40} width={300} height={330} fill={paper} />
      </g>
      <rect x="170" y="196" width="260" height="14" fill={accent} />
    </svg>
  );
}

function Bracket() {
  return (
    <svg viewBox="0 0 600 400" className="h-full w-full" role="img" aria-label="Drawing of a printed mounting bracket, built in layers">
      <defs>
        <clipPath id="bracket-shape">
          <path d="M120 80 H220 V260 H480 V340 H120 Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#bracket-shape)">
        <Layers x={100} y={80} width={400} height={270} fill={ink} />
      </g>
      <circle cx="170" cy="140" r="20" fill={paper} />
      <circle cx="170" cy="210" r="20" fill={paper} />
      <circle cx="320" cy="300" r="18" fill={paper} />
      <circle cx="420" cy="300" r="18" fill={paper} />
      <path d="M220 260 L220 200 Q220 260 280 260 Z" fill={ink} />
    </svg>
  );
}

const drawings = { hull: Hull, chair: Chair, bracket: Bracket };

const grounds: Record<DrawingKind, string> = {
  hull: "bg-accent",
  chair: "bg-fg",
  bracket: "bg-[#bfc5cc]",
};

export function Drawing({ kind, className = "aspect-[3/2]" }: { kind: DrawingKind; className?: string }) {
  const Shape = drawings[kind];
  return (
    <div className={`${grounds[kind]} ${className} flex items-center justify-center p-6`}>
      <Shape />
    </div>
  );
}
