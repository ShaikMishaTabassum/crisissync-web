"use client";


import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Earth from "./scenes/Earth";


export default function Scene(){


return (

<div
style={{
width:"100%",
height:"100%"
}}
>


<Canvas
camera={{
position:[0,0,5],
fov:45
}}
>


<ambientLight intensity={2}/>


<directionalLight
position={[5,5,5]}
intensity={3}
/>


<Earth />


<OrbitControls
enableZoom={false}
/>


</Canvas>


</div>

);


}
