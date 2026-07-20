"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Float,
  Environment,
} from "@react-three/drei";

import { Earth } from "@/components/globe/Earth";
import { NetworkNodes } from "./NetworkNodes";

export function Globe() {
  return (
    <div className="h-[700px] w-[700px] max-w-[95vw]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: [0, 0, 4.8],
          fov: 32,
        }}
      >
        <ambientLight intensity={0.25} />

        <directionalLight
          castShadow
          position={[8, 5, 5]}
          intensity={3}
        />

        <pointLight
          position={[-8, -5, -5]}
          intensity={1.2}
          color="#4f8dff"
        />

        <Environment preset="night" />

        <Stars
          radius={150}
          depth={80}
          count={8000}
          factor={5}
          saturation={0}
          fade
          speed={0.3}
        />

        <Float
          speed={1}
          rotationIntensity={0.08}
          floatIntensity={0.18}
        >
          <Earth />
          <NetworkNodes />
        </Float>

        <OrbitControls
          autoRotate
          autoRotateSpeed={0.25}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}