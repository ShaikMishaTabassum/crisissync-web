"use client";

import { ReactNode, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface GSAPProviderProps {
  children: ReactNode;
}

export default function GSAPProvider({
  children,
}: GSAPProviderProps) {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        trigger.kill();
      });
    };

  }, []);

  return <>{children}</>;
}
