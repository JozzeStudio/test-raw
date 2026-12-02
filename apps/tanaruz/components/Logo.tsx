import { Wordmark } from "./Wordmark";

// The Tanaruz mark, cut out of public/media/logo/tanaruz logo.png as a white shape on transparent
// (tanaruz-mark.png). It is drawn as a mask filled with the text colour, so it follows the header.
const mark = "url(/media/logo/tanaruz-mark.png) center / contain no-repeat";

// The lockup: the mark, a dash, then TANARUZ.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden className="block h-[1.3em] w-[4em] shrink-0 bg-current" style={{ mask: mark, WebkitMask: mark }} />
      <span aria-hidden className="h-[1.3em] w-px bg-current opacity-50" />
      <Wordmark />
    </span>
  );
}
