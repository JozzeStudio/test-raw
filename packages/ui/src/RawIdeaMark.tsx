type RawIdeaMarkProps = {
  className?: string;
  title?: string;
};

// Placeholder wordmark. Swap for the real logo in apps/raw-idea/public/media/logo.
export function RawIdeaMark({ className, title = "RAW Idea" }: RawIdeaMarkProps) {
  return (
    <svg
      viewBox="0 0 120 24"
      role="img"
      aria-label={title}
      className={className}
      fill="currentColor"
    >
      <rect x="1.5" y="3.5" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="7" y="9" width="6" height="6" />
      <text
        x="28"
        y="18"
        fontFamily="inherit"
        fontSize="16"
        fontWeight="800"
        letterSpacing="0.5"
      >
        RAW IDEA
      </text>
    </svg>
  );
}
