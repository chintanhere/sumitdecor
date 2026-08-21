"use client";

import type { ReactNode } from "react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

/** Shared layout + typography primitives so every homepage section shares one grid. */

export const containerClass = "mx-auto max-w-[1400px] px-5 sm:px-6 md:px-12";
export const eyebrowClass =
  "text-[10px] leading-none tracking-[0.28em] uppercase sm:text-[11px] sm:tracking-[0.35em]";
export const headingClass = "font-serif text-3xl leading-[1.08] sm:text-4xl md:text-5xl";
export const bodyClass = "text-sm leading-relaxed";

export function Section({
  id,
  tone = "light",
  className = "",
  children,
}: {
  id?: string;
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
}) {
  const revealRef = useGsapReveal<HTMLElement>();
  const toneClass =
    tone === "dark" ? "bg-ink text-white" : "bg-background text-foreground";
  return (
    <section
      ref={revealRef}
      id={id}
      className={`${toneClass} py-12 sm:py-16 md:py-24 ${className}`}
    >
      <div className={containerClass}>{children}</div>
    </section>
  );
}

export function SectionHeader({
  tone = "light",
  eyebrow,
  title,
  intro,
}: {
  tone?: "light" | "dark";
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div className="mb-8 sm:mb-10 md:mb-14">
      <div
        data-reveal="line"
        className={`h-px w-full ${
          dark ? "bg-white/15" : "bg-border"
        }`}
      />
      <div className="grid gap-5 pt-6 sm:gap-8 sm:pt-8 md:grid-cols-12 md:gap-12">
        <p
          data-reveal="fade-up"
          data-reveal-delay="0.05"
          className={`${eyebrowClass} md:col-span-2 ${
            dark ? "text-white/50" : "text-muted-foreground"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          data-reveal="fade-up"
          data-reveal-delay="0.1"
          className={`${headingClass} md:col-span-6`}
        >
          {title}
        </h2>
        {intro ? (
          <p
            data-reveal="fade-up"
            data-reveal-delay="0.15"
            className={`${bodyClass} max-w-sm md:col-span-4 md:self-end ${
              dark ? "text-white/60" : "text-muted-foreground"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
