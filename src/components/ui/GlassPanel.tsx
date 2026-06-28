import type { ReactNode } from "react";

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
};

export function GlassPanel({ children, className = "" }: GlassPanelProps) {
  return (
    <div
      className={`rounded-2xl border border-border-default bg-glass-inner backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
