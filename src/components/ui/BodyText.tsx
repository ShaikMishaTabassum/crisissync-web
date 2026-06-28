import type { ReactNode } from "react";

type BodyTextProps = {
  children: ReactNode;
  className?: string;
  muted?: boolean;
};

export function BodyText({
  children,
  className = "",
  muted = true,
}: BodyTextProps) {
  const color = muted ? "text-text-muted" : "text-white";

  return (
    <p className={`text-sm leading-relaxed sm:text-base ${color} ${className}`}>
      {children}
    </p>
  );
}
