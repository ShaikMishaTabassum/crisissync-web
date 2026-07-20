"use client";

import {
  Sphere,
} from "@react-three/drei";


const nodes = [
 [1.5,0.4,0],
 [-1.4,0.7,0.3],
 [0.8,-1.2,0.5],
 [-0.8,-1,-0.4],
 [1.1,1.2,-0.5]
];


export function NetworkNodes(){

return(

<>

{
nodes.map((pos,i)=>(

<Sphere
key={i}
position={pos as [number,number,number]}
args={[0.04,32,32]}
>

<meshStandardMaterial

color="#00e5ff"

emissive="#00e5ff"

emissiveIntensity={8}

/>

</Sphere>


))
}


</>

)

}