"use client";

import dynamic from "next/dynamic";

import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";


const Scene = dynamic(
  () => import("@/three/Scene"),
  {
    ssr:false,
    loading:()=>null
  }
);


export function Hero() {

return (

<section
id="hero"
className="
flex
min-h-screen
items-center
justify-center
bg-hero-page
pb-10
pt-24
"
>

<div className="site-container">


<div
className="
relative
flex
min-h-[720px]
w-full
overflow-hidden
rounded-3xl
"
>


{/* THREE JS EARTH */}

<div
className="
absolute
inset-0
z-0
"
>

<Scene />

</div>



{/* BACKGROUND */}

<div
className="
absolute
inset-0
z-10
"
>

<HeroBackground />

</div>



{/* TEXT */}

<div
className="
relative
z-20
"
>

<HeroContent />

</div>


</div>


</div>


</section>


);

}
