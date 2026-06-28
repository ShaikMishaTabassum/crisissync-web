import { BodyText } from "@/src/components/ui/BodyText";
import { CardTitle } from "@/src/components/ui/CardTitle";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";

const technologies = [
  {
    name: "Mesh Networking",
    detail: "BLE / Wi-Fi Direct / LoRa hybrid peer topology",
  },
  {
    name: "Edge AI",
    detail: "On-device inference for routing and threat scoring",
  },
  {
    name: "Offline-First DB",
    detail: "Conflict-free replicated data sync (CRDT)",
  },
  {
    name: "Zero-Knowledge Comms",
    detail: "End-to-end encrypted mesh messaging",
  },
  {
    name: "Geospatial Engine",
    detail: "Offline map tiles and zone boundary logic",
  },
  {
    name: "Modular API Layer",
    detail: "Hospital, NGO, and government system adapters",
  },
];

export function Tech() {
  return (
    <Section id="technology" aria-label="Technology" dataSection="technology">
      <SectionStack>
        <SectionHeader
          label="Architecture"
          title="Technology that survives what networks cannot."
          description="CrisisSync is built on a stack designed for adversarial conditions — intermittent connectivity, constrained hardware, and the need for absolute data integrity across autonomous nodes."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {technologies.map((tech) => (
            <GlassCard key={tech.name}>
              <div className="flex flex-col gap-3">
                <CardTitle>{tech.name}</CardTitle>
                <BodyText>{tech.detail}</BodyText>
              </div>
            </GlassCard>
          ))}
        </div>
      </SectionStack>
    </Section>
  );
}
