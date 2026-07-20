import { BodyText } from "@/components/ui/BodyText";
import { CardTitle } from "@/components/ui/CardTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionStack } from "@/components/ui/SectionStack";


const features = [
  {
    title: "Offline Mesh Networking",
    description:
      "Peer-to-peer device mesh maintains communication when towers, satellites, and internet backbone fail.",
    tag: "Connectivity",
  },
  {
    title: "AI Resource Routing",
    description:
      "On-device intelligence prioritizes supply delivery, medical triage, and volunteer deployment in real time.",
    tag: "Intelligence",
  },
  {
    title: "Multi-Agency Sync",
    description:
      "NGOs, government units, and private relief organizations operate on synchronized field data without central dependency.",
    tag: "Coordination",
  },
  {
    title: "Hospital Integration",
    description:
      "Bed capacity, triage queues, and critical supply requests flow directly to field coordination teams.",
    tag: "Healthcare",
  },
  {
    title: "Volunteer Dispatch",
    description:
      "Match skills, location, and availability to emerging needs across disconnected zones automatically.",
    tag: "Field Ops",
  },
  {
    title: "Encrypted Field Communications",
    description:
      "End-to-end encrypted messaging and status broadcasts across mesh nodes with zero cloud dependency.",
    tag: "Security",
  },
];


export function Features() {
  return (
    <Section
      id="features"
      aria-label="Features"
      dataSection="features"
    >

      <SectionStack>

        <SectionHeader
          label="Capabilities"
          title="Built for the field. Engineered for failure."
          description="Every capability in CrisisSync is designed around the assumption that normal infrastructure will not survive. The system thrives in exactly those conditions."
        />


        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

          {features.map((feature) => (

            <GlassCard key={feature.title}>

              <div className="flex flex-col gap-5">

                <SectionLabel accent>
                  {feature.tag}
                </SectionLabel>


                <CardTitle>
                  {feature.title}
                </CardTitle>


                <BodyText>
                  {feature.description}
                </BodyText>

              </div>

            </GlassCard>

          ))}

        </div>

      </SectionStack>

    </Section>
  );
}
