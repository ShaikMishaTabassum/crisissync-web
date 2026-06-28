import { GlowDot } from "./GlowDot";

type SectionLabelProps = {
  children: string;
  accent?: boolean;
  className?: string;
};

export function SectionLabel({
  children,
  accent = false,
  className = "",
}: SectionLabelProps) {
  const color = accent ? "text-hero-accent" : "text-text-subtle";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <GlowDot />
      <span
        className={`text-[10px] font-medium uppercase tracking-[0.22em] sm:text-xs sm:tracking-[0.24em] ${color}`}
      >
        {children}
      </span>
    </div>
  );
}
