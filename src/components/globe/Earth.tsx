"use client";

export function Earth() {
  return (
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[2, 128, 128]} />

      <meshStandardMaterial
        color="#2563eb"
        metalness={0.25}
        roughness={0.75}
      />
    </mesh>
  );
}