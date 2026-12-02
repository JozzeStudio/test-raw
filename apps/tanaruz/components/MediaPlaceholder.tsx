type MediaPlaceholderProps = {
  label: string;
  className?: string;
};

// Stand-in for photos and video until files land in public/media.
export function MediaPlaceholder({ label, className = "aspect-[4/3]" }: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`flex items-end bg-[linear-gradient(160deg,var(--raw-surface),var(--raw-bg))] p-3 ${className}`}
    >
      <span className="rounded-full bg-bg/80 px-3 py-1 font-mono text-[11px] text-muted">{label}</span>
    </div>
  );
}
