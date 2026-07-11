import { gsap } from "gsap";


export const fadeUp = (
  element: HTMLElement,
  delay = 0
) => {

  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 60,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      delay,
      ease: "power3.out",
    }
  );

};


export const reveal = (
  element: HTMLElement
) => {

  return gsap.fromTo(
    element,
    {
      clipPath: "inset(0 0 100% 0)",
    },
    {
      clipPath: "inset(0 0 0% 0)",
      duration: 1.2,
      ease: "power4.out",
    }
  );

};