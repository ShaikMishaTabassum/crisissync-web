"use client";
export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight
        position={[5, 3, 5]}
        intensity={2.5}
        color="#fff8e7"
      />
    </>
  );
}
