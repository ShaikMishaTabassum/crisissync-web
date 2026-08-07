import { useLoader } from "@react-three/fiber";
import { TextureLoader, SRGBColorSpace } from "three";

const BASE = "/textures";

export function useEarthTextures() {
  const [dayMap, normalMap, specularMap, nightMap] = useLoader(TextureLoader, [
    `${BASE}/earth_day.jpg`,
    `${BASE}/earth_normal.jpg`,
    `${BASE}/earth_specular.jpg`,
    `${BASE}/earth_night.jpg`,
  ]);

  dayMap.colorSpace = SRGBColorSpace;
  nightMap.colorSpace = SRGBColorSpace;

  return { dayMap, normalMap, specularMap, nightMap };
}
