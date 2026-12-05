"use client";

import { Section, SectionHeader } from "@/components/home/section";

const testimonials = [
  {
    quote:
      "They handled design, manufacturing and site work as one contract. Our flagship opened four days ahead of schedule.",
    name: "Anirban Sen",
    role: "Head of Retail, Lumen Retail",
    type: "B2B",
  },
  {
    quote:
      "The 3D walkthrough matched the finished apartment almost exactly. No surprises, no cost creep.",
    name: "Radhika Mehra",
    role: "Homeowner, Alipore",
    type: "B2C",
  },
  {
    quote:
      "Fit-outs across three floors with zero disruption to working teams. Documentation was immaculate.",
    name: "Joseph Varghese",
    role: "Facilities Director, Vertex Offices",
    type: "B2B",
  },
];

export function SocialProof() {
  return (
    <Section id="credentials">
      <SectionHeader
        eyebrow="Credentials"
        title={
          <>
            Trusted across
            <br />
            homes and brands.
          </>
        }
        intro="Over twenty years of delivery for private clients, developers and national retail teams."
      />

      <div
        data-reveal-group
        data-reveal-stagger="0.12"
        className="grid gap-px border-t border-border bg-border md:grid-cols-3"
      >
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="group flex h-full flex-col bg-background p-8 transition-colors duration-300 hover:bg-muted/40 md:p-10"
          >
            <span className="text-[10px] leading-none tracking-[0.28em] text-accent uppercase">
              {t.type}
            </span>
            <blockquote className="mt-6 flex-1 pb-8 font-serif text-xl leading-snug text-foreground transition-colors duration-300 group-hover:text-foreground">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-auto border-t border-border pt-4 text-xs leading-[1.8] tracking-[0.16em] text-muted-foreground uppercase transition-colors group-hover:text-foreground">
              {t.name} — {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
