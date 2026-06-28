import { Button } from "@/src/components/ui/Button";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { PillBadge } from "@/src/components/ui/PillBadge";
import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";

export function CTA() {
  return (
    <Section id="cta" aria-label="Call to action" dataSection="cta">
      <GlassCard gradient padding="lg">
        <div className="flex flex-col items-center gap-8 text-center md:gap-10">
          <SectionHeader
            label="Deploy"
            title="Deploy when it matters most."
            description="Join the network of NGOs, hospitals, and emergency teams building the future of disaster coordination. CrisisSync is ready for the next crisis — is your organization?"
            align="center"
          />

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <Button href="#" variant="primary">Request Deployment</Button>
            <Button href="#">View Documentation</Button>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <PillBadge label="OFFLINE READY" />
            <PillBadge label="FIELD TESTED" />
            <PillBadge label="ZERO CLOUD REQUIRED" />
          </div>
        </div>
      </GlassCard>
    </Section>
  );
}
