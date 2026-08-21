"use client";

import { useEffect, useRef } from "react";

/**
 * Reveals every `[data-reveal]` descendant of the returned ref on scroll.
 * Subtle, editorial motion: short rise + fade, generous easing, no bounce.
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(options?: {
  y?: number;
  stagger?: number;
  duration?: number;
}) {
  const ref = useRef<T | null>(null);
  const { y = 24, stagger = 0.09, duration = 0.9 } = options ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
        const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        targets.forEach((target) => {
          const group = target.hasAttribute("data-reveal-group")
            ? Array.from(target.children as HTMLCollectionOf<HTMLElement>)
            : [target];
          gsap.from(group, {
            opacity: 0,
            y,
            duration,
            ease: "power3.out",
            stagger,
            scrollTrigger: {
              trigger: target,
              start: "top 88%",
              once: true,
            },
          });
        });
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [y, stagger, duration]);

  return ref;
}
