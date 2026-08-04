"use client";

import Sphere from "./objects/Sphere";
import Lighting from "./lights/Lighting";

export default function Experience() {
  return (
    <>
      <Lighting />
      <Sphere />
    </>
  );
}