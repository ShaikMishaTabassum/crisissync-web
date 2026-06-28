import { BodyText } from "@/src/components/ui/BodyText";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";
import { StatValue } from "@/src/components/ui/StatValue";

const painPoints = [
  {
    stat: "72%",
    label:
      "Coordination delay when cellular networks fail within the first 48 hours of a disaster",
  },
  {
    stat: "4.2M",
    label:
      "People affected annually by infrastructure collapse during emergency response windows",
  },
  {
    stat: "0%",
    label:
      "Visibility for field teams operating beyond centralized command reach",
  },
];

export function Problem() {
  return (
    <Section id="problem" aria-label="Problem" dataSection="problem">
      <SectionStack>
        <SectionHeader
          label="System Failure"
          title="When infrastructure collapses, coordination collapses with it."
          description="Disasters sever the networks that emergency teams depend on. NGOs, hospitals, and volunteers operate in isolation — duplicating effort, missing critical windows, and losing lives in the gaps between systems."
        />

        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {painPoints.map((point) => (
            <GlassCard key={point.stat}>
              <div className="flex flex-col gap-4">
                <StatValue>{point.stat}</StatValue>
                <BodyText>{point.label}</BodyText>
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard gradient padding="lg">
          <blockquote className="max-w-3xl text-lg font-medium leading-relaxed text-white/80 sm:text-xl lg:text-2xl">
            &ldquo;We had supplies, volunteers, and medical teams — but no shared
            reality. Every organization was solving a different version of the
            same crisis.&rdquo;
          </blockquote>
          <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.2em] text-text-subtle sm:text-xs">
            Field Operations Lead — Southeast Asia Relief Coalition
          </p>
        </GlassCard>
      </SectionStack>
    </Section>
  );
}
