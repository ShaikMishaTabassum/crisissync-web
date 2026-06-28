import type { ReactNode } from "react";

type StatValueSize = "md" | "lg";

type StatValueProps = {
  children: ReactNode;
  size?: StatValueSize;
  className?: string;
};

const sizeStyles: Record<StatValueSize, string> = {
  md: "text-3xl sm:text-4xl",
  lg: "text-4xl sm:text-5xl md:text-6xl",
};

export function StatValue({
  children,
  size = "md",
  className = "",
}: StatValueProps) {
  return (
    <span
      className={`font-semibold tracking-tight text-white ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}
