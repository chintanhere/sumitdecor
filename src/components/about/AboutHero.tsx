"use client";

import { getImageSrc } from "@/lib/utils";
import heroImg from "@/assets/hero.jpg";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { useGsapParallax } from "@/hooks/use-gsap-parallax";

export function AboutHero() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const imgRef = useGsapParallax<HTMLImageElement>({ speed: 12, scale: 1.1 });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-ink text-white">
      <img
        ref={imgRef}
        src={getImageSrc(heroImg)}
        alt="A completed Sumit Decor residential interior in Bengaluru"
        className="absolute inset-0 h-full w-full object-cover opacity-30 will-change-transform"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 pt-32 pb-12 sm:px-6 sm:pt-40 sm:pb-16 md:px-12 md:pt-44 md:pb-24">
        <p
          data-reveal="fade-up"
          className="text-[10px] leading-none tracking-[0.28em] text-white/60 uppercase sm:text-[11px] sm:tracking-[0.35em]"
        >
          About Sumit Decor
        </p>
        <span
          data-reveal="line"
          data-reveal-delay="0.1"
          className="mt-6 mb-6 block h-px w-16 bg-accent sm:w-24"
          aria-hidden="true"
        />
        <h1
          data-reveal="fade-up"
          data-reveal-delay="0.2"
          className="max-w-4xl font-serif text-[11vw] leading-[1.02] sm:text-5xl md:text-6xl"
        >
          Built by people who
          <br className="hidden sm:block" /> make what they draw.
        </h1>
        <p
          data-reveal="fade-up"
          data-reveal-delay="0.3"
          className="mt-6 max-w-lg text-[13px] leading-relaxed text-white/70 sm:mt-8 sm:text-sm"
        >
          A design studio and a manufacturing unit under one roof in Bengaluru — so the
          drawing, the joinery and the site all answer to the same team.
        </p>
      </div>
    </section>
  );
}
