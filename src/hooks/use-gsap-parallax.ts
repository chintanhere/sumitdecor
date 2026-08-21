"use client";

import { useEffect, useRef } from "react";

export interface GsapParallaxOptions {
  speed?: number; // percent movement, e.g. 15 for 15%
  direction?: "vertical" | "horizontal";
  scale?: number;
  start?: string;
  end?: string;
}

export function useGsapParallax<T extends HTMLElement = HTMLElement>(
  options?: GsapParallaxOptions
) {
  const ref = useRef<T | null>(null);
  const {
    speed = 12,
    direction = "vertical",
    scale = 1.05,
    start = "top bottom",
    end = "bottom top",
  } = options ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const animProps =
          direction === "vertical"
            ? { yPercent: speed, ease: "none" }
            : { xPercent: speed, ease: "none" };

        if (scale !== 1) {
          gsap.set(el, { scale });
        }

        gsap.to(el, {
          ...animProps,
          scrollTrigger: {
            trigger: el.parentElement || el,
            start,
            end,
            scrub: 1,
          },
        });
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [speed, direction, scale, start, end]);

  return ref;
}
