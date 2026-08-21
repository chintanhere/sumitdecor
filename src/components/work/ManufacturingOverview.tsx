"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const groups = [
  {
    title: "Materials worked",
    items: [
      "BWP & BWR plywood",
      "Natural and reconstituted veneer",
      "Solid teak, oak and walnut",
      "High-pressure laminates",
      "Glass, mirror and acrylic",
      "Mild steel, brass and aluminium",
      "Marble, granite and solid surface",
    ],
  },
  {
    title: "Techniques",
    items: [
      "CNC panel cutting and routing",
      "Automatic PUR edge banding",
      "Traditional joinery and dowelling",
      "PU and NC spray finishing booth",
      "Membrane and vacuum pressing",
      "In-house upholstery and foam cutting",
      "Metal fabrication and powder coating",
    ],
  },
  {
    title: "Quality standards",
    items: [
      "Moisture-tested cores before cutting",
      "Termite and borer treated substrates",
      "Branded soft-close hardware only",
      "Three-stage sanding before finish",
      "Colour matched across batches",
      "Dry assembly and QC before dispatch",
      "Snag list closed before handover",
    ],
  },
];

export function ManufacturingOverview() {
  return (
    <Section id="manufacturing" tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Manufacturing"
        title={
          <>
            We don't outsource
            <br />
            the part that matters.
          </>
        }
        intro="An 18,000 sq. ft. facility in Bengaluru with machine-led accuracy and hand-led finishing — the reason our timelines and our finishes hold."
      />

      <div className="grid gap-10 md:grid-cols-3 md:gap-12">
        {groups.map((g, idx) => (
          <div
            key={g.title}
            data-reveal="fade-up"
            data-reveal-delay={idx * 0.12}
            className="group border-t border-white/15 pt-6 transition-colors duration-300 hover:border-accent"
          >
            <h3 className="font-serif text-2xl text-white transition-colors duration-300 group-hover:text-accent">
              {g.title}
            </h3>
            <ul className={`${bodyClass} mt-5 space-y-3 text-white/60`}>
              {g.items.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 h-px w-3 shrink-0 bg-accent transition-all duration-300 group-hover:w-5" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
