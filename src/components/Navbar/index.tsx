"use client";

import { useState } from "react";
import { BrandMark } from "@/src/components/ui/BrandMark";
import { Button } from "@/src/components/ui/Button";

const navLinks = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Features", href: "#features" },
  { label: "Technology", href: "#technology" },
  { label: "Impact", href: "#impact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-black/60 backdrop-blur-xl"
      data-navbar
    >
      <nav
        className="site-container flex h-16 items-center justify-between sm:h-[4.5rem]"
        aria-label="Main navigation"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-80"
        >
          <BrandMark size="sm" />
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            CrisisSync
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="#cta" variant="nav" className="hidden sm:inline-flex">
            Join Network
          </Button>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg border border-border-default bg-glass-surface text-white/80 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span className="text-xs font-medium uppercase tracking-widest">
              {menuOpen ? "Close" : "Menu"}
            </span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border-subtle bg-black/80 backdrop-blur-xl lg:hidden"
        >
          <ul className="site-container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg px-3 py-3 text-xs font-medium uppercase tracking-[0.14em] text-text-muted transition-colors hover:bg-glass-surface-light hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button href="#cta" variant="nav" className="w-full text-center">
                Join Network
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
