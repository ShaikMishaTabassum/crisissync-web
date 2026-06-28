type BrandMarkSize = "sm" | "md" | "lg";

type BrandMarkProps = {
  size?: BrandMarkSize;
  className?: string;
};

const sizeStyles: Record<
  BrandMarkSize,
  { container: string; dot: string; radius: string }
> = {
  sm: {
    container: "size-7 rounded-md",
    dot: "size-1.5 shadow-[0_0_8px_var(--color-hero-accent)]",
    radius: "rounded-md",
  },
  md: {
    container: "size-9 sm:size-10 rounded-lg",
    dot: "size-2 shadow-[0_0_10px_var(--color-hero-accent),0_0_20px_var(--color-hero-accent)]",
    radius: "rounded-lg",
  },
  lg: {
    container: "size-14 rounded-xl",
    dot: "size-3 shadow-[0_0_12px_var(--color-hero-accent),0_0_24px_var(--color-hero-accent)]",
    radius: "rounded-xl",
  },
};

export function BrandMark({ size = "md", className = "" }: BrandMarkProps) {
  const styles = sizeStyles[size];

  return (
    <span
      className={`flex items-center justify-center border border-border-default bg-glass-surface backdrop-blur-md ${styles.container} ${styles.radius} ${className}`}
      aria-hidden="true"
    >
      <span
        className={`rounded-full bg-hero-accent ${styles.dot}`}
      />
    </span>
  );
}
