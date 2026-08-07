"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useEarthTextures } from "../textures/earthTextures";

const EARTH_RADIUS = 1.0;
const ROTATION_SPEED = 0.05;

export default function Earth() {
  const mesh = useRef<THREE.Mesh>(null!);
  const { dayMap, normalMap, specularMap, nightMap } = useEarthTextures();

  useFrame((_, delta) => {
    mesh.current.rotation.y += delta * ROTATION_SPEED;
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <sphereGeometry args={[EARTH_RADIUS, 128, 128]} />
      <meshPhongMaterial
        map={dayMap}
        normalMap={normalMap}
        specularMap={specularMap}
        emissiveMap={nightMap}
        emissive={0xffffff}
        emissiveIntensity={1.2}
        shininess={15}
        specular={0x333333}
      />
    </mesh>
  );
}
