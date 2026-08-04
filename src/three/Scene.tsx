"use client";

import { Canvas } from "@react-three/fiber";
import Experience from "./Experience";

export default function Scene() {
  return (
    <div className="w-full h-full">
      <Canvas
        style={{
          width: "100%",
          height: "100%",
        }}
        camera={{
          position: [0, 0, 5],
          fov: 45,
        }}
      >
        <Experience />
      </Canvas>
    </div>
  );
}