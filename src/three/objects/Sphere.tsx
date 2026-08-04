"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Sphere() {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.35;
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1.5, 128, 128]} />
      <meshStandardMaterial
        color="white"
        metalness={0}
        roughness={1}
      />
    </mesh>
  );
}