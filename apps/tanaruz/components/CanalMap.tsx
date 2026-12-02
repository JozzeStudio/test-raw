import type { Property } from "@/content/boats";

type CanalMapProps = {
  label: string;
  properties: (Property & { title: string; body: string })[];
};

// The boat seen from above, moored in the middle of a Dutch canal: quays, street and canal houses
// either side, a bridge upstream. Bubbles point at its properties. Swap the drawing for a drone shot
// (media/images/rivier-top-down.jpg) when there is one; the bubble positions are percentages, so
// they can be moved onto the photo in content/boats.ts.
export function CanalMap({ label, properties }: CanalMapProps) {
  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#2d6f78]">
      <svg viewBox="0 0 800 1000" className="absolute inset-0 size-full" role="img" aria-label={label}>
        <defs>
          <pattern id="ripple" width="60" height="26" patternUnits="userSpaceOnUse">
            <path d="M0 13c10-6 20-6 30 0s20 6 30 0" fill="none" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="2" />
          </pattern>
          <pattern id="cobble" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#b9b2a6" />
            <rect x="1" y="1" width="12" height="5" rx="1.5" fill="#c6bfb3" />
            <rect x="-6" y="8" width="12" height="5" rx="1.5" fill="#c6bfb3" />
            <rect x="8" y="8" width="12" height="5" rx="1.5" fill="#c6bfb3" />
          </pattern>
        </defs>

        {/* water */}
        <rect x="220" y="0" width="360" height="1000" fill="#2d6f78" />
        <rect x="220" y="0" width="360" height="1000" fill="url(#ripple)" />

        {/* quays and streets, both banks */}
        {[0, 1].map((side) => {
          const flip = side ? "translate(800 0) scale(-1 1)" : undefined;
          return (
            <g key={side} transform={flip}>
              <rect x="0" y="0" width="220" height="1000" fill="url(#cobble)" />
              <rect x="196" y="0" width="24" height="1000" fill="#7d776d" />
              {/* canal houses: roofs with their ridges */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <g key={i}>
                  <rect
                    x="0"
                    y={i * 125 + 4}
                    width={96 + ((i * 17) % 22)}
                    height="117"
                    fill={["#8a4b3a", "#6f3d33", "#9c5a43", "#5d3a33"][i % 4]}
                  />
                  <line x1="0" x2={96 + ((i * 17) % 22)} y1={i * 125 + 62} y2={i * 125 + 62} stroke="#000" strokeOpacity="0.25" strokeWidth="3" />
                </g>
              ))}
              {/* trees along the quay */}
              {[90, 330, 570, 810].map((y) => (
                <g key={y}>
                  <circle cx="168" cy={y} r="34" fill="#4f6b45" />
                  <circle cx="160" cy={y - 8} r="20" fill="#5f7d52" />
                </g>
              ))}
              {/* bollards */}
              {[200, 450, 700, 950].map((y) => (
                <circle key={y} cx="208" cy={y} r="5" fill="#2f2d2a" />
              ))}
            </g>
          );
        })}

        {/* bridge upstream */}
        <rect x="190" y="0" width="420" height="60" fill="#8f8779" />
        <rect x="190" y="56" width="420" height="10" fill="#000" opacity="0.2" />

        {/* the boat, bow upstream; the hull's print layers drawn as offset lines */}
        <g>
          <ellipse cx="400" cy="530" rx="150" ry="400" fill="#000" opacity="0.12" />
          <path
            id="hull"
            d="M400 150 C 470 200, 510 300, 510 420 L 510 820 Q 510 870 460 870 L 340 870 Q 290 870 290 820 L 290 420 C 290 300, 330 200, 400 150 Z"
            fill="#1d2747"
          />
          {[0.97, 0.94, 0.91].map((s) => (
            <path
              key={s}
              d="M400 150 C 470 200, 510 300, 510 420 L 510 820 Q 510 870 460 870 L 340 870 Q 290 870 290 820 L 290 420 C 290 300, 330 200, 400 150 Z"
              fill="none"
              stroke="#4a5a8a"
              strokeWidth="2"
              transform={`translate(${400 * (1 - s)} ${520 * (1 - s)}) scale(${s})`}
            />
          ))}
          {/* deck */}
          <path
            d="M400 215 C 452 255, 480 330, 480 430 L 480 805 Q 480 840 450 840 L 350 840 Q 320 840 320 805 L 320 430 C 320 330, 348 255, 400 215 Z"
            fill="#c9c3b6"
          />
          {/* seats */}
          <rect x="332" y="440" width="136" height="44" rx="10" fill="#e8e2d6" />
          <rect x="332" y="560" width="136" height="44" rx="10" fill="#e8e2d6" />
          <rect x="332" y="760" width="136" height="56" rx="12" fill="#e8e2d6" />
          {/* helm */}
          <rect x="420" y="660" width="44" height="34" rx="6" fill="#1d2747" />
          <circle cx="442" cy="650" r="12" fill="none" stroke="#1d2747" strokeWidth="4" />
          {/* motor */}
          <rect x="378" y="868" width="44" height="34" rx="8" fill="#2a2a2a" />
          {/* wake */}
          <path d="M360 910 C 330 950, 300 980, 280 1000 M440 910 C 470 950, 500 980, 520 1000" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" fill="none" />
        </g>
      </svg>

      {/* Property bubbles */}
      {properties.map((property, i) => (
        <div
          key={property.id}
          className="absolute"
          style={{ left: `${property.x}%`, top: `${property.y}%` }}
        >
          <span className="absolute -top-2 -left-2 grid size-4 place-items-center rounded-full bg-accent ring-4 ring-accent/30" />
          <div
            className={`absolute top-0 w-[min(15rem,34vw)] -translate-y-1/2 ${
              property.side === "right" ? "left-6 sm:left-10" : "right-6 sm:right-10"
            }`}
          >
            <div className="rounded-2xl bg-mist/95 p-3 text-ink shadow-xl backdrop-blur sm:p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent">0{i + 1}</p>
              <p className="mt-1 font-display text-sm leading-tight sm:text-lg">{property.title}</p>
              <p className="mt-1 hidden text-sm text-ink/75 md:block">{property.body}</p>
            </div>
          </div>
        </div>
      ))}
    </figure>
  );
}
