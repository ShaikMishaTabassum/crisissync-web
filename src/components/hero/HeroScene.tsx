"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/three/Scene"), {
  ssr: false,
});

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Scene />
    </div>
  );
}
