import { BodyText } from "./BodyText";
import { CardTitle } from "./CardTitle";
import { GlassCard } from "./GlassCard";
import { GlowDot } from "./GlowDot";

type StepCardProps = {
  index: string;
  title: string;
  description: string;
  labelPrefix?: string;
};

export function StepCard({
  index,
  title,
  description,
  labelPrefix = "Phase",
}: StepCardProps) {
  return (
    <GlassCard>
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <GlowDot size="md" />
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-text-faint sm:text-xs sm:tracking-[0.24em]">
            {labelPrefix} {index}
          </span>
        </div>
        <CardTitle size="lg">{title}</CardTitle>
        <BodyText>{description}</BodyText>
      </div>
    </GlassCard>
  );
}
