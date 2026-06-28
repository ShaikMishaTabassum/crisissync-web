type SectionHeadingProps = {
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignClass}`}>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-text-muted sm:text-base lg:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
