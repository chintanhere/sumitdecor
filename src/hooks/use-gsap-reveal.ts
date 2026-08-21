"use client";

import { useEffect, useRef } from "react";

export interface GsapRevealOptions {
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  delay?: number;
  once?: boolean;
}

/**
 * Robust, high-performance GSAP reveal hook for luxury transitions.
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  options?: GsapRevealOptions
) {
  const ref = useRef<T | null>(null);
  const {
    y = 28,
    stagger = 0.08,
    duration = 0.85,
    start = "top 90%",
    delay = 0,
    once = true,
  } = options ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      // Set counters immediately to target values
      const counters = el.querySelectorAll<HTMLElement>("[data-reveal='counter']");
      counters.forEach((c) => {
        const targetVal = parseFloat(c.getAttribute("data-counter-target") || "0");
        const suffix = c.getAttribute("data-counter-suffix") || "";
        const prefix = c.getAttribute("data-counter-prefix") || "";
        const decimals = parseInt(c.getAttribute("data-counter-decimals") || "0", 10);
        c.textContent = `${prefix}${targetVal.toFixed(decimals)}${suffix}`;
      });
      return;
    }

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
        // 1. Handle Number Counters
        const counterElements = gsap.utils.toArray<HTMLElement>(
          "[data-reveal='counter']",
          el
        );
        counterElements.forEach((counterEl) => {
          const targetVal = parseFloat(
            counterEl.getAttribute("data-counter-target") || "0"
          );
          const suffix = counterEl.getAttribute("data-counter-suffix") || "";
          const prefix = counterEl.getAttribute("data-counter-prefix") || "";
          const decimals = parseInt(
            counterEl.getAttribute("data-counter-decimals") || "0",
            10
          );
          const elDelay = parseFloat(
            counterEl.getAttribute("data-reveal-delay") || "0"
          ) + delay;
          const counterObj = { val: 0 };

          gsap.to(counterObj, {
            val: targetVal,
            duration: Math.max(duration * 1.6, 1.8),
            delay: elDelay,
            ease: "power2.out",
            scrollTrigger: {
              trigger: counterEl.closest("section") || counterEl,
              start: "top 92%",
              once,
            },
            onUpdate: () => {
              counterEl.textContent = `${prefix}${counterObj.val.toFixed(
                decimals
              )}${suffix}`;
            },
            onComplete: () => {
              counterEl.textContent = `${prefix}${targetVal.toFixed(
                decimals
              )}${suffix}`;
            },
          });
        });

        // 2. Handle Groups (Staggered Children)
        const groupElements = gsap.utils.toArray<HTMLElement>(
          "[data-reveal-group]",
          el
        );
        groupElements.forEach((groupEl) => {
          const children = Array.from(
            groupEl.children as HTMLCollectionOf<HTMLElement>
          );
          if (!children.length) return;

          const groupDelay = parseFloat(
            groupEl.getAttribute("data-reveal-delay") || "0"
          ) + delay;
          const groupStagger = parseFloat(
            groupEl.getAttribute("data-reveal-stagger") || String(stagger)
          );
          const groupStart =
            groupEl.getAttribute("data-reveal-start") || start;

          gsap.fromTo(
            children,
            { opacity: 0, y: y * 0.8 },
            {
              opacity: 1,
              y: 0,
              duration,
              delay: groupDelay,
              stagger: groupStagger,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: groupEl,
                start: groupStart,
                once,
              },
            }
          );
        });

        // 3. Handle Individual Reveal Elements (excluding counters and group children)
        const singleElements = gsap.utils.toArray<HTMLElement>(
          "[data-reveal]:not([data-reveal='counter'])",
          el
        );

        singleElements.forEach((singleEl) => {
          // If already animated as direct child of a data-reveal-group, skip basic fade-up
          const isDirectGroupChild = singleEl.parentElement?.hasAttribute("data-reveal-group");
          const revealType = singleEl.getAttribute("data-reveal") || "fade-up";

          // If it's a direct child of a group and just has default fade-up, group already animates it
          if (isDirectGroupChild && revealType === "fade-up") {
            return;
          }

          const elDelay = parseFloat(
            singleEl.getAttribute("data-reveal-delay") || "0"
          ) + delay;
          const elStart =
            singleEl.getAttribute("data-reveal-start") || start;

          const triggerConfig = {
            trigger: singleEl,
            start: elStart,
            once,
          };

          switch (revealType) {
            case "line":
              gsap.fromTo(
                singleEl,
                { scaleX: 0, transformOrigin: "left center" },
                {
                  scaleX: 1,
                  duration: duration * 1.1,
                  delay: elDelay,
                  ease: "power3.out",
                  scrollTrigger: triggerConfig,
                }
              );
              break;

            case "clip-up":
              gsap.fromTo(
                singleEl,
                { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.3 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  opacity: 1,
                  duration: duration * 1.25,
                  delay: elDelay,
                  ease: "power3.inOut",
                  clearProps: "clipPath,opacity",
                  scrollTrigger: triggerConfig,
                }
              );
              break;

            case "clip-right":
              gsap.fromTo(
                singleEl,
                { clipPath: "inset(0% 100% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: duration * 1.25,
                  delay: elDelay,
                  ease: "power3.inOut",
                  clearProps: "clipPath",
                  scrollTrigger: triggerConfig,
                }
              );
              break;

            case "fade":
              gsap.fromTo(
                singleEl,
                { opacity: 0 },
                {
                  opacity: 1,
                  duration,
                  delay: elDelay,
                  ease: "power2.out",
                  clearProps: "opacity",
                  scrollTrigger: triggerConfig,
                }
              );
              break;

            case "scale-up":
              gsap.fromTo(
                singleEl,
                { opacity: 0, scale: 0.94 },
                {
                  opacity: 1,
                  scale: 1,
                  duration: duration * 1.1,
                  delay: elDelay,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                  scrollTrigger: triggerConfig,
                }
              );
              break;

            case "fade-up":
            default:
              gsap.fromTo(
                singleEl,
                { opacity: 0, y },
                {
                  opacity: 1,
                  y: 0,
                  duration,
                  delay: elDelay,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                  scrollTrigger: triggerConfig,
                }
              );
              break;
          }
        });

        // Ensure triggers calculate accurate positions after DOM paint
        setTimeout(() => {
          ScrollTrigger.refresh();
        }, 100);
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [y, stagger, duration, start, delay, once]);

  return ref;
}
