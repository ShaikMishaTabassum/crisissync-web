import { GlowDot } from "@/src/components/ui/GlowDot";
import { GlassCard } from "@/src/components/ui/GlassCard";
import { GlassPanel } from "@/src/components/ui/GlassPanel";
import { PillBadge } from "@/src/components/ui/PillBadge";
import { Section } from "@/src/components/ui/Section";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { SectionStack } from "@/src/components/ui/SectionStack";
import { StatValue } from "@/src/components/ui/StatValue";

const dashboardPanels = [
  { label: "Active Zones", value: "12", status: "Monitoring" },
  { label: "Teams Deployed", value: "847", status: "In Field" },
  { label: "Supply Routes", value: "34", status: "Active" },
  { label: "Critical Alerts", value: "3", status: "Priority" },
];

const alertItems = [
  "Medical supply chain breach — Zone 7",
  "Volunteer cluster detected — East District",
  "Hospital capacity threshold — St. Meridian",
];

export function Dashboard() {
  return (
    <Section
      id="dashboard"
      aria-label="Mission Control Dashboard"
      dataSection="dashboard"
    >
      <SectionStack>
        <SectionHeader
          label="Mission Control"
          title="Command visibility without command dependency."
          description="The Mission Control interface gives coordinators a cinematic, real-time operational view — field teams, supply lines, hospital status, and AI recommendations in one glass-panel command surface."
        />

        <GlassCard gradient padding="none" dataAttribute="dashboard-preview">
          <div className="flex flex-col gap-6 p-4 sm:gap-8 sm:p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
              <div className="flex items-center gap-3">
                <GlowDot size="md" />
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-text-subtle sm:text-xs sm:tracking-[0.24em]">
                  Mission Control — Live
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <PillBadge label="MESH ACTIVE" />
                <PillBadge label="AI ENGINE ONLINE" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dashboardPanels.map((panel) => (
                <GlassPanel key={panel.label} className="p-5 sm:p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-subtle sm:text-xs">
                    {panel.label}
                  </p>
                  <StatValue className="mt-2 block text-2xl sm:text-3xl">
                    {panel.value}
                  </StatValue>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-hero-accent sm:text-xs">
                    {panel.status}
                  </p>
                </GlassPanel>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-5 lg:gap-6">
              <GlassPanel
                className="min-h-[200px] p-6 lg:col-span-3 lg:min-h-[280px]"
                aria-label="Operational map preview"
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-subtle sm:text-xs">
                  Operational Map
                </p>
                <div className="mt-6 flex min-h-[140px] items-center justify-center">
                  <div className="relative size-32 sm:size-40">
                    <div
                      className="absolute inset-0 rounded-full border border-border-default"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-4 rounded-full border border-border-subtle"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-8 rounded-full border border-white/6"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-hero-accent shadow-[0_0_10px_var(--color-hero-accent)]"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute left-[30%] top-[40%] size-1.5 rounded-full bg-white/60"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute left-[65%] top-[55%] size-1.5 rounded-full bg-white/40"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute left-[50%] top-[25%] size-1.5 rounded-full bg-white/50"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </GlassPanel>

              <GlassPanel className="flex flex-col gap-3 p-6 lg:col-span-2">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-text-subtle sm:text-xs">
                  Priority Alerts
                </p>
                <ul className="flex flex-col gap-3">
                  {alertItems.map((alert) => (
                    <li
                      key={alert}
                      className="flex items-start gap-3 rounded-xl border border-border-subtle bg-glass-surface-light px-4 py-3"
                    >
                      <GlowDot className="mt-1.5" />
                      <span className="text-sm text-white/70">{alert}</span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </div>
          </div>
        </GlassCard>
      </SectionStack>
    </Section>
  );
}
