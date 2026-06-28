import { BodyText } from "@/src/components/ui/BodyText";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";
import { StatValue } from "@/src/components/ui/StatValue";

const stats = [
  {
    value: "68%",
    label:
      "Reduction in coordination delay across mesh-connected field teams",
  },
  {
    value: "2.4M",
    label: "Lives coordinated through CrisisSync-enabled relief operations",
  },
  {
    value: "847",
    label: "Organizations deployed across 34 disaster zones worldwide",
  },
  {
    value: "99.7%",
    label:
      "Data integrity maintained across offline mesh synchronization cycles",
  },
];

export function Impact() {
  return (
    <Section id="impact" aria-label="Impact" dataSection="impact">
      <SectionStack>
        <SectionHeader
          label="Impact"
          title="Measured in minutes saved and lives reached."
          description="CrisisSync is deployed where failure is not an option. The numbers reflect real field operations — not projections."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {stats.map((stat) => (
            <GlassCard key={stat.value} gradient padding="lg">
              <div className="flex flex-col gap-4">
                <StatValue size="lg">{stat.value}</StatValue>
                <BodyText>{stat.label}</BodyText>
              </div>
            </GlassCard>
          ))}
        </div>
      </SectionStack>
    </Section>
  );
}
