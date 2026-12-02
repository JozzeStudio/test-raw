// The flag we fly: black, skull and crossbones, a little torn at the fly end.
export function PirateFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Pirate flag">
      {/* pole */}
      <rect x="10" y="4" width="6" height="196" rx="3" fill="#d9a65a" />
      <circle cx="13" cy="6" r="6" fill="#d9a65a" />
      {/* flag, waving, torn at the end */}
      <path
        d="M16 14 C 70 0, 120 30, 176 14 C 196 8, 214 10, 230 16 L 222 34 L 232 50 L 220 66 L 230 84 C 212 78, 196 78, 176 84 C 120 100, 70 70, 16 86 Z"
        fill="#0c0c0c"
      />
      {/* crossbones */}
      <g fill="#f3f4f1">
        <g transform="rotate(32 118 50)">
          <rect x="74" y="46" width="88" height="8" rx="4" />
          <circle cx="74" cy="46" r="5" />
          <circle cx="74" cy="54" r="5" />
          <circle cx="162" cy="46" r="5" />
          <circle cx="162" cy="54" r="5" />
        </g>
        <g transform="rotate(-32 118 50)">
          <rect x="74" y="46" width="88" height="8" rx="4" />
          <circle cx="74" cy="46" r="5" />
          <circle cx="74" cy="54" r="5" />
          <circle cx="162" cy="46" r="5" />
          <circle cx="162" cy="54" r="5" />
        </g>
        {/* skull */}
        <circle cx="118" cy="42" r="19" />
        <rect x="106" y="52" width="24" height="14" rx="4" />
      </g>
      <g fill="#0c0c0c">
        <circle cx="111" cy="42" r="5" />
        <circle cx="125" cy="42" r="5" />
        <path d="M118 49 l-3 5 h6 z" />
        <rect x="111" y="60" width="2" height="6" />
        <rect x="117" y="60" width="2" height="6" />
        <rect x="123" y="60" width="2" height="6" />
      </g>
    </svg>
  );
}
