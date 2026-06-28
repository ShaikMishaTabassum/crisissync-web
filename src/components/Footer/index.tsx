import { BrandMark } from "@/src/components/ui/BrandMark";

const footerLinks = {
  Platform: [
    { label: "Features", href: "#features" },
    { label: "Technology", href: "#technology" },
    { label: "Dashboard", href: "#dashboard" },
    { label: "Workflow", href: "#workflow" },
  ],
  Organization: [
    { label: "About", href: "#" },
    { label: "Partners", href: "#" },
    { label: "Field Reports", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Deployment Guide", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Security", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer
      className="border-t border-border-subtle bg-black"
      data-footer
      aria-label="Footer"
    >
      <div className="site-container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <a href="#hero" className="flex items-center gap-2.5">
              <BrandMark size="sm" />
              <span className="text-sm font-semibold tracking-tight sm:text-base">
                CrisisSync
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-text-subtle">
              Offline-first, AI-powered disaster relief coordination for NGOs,
              hospitals, volunteers, and emergency teams operating beyond
              infrastructure.
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/30 sm:text-xs">
              Real-time disaster relief coordination OS
            </p>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="flex flex-col gap-4">
              <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-faint sm:text-xs">
                {group}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/35">
            &copy; {new Date().getFullYear()} CrisisSync. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-white/35 transition-colors hover:text-white/60"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-xs text-white/35 transition-colors hover:text-white/60"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-xs text-white/35 transition-colors hover:text-white/60"
            >
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
