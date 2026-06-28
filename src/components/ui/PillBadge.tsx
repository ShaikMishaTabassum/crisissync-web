import { GlowDot } from "./GlowDot";

type PillBadgeProps = {
  label: string;
  className?: string;
};

export function PillBadge({ label, className = "" }: PillBadgeProps) {
  return (
    <div
      className={`flex items-center gap-2 rounded-full border border-border-strong bg-glass-surface-light px-4 py-2 backdrop-blur-sm ${className}`}
    >
      <GlowDot />
      <span className="text-[10px] font-medium tracking-[0.12em] text-white/90 sm:text-xs">
        {label}
      </span>
    </div>
  );
}
