import type { ReactNode } from "react";

type CardTitleSize = "md" | "lg";

type CardTitleProps = {
  children: ReactNode;
  size?: CardTitleSize;
  className?: string;
};

const sizeStyles: Record<CardTitleSize, string> = {
  md: "text-lg",
  lg: "text-xl sm:text-2xl",
};

export function CardTitle({
  children,
  size = "md",
  className = "",
}: CardTitleProps) {
  return (
    <h3
      className={`font-semibold tracking-tight text-white ${sizeStyles[size]} ${className}`}
    >
      {children}
    </h3>
  );
}
