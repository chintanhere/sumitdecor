"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { getImageSrc } from "@/lib/utils";
import workshopImg from "@/assets/workshop.jpg";

const steps = [
  {
    n: "01",
    title: "Consultation & Brief",
    body: "Site study, requirement mapping and a transparent budget band before a single line is drawn.",
  },
  {
    n: "02",
    title: "Design & 3D Visualisation",
    body: "Concept, material palette and photoreal walkthroughs so nothing is left to imagination.",
  },
  {
    n: "03",
    title: "In-house Manufacturing",
    body: "Modular units, joinery and loose furniture produced on our own machinery under quality control.",
  },
  {
    n: "04",
    title: "Site Execution",
    body: "Civil, electrical, false ceiling and finishes run by one project manager on a published schedule.",
  },
  {
    n: "05",
    title: "Handover & Care",
    body: "Snag-free handover, warranty documentation and annual service for every installed element.",
  },
];

export function Process() {
  return (
    <Section id="process" tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Services"
        title="One team from first sketch to final handover."
        intro="Design, manufacturing and site execution held under a single contract and a single schedule."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <ol
          data-reveal-group
          data-reveal-stagger="0.1"
          className="divide-y divide-white/12 border-y border-white/12"
        >
          {steps.map((s) => (
            <li
              key={s.n}
              className="group flex gap-8 py-8 transition-colors duration-300 hover:bg-white/[0.02]"
            >
              <span className="font-serif text-2xl leading-none text-accent transition-transform duration-300 group-hover:translate-x-1">
                {s.n}
              </span>
              <div>
                <h3 className="font-serif text-2xl leading-none text-white transition-colors duration-300 group-hover:text-accent">
                  {s.title}
                </h3>
                <p className={`${bodyClass} mt-4 max-w-md text-white/60`}>
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div
            data-reveal="clip-up"
            className="overflow-hidden bg-white/5"
          >
            <img
              src={getImageSrc(workshopImg)}
              alt="Sumit Decor craftsmen finishing panels in the in-house manufacturing unit"
              loading="lazy"
              width={1600}
              height={1100}
              className="w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <p data-reveal="fade-up" className={`${bodyClass} mt-6 text-white/60`}>
            A 10,000 sq. ft. manufacturing facility lets us hold tolerances, timelines
            and cost in one place — the reason our sites finish on the date we promise.
          </p>
        </div>
      </div>
    </Section>
  );
}
