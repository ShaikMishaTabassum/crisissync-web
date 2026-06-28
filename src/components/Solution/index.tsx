import { BodyText } from "@/src/components/ui/BodyText";
import { BrandMark } from "@/src/components/ui/BrandMark";
import { CardTitle } from "@/src/components/ui/CardTitle";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { PillBadge } from "@/src/components/ui/PillBadge";
import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";

const capabilities = [
  {
    title: "Decentralized Mesh Network",
    description:
      "Devices form self-healing peer networks without cellular infrastructure. Data propagates across the field autonomously.",
  },
  {
    title: "AI Coordination Engine",
    description:
      "Edge AI analyzes supply chains, team positions, and urgency signals to route resources before human bottlenecks form.",
  },
  {
    title: "Unified Command Layer",
    description:
      "NGOs, hospitals, and volunteer corps share one operational truth — synchronized offline, reconciled when connectivity returns.",
  },
];

export function Solution() {
  return (
    <Section id="solution" aria-label="Solution" dataSection="solution">
      <SectionStack>
        <SectionHeader
          label="The Response"
          title="One operating system for the chaos."
          description="CrisisSync replaces fragmented radio calls, spreadsheets, and siloed apps with a single offline-first coordination layer — powered by mesh networking and AI that works when everything else fails."
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <GlassCard
            gradient
            innerClassName="flex min-h-[280px] items-center justify-center sm:min-h-[360px]"
          >
            <div className="flex flex-col items-center gap-6 text-center">
              <BrandMark size="lg" />
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-text-subtle sm:text-xs">
                Mesh topology active
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <PillBadge label="OFFLINE SYNC" />
                <PillBadge label="EDGE AI ONLINE" />
              </div>
            </div>
          </GlassCard>

          <div className="flex flex-col gap-4 sm:gap-6">
            {capabilities.map((item) => (
              <GlassCard key={item.title}>
                <div className="flex flex-col gap-3">
                  <CardTitle>{item.title}</CardTitle>
                  <BodyText>{item.description}</BodyText>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionStack>
    </Section>
  );
}
