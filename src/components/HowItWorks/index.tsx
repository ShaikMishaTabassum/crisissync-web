import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";
import { StepCard } from "@/src/components/ui/StepCard";

const steps = [
  {
    step: "01",
    title: "Connect",
    description:
      "Field devices auto-discover and form mesh networks within seconds of deployment. No configuration. No central server.",
  },
  {
    step: "02",
    title: "Coordinate",
    description:
      "Teams, hospitals, and NGOs sync operational data across the mesh. AI begins analyzing patterns immediately.",
  },
  {
    step: "03",
    title: "Deploy",
    description:
      "Resources route to highest-need zones. Volunteers receive missions. Supply chains adapt to live conditions.",
  },
  {
    step: "04",
    title: "Recover",
    description:
      "As infrastructure returns, mesh data reconciles with cloud systems. Lessons persist for the next crisis.",
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      aria-label="How CrisisSync Works"
      dataSection="how-it-works"
    >
      <SectionStack>
        <SectionHeader
          label="Process"
          title="How CrisisSync works."
          description="Four phases from network formation to full recovery — designed to operate entirely disconnected, then seamlessly integrate when the world comes back online."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {steps.map((item) => (
            <StepCard
              key={item.step}
              index={item.step}
              title={item.title}
              description={item.description}
              labelPrefix="Step"
            />
          ))}
        </div>
      </SectionStack>
    </Section>
  );
}
