import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  dataSection?: string;
};

export function Section({
  id,
  children,
  className = "",
  "aria-label": ariaLabel,
  dataSection,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`site-section ${className}`}
      aria-label={ariaLabel}
      {...(dataSection ? { "data-section": dataSection } : {})}
    >
      <div className="site-container">{children}</div>
    </section>
  );
}
