import type { ReactNode } from "react";

type GlassCardPadding = "none" | "default" | "lg";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  gradient?: boolean;
  padding?: GlassCardPadding;
  dataAttribute?: string;
};

const paddingStyles: Record<GlassCardPadding, string> = {
  none: "",
  default: "p-6 sm:p-8",
  lg: "p-8 sm:p-10 md:p-12",
};

export function GlassCard({
  children,
  className = "",
  innerClassName = "",
  gradient = false,
  padding = "default",
  dataAttribute,
}: GlassCardProps) {
  const paddingClass = paddingStyles[padding];

  return (
    <div
      className={`relative overflow-hidden rounded-3xl ring-1 ring-inset ring-white/8 ${className}`}
      {...(dataAttribute ? { [`data-${dataAttribute}`]: "" } : {})}
    >
      {gradient ? (
        <>
          <div className="absolute inset-0 bg-[#060a12]" aria-hidden="true" />
          <div
            className="hero-bg-gradient absolute inset-0 opacity-90"
            aria-hidden="true"
          />
          <div
            className="hero-bg-texture absolute inset-0 opacity-40 mix-blend-soft-light"
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          className="absolute inset-0 bg-glass-surface backdrop-blur-md"
          aria-hidden="true"
        />
      )}
      <div className={`relative z-10 ${paddingClass} ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
