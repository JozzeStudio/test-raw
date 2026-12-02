export const wordmarkLetters = ["T", "A", "N", "A", "R", "U", "Z"];

type WordmarkProps = {
  className?: string;
};

// TANARUZ set live in Waterlijn, matching public/media/logo/Logo in font.png.
export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span aria-label="Tanaruz" role="img" className={`font-display tracking-[0.12em] ${className}`}>
      {wordmarkLetters.join("")}
    </span>
  );
}
