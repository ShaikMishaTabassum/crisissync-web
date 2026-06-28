import { SectionHeading } from "./SectionHeading";
import { SectionLabel } from "./SectionLabel";

type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "items-center text-center" : "";

  return (
    <div className={`flex flex-col gap-5 md:gap-6 ${alignClass}`}>
      <SectionLabel className={align === "center" ? "justify-center" : ""}>
        {label}
      </SectionLabel>
      <SectionHeading
        title={title}
        description={description}
        align={align}
      />
    </div>
  );
}
