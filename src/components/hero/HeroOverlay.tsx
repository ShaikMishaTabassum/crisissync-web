"use client";

export default function HeroOverlay() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">

      <h1 className="text-8xl font-bold text-white drop-shadow-2xl">
        CrisisSync
      </h1>

      <p className="mt-6 tracking-[0.4em] text-gray-300">
        AI POWERED DISASTER RESPONSE
      </p>

    </div>
  );
}