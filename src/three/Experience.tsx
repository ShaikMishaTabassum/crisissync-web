"use client";
import Earth from "./objects/Earth";
import Clouds from "./objects/Clouds";
import Atmosphere from "./objects/Atmosphere";
import Lighting from "./lights/Lighting";
export default function Experience() {
  return (
    <>
      <Lighting />
      <Earth />
      <Clouds />
      <Atmosphere />
    </>
  );
}
