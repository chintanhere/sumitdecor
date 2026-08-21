"use client";

import { useEffect, useRef } from "react";
import { getImageSrc } from "@/lib/utils";
import heroImg from "@/assets/hero.jpg";

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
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
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Cinematic image entrance: wipe open + gentle scale
        gsap.fromTo(
          "[data-hero-img]",
          { clipPath: "inset(0 100% 0 0)", scale: 1.12 },
          { clipPath: "inset(0 0% 0 0)", scale: 1.05, duration: 1.6, ease: "power2.inOut" },
        );

        // Scroll parallax on the image
        tl.to("[data-hero-img]", { yPercent: 14, ease: "none" }, 0);

        // Hero text fades out as user scrolls
        tl.to(
          "[data-hero-content]",
          { opacity: 0, y: -30, ease: "none" },
          0,
        );

        // Editorial entrance timeline
        const enterTl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.2,
        });

        enterTl
          .from("[data-hero-eyebrow]", { opacity: 0, y: 18, duration: 0.9 }, 0)
          .from("[data-hero-rule]", { scaleX: 0, duration: 1, ease: "power2.inOut" }, 0.2)
          .from(
            "[data-hero-word]",
            { opacity: 0, yPercent: 110, duration: 1.05, stagger: 0.12 },
            0.35,
          )
          .fromTo(
            "[data-hero-copy] > *",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, clearProps: "opacity,transform" },
            0.85,
          );
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative min-h-[88svh] w-full overflow-hidden bg-ink md:min-h-[92vh]"
    >
      <img
        data-hero-img
        src={getImageSrc(heroImg)}
        alt="Double-height living room interior designed and executed by Sumit Decor"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div
        className="absolute inset-0 bg-gradient-to-tr from-ink/95 via-ink/45 to-ink/10"
        aria-hidden="true"
      />

      <div
        data-hero-content
        className="relative mx-auto flex min-h-[88svh] max-w-[1400px] flex-col justify-end px-5 pb-14 sm:px-6 md:min-h-[92vh] md:px-12 md:pb-28"
      >
        <p
          data-hero-eyebrow
          className="mb-5 text-[10px] leading-[1.6] tracking-[0.28em] text-white/60 uppercase sm:mb-8 sm:text-[11px] sm:tracking-[0.35em]"
        >
          Interior Design &amp; In-house Manufacturing
        </p>
        <span
          data-hero-rule
          className="mb-5 block h-px w-16 origin-left bg-accent sm:mb-8 sm:w-24"
          aria-hidden="true"
        />
        <h1 className="font-serif text-[15vw] leading-[0.95] text-white sm:text-[12vw] md:text-[6.5rem] md:leading-[0.92]">
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block">
              Design.
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block">
              Execute.
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block text-white/55">
              Deliver.
            </span>
          </span>
        </h1>
        <div
          data-hero-copy
          className="mt-7 flex flex-col gap-6 sm:mt-10 sm:gap-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-[13px] leading-relaxed text-white/70 sm:text-sm">
            Turnkey interiors for residences, retail and workplaces — drawn, manufactured
            and installed by a single accountable team.
          </p>
          <a
            href="#consult"
            className="group inline-flex w-full items-center justify-between gap-4 bg-accent px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-fit sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span>Request a consultation</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
