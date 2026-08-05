"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Experience from "./Experience";
export default function Scene() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{
        position: [0, 0, 5.5],
        fov: 40,
      }}
      gl={{ alpha: true }}
    >
      <Suspense fallback={null}>
        <Experience />
      </Suspense>
    </Canvas>
  );
}
