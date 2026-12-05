"use client";

import { getImageSrc } from "@/lib/utils";
import projectImg from "@/assets/project-3.jpg";
import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const disciplines = [
  {
    count: "06",
    role: "Interior designers",
    body: "Space planning, material palettes and detailing — each project led by one designer from brief to handover.",
  },
  {
    count: "03",
    role: "3D visualisers",
    body: "Photoreal walkthroughs before a single panel is cut, so approvals happen on screen and not on site.",
  },
  {
    count: "20+",
    role: "Craftsmen & finishers",
    body: "Carpenters, polishers and machine operators on our own floor, most with us for more than five years.",
  },
  {
    count: "04",
    role: "Project managers",
    body: "One accountable manager per site coordinating civil, electrical, ceiling, installation and snagging.",
  },
];

export function Team() {
  return (
    <Section id="team">
      <SectionHeader
        eyebrow="The team"
        title="Designers, craftsmen and one manager who owns the date."
        intro="Designers, visualisers, craftsmen and project managers across the studio and the manufacturing unit — all in-house, no subcontracted crews."
      />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div data-reveal-group data-reveal-stagger="0.1" className="divide-y divide-border border-y border-border">
          {disciplines.map((d) => (
            <div key={d.role} className="group flex gap-6 py-7 transition-colors duration-300 hover:bg-muted/40 sm:gap-10">
              <span className="font-serif text-2xl leading-none text-accent transition-transform duration-300 group-hover:translate-x-1">
                {d.count}
              </span>
              <div>
                <h3 className="font-serif text-2xl leading-none text-foreground transition-colors duration-300 group-hover:text-accent">
                  {d.role}
                </h3>
                <p className={`${bodyClass} mt-3 max-w-md text-muted-foreground`}>
                  {d.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-reveal="clip-up" className="overflow-hidden bg-muted">
            <img
              src={getImageSrc(projectImg)}
              alt="A Sumit Decor project team reviewing finishes on site"
              loading="lazy"
              width={1600}
              height={1100}
              className="w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
