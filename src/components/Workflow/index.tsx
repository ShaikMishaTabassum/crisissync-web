import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";
import { StepCard } from "@/src/components/ui/StepCard";

const steps = [
  {
    phase: "01",
    title: "Detect",
    description:
      "Field sensors, volunteer reports, and hospital feeds aggregate into a unified threat map — even with zero internet.",
  },
  {
    phase: "02",
    title: "Analyze",
    description:
      "Edge AI models score urgency, predict resource depletion, and identify coordination gaps across disconnected zones.",
  },
  {
    phase: "03",
    title: "Route",
    description:
      "Optimal supply chains, medical teams, and volunteer units are assigned through mesh-propagated directives.",
  },
  {
    phase: "04",
    title: "Deploy",
    description:
      "Teams receive encrypted mission briefs with live status updates as conditions shift across the operational theater.",
  },
  {
    phase: "05",
    title: "Monitor",
    description:
      "Command centers track mission completion, reconcile data on reconnect, and adapt strategy in continuous cycles.",
  },
];

export function Workflow() {
  return (
    <Section
      id="workflow"
      aria-label="AI Coordination Workflow"
      dataSection="workflow"
    >
      <SectionStack>
        <SectionHeader
          label="AI Coordination"
          title="From signal to deployment in seconds."
          description="CrisisSync's AI coordination engine runs entirely on edge devices within the mesh. No cloud dependency. No latency. Decisions propagate at the speed of the network itself."
        />

        <div className="flex flex-col gap-4 sm:gap-6">
          {steps.map((step) => (
            <StepCard
              key={step.phase}
              index={step.phase}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </SectionStack>
    </Section>
  );
}
