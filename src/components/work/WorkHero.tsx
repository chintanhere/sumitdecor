"use client";

import { bodyClass, containerClass, eyebrowClass } from "@/components/home/section";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

export function WorkHero() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-ink pt-28 pb-12 text-white sm:pt-36 sm:pb-16 md:pt-44 md:pb-24">
      <div className={containerClass}>
        <div
          data-reveal="line"
          className="h-px w-full bg-white/15"
        />
        <div className="grid gap-8 pt-8 md:grid-cols-12 md:gap-12">
          <p
            data-reveal="fade-up"
            data-reveal-delay="0.05"
            className={`${eyebrowClass} text-white/50 md:col-span-2`}
          >
            Selected work
          </p>
          <h1
            data-reveal="fade-up"
            data-reveal-delay="0.1"
            className="font-serif text-4xl leading-[1.05] sm:text-6xl md:col-span-7 md:text-7xl"
          >
            Proof, not
            <br />
            promises.
          </h1>
          <div
            data-reveal="fade-up"
            data-reveal-delay="0.15"
            className="md:col-span-3 md:self-end"
          >
            <p className={`${bodyClass} max-w-sm text-white/60`}>
              Every project below was designed, manufactured and installed by the same team —
              which is why the finish on site matches the drawing.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[10px] tracking-[0.24em] uppercase">
              <a href="#projects" className="border-b border-accent pb-1 text-white">
                Projects
              </a>
              <a
                href="#manufacturing"
                className="border-b border-white/25 pb-1 text-white/60 transition-colors hover:border-accent hover:text-white"
              >
                Manufacturing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
