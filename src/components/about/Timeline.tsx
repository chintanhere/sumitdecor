"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const milestones = [
  {
    year: "2013",
    title: "The studio opens",
    body: "Sumit Decor starts as a two-person design practice in Bengaluru, working on residential interiors.",
  },
  {
    year: "2016",
    title: "First commercial fit-out",
    body: "A 9,000 sq. ft. retail flagship delivered in eleven weeks — the project that pushed us toward in-house production.",
  },
  {
    year: "2018",
    title: "Manufacturing unit",
    body: "Our own facility at Horamavu goes live, bringing joinery, modular units and finishing under direct control.",
  },
  {
    year: "2021",
    title: "One-team contracts",
    body: "Design, manufacturing and site execution consolidated into a single contract and a single published schedule.",
  },
  {
    year: "Today",
    title: "250+ projects delivered",
    body: "Homes, stores and workplaces across Karnataka, with an on-time handover rate we publish rather than promise.",
  },
];

export function Timeline() {
  return (
    <Section id="milestones" tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Milestones"
        title="A decade of building the second half of the business."
      />

      <ol data-reveal-group data-reveal-stagger="0.1" className="border-t border-white/12">
        {milestones.map((m) => (
          <li
            key={m.year}
            className="group grid gap-3 border-b border-white/12 py-8 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:gap-10"
          >
            <span className="font-serif text-2xl leading-none text-accent transition-transform duration-300 group-hover:translate-x-1 md:col-span-2">
              {m.year}
            </span>
            <h3 className="font-serif text-2xl leading-none text-white transition-colors duration-300 group-hover:text-accent md:col-span-4">
              {m.title}
            </h3>
            <p className={`${bodyClass} max-w-md text-white/60 md:col-span-6`}>
              {m.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
