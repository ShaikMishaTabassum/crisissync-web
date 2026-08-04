"use client";

export default function Lighting() {
  return (
    <>
      <ambientLight intensity={2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={4}
      />
    </>
  );
}