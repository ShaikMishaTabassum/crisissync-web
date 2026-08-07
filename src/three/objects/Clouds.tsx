"use client";
import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { TextureLoader, SRGBColorSpace } from "three";

const CLOUD_RADIUS = 1.02;
const ROTATION_SPEED = 0.065;

export default function Clouds() {
  const mesh = useRef<THREE.Mesh>(null!);
  const cloudsMap = useLoader(TextureLoader, "/textures/earth_clouds.jpg");
  cloudsMap.colorSpace = SRGBColorSpace;

  useFrame((_, delta) => {
    mesh.current.rotation.y += delta * ROTATION_SPEED;
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <sphereGeometry args={[CLOUD_RADIUS, 128, 128]} />
      <meshStandardMaterial
        map={cloudsMap}
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </mesh>
  );
}
