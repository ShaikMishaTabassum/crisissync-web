"use client";

import { BrandMark } from "@/components/ui/BrandMark";
import { PillBadge } from "@/components/ui/PillBadge";
import { Globe } from "@/components/ui/Globe";

export function HeroContent() {
  return (
    <div
      className="relative z-10 flex w-full flex-col items-center px-6 py-16 text-center sm:px-10 sm:py-20 md:py-24"
      data-hero-content
    >

      <div className="flex flex-col items-center gap-5 sm:gap-6">

        <span data-hero-icon>
          <BrandMark size="md" />
        </span>


        <div className="flex flex-col items-center gap-2 sm:gap-3">

          <h1
            className="text-5xl font-semibold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem] lg:leading-none"
            data-hero-title
          >
            CrisisSync
          </h1>


          <p
            className="max-w-md text-[10px] font-normal uppercase tracking-[0.22em] text-text-secondary sm:text-xs sm:tracking-[0.24em] md:max-w-none md:text-sm md:tracking-[0.28em]"
            data-hero-subtitle
          >
            REAL-TIME DISASTER RELIEF COORDINATION OS
          </p>

        </div>


        <div
          className="mt-4 flex flex-col items-center gap-3 sm:mt-6 sm:flex-row sm:gap-4"
          data-hero-badges
        >
          <PillBadge label="MAIN BOOT SEQUENCE" />
          <PillBadge label="INFRASTRUCTURE ENABLED" />
        </div>


        {/* 3D CrisisSync Globe */}
        <div className="mt-10 w-full max-w-xl">
          <Globe />
        </div>


      </div>

    </div>
  );
}