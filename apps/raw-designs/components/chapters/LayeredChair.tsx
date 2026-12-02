// The Wobble Chair drawn as printed: thick strokes painted with a pattern of layer lines.
// The colour comes from --fil on a parent (the filament picker), so it can change without script.
export function LayeredChair({ id, className = "" }: { id: string; className?: string }) {
  const pattern = `layers-${id}`;
  return (
    <svg viewBox="0 0 220 230" className={className} aria-hidden>
      <defs>
        <pattern id={pattern} width="220" height="5" patternUnits="userSpaceOnUse">
          <rect className="ch-chair-fill" width="220" height="5" />
          <rect y="3.8" width="220" height="1.2" fill="#000" opacity="0.22" />
        </pattern>
      </defs>
      <g fill="none" stroke={`url(#${pattern})`} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
        {/* backrest post, curling over at the top: the wobble */}
        <path d="M64 128V44C64 22 92 18 100 36" />
        {/* backrest bar */}
        <path d="M64 70H124" />
        {/* seat */}
        <path d="M64 128H170" />
        {/* legs, splayed */}
        <path d="M78 138L60 212" />
        <path d="M156 138L178 212" />
      </g>
    </svg>
  );
}
