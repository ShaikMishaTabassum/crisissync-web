"use client";

import { useLayoutEffect, RefObject } from "react";
import { gsap } from "gsap";

export function useGSAPAnimation(
  scope: RefObject<HTMLElement | null>,
  animation: () => gsap.core.Timeline | void
) {

  useLayoutEffect(() => {

    if (!scope.current) return;

    const context = gsap.context(() => {
      animation();
    }, scope);

    return () => {
      context.revert();
    };

  }, [scope, animation]);

}