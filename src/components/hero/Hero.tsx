"use client";

import HeroScene from "./HeroScene";
import HeroOverlay from "./HeroOverlay";

export default function Hero() {
  return (
    <section className="relative h-screen w-screen overflow-hidden bg-[#020611]">

      {/* 3D Background */}
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 z-10" />

      {/* UI */}
      <div className="relative z-20 h-full">
        <HeroOverlay />
      </div>

    </section>
  );
}