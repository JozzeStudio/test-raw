import Image from "next/image";

// The RAW Idea logo: the R tile from public/media/logo and the wordmark set in Kraal.
// Replace the tile with an SVG export of the logo when one exists.
export function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src="/media/logo/raw-idea-icon@3x.png"
        alt=""
        width={size}
        height={Math.round(size * (707 / 768))}
        className="rounded-[18%]"
        priority
        unoptimized
      />
      <span className="font-display text-[1.05rem] leading-[0.95] tracking-[0.02em]">
        RAW
        <br />
        IDEA
      </span>
    </span>
  );
}
