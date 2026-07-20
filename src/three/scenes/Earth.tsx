"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

export default function Earth() {

  const earthRef = useRef<Mesh>(null);

  useFrame(() => {

    if (earthRef.current) {
      earthRef.current.rotation.y += 0.002;
    }

  });

  return (
    <mesh ref={earthRef}>

      <sphereGeometry
        args={[1.5, 64, 64]}
      />

      <meshStandardMaterial
        color="#071a33"
        metalness={0.8}
        roughness={0.3}
      />

    </mesh>
  );
}
