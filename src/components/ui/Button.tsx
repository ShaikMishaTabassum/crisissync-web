import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "nav";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "px-8 border-hero-accent/40 bg-hero-accent/10 text-white hover:border-hero-accent/60 hover:bg-hero-accent/20",
  secondary:
    "px-8 border-border-strong bg-glass-surface-light text-white/90 hover:border-white/25 hover:text-white",
  nav: "px-4 py-2 sm:px-5 border-border-strong bg-glass-surface-light text-white/90 hover:border-white/25 hover:text-white",
};

export function Button({
  href,
  children,
  variant = "secondary",
  className = "",
}: ButtonProps) {
  const padding = variant === "nav" ? "" : "py-3";

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full border text-xs font-medium uppercase tracking-[0.14em] backdrop-blur-sm transition-colors ${padding} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
