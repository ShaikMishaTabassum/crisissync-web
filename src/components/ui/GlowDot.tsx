type GlowDotProps = {
  className?: string;
  size?: "sm" | "md";
};

export function GlowDot({ className = "", size = "sm" }: GlowDotProps) {
  const sizeClass = size === "md" ? "size-2" : "size-1.5";

  return (
    <span
      className={`${sizeClass} shrink-0 rounded-full bg-hero-accent shadow-[0_0_6px_var(--color-hero-accent)] ${className}`}
      aria-hidden="true"
    />
  );
}
