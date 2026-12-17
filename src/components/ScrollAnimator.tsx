"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollAnimator() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const revealNodes = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      revealNodes.forEach((el) => {
        gsap.from(el, {
          y: 22,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 96%",
            once: true,
          },
        });
      });

      const parallaxFrames = gsap.utils.toArray<HTMLElement>("[data-parallax]");
      parallaxFrames.forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { scale: 1.05, yPercent: -3.5 },
          {
            scale: 1.05,
            yPercent: 3.5,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return null;
}
