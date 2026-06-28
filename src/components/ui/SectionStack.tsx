import type { ReactNode } from "react";

type SectionStackProps = {
  children: ReactNode;
  className?: string;
};

export function SectionStack({ children, className = "" }: SectionStackProps) {
  return (
    <div className={`flex flex-col gap-12 lg:gap-16 ${className}`}>
      {children}
    </div>
  );
}
