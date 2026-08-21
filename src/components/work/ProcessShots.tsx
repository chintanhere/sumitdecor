"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { getImageSrc } from "@/lib/utils";
import material from "@/assets/process-material.jpg";
import cnc from "@/assets/process-cnc.jpg";
import workshop from "@/assets/workshop.jpg";
import finish from "@/assets/process-finish.jpg";
import custom from "@/assets/custom-furniture.jpg";

const steps = [
  {
    n: "01",
    img: material,
    w: 1400,
    h: 1000,
    title: "Raw material",
    copy: "Graded plywood, veneer and solid timber, moisture-tested on arrival.",
  },
  {
    n: "02",
    img: cnc,
    w: 1400,
    h: 1000,
    title: "Machining",
    copy: "CNC cutting to the shop drawing, then automatic PUR edge banding.",
  },
  {
    n: "03",
    img: workshop,
    w: 1400,
    h: 1000,
    title: "Assembly",
    copy: "Carcasses dowelled and squared, hardware fitted and tested by hand.",
  },
  {
    n: "04",
    img: finish,
    w: 1400,
    h: 1000,
    title: "Finishing",
    copy: "Three-stage sanding, then PU or NC coats in a dust-controlled booth.",
  },
  {
    n: "05",
    img: custom,
    w: 1200,
    h: 1500,
    title: "Finished piece",
    copy: "Dry-assembled, photographed, QC-signed and packed for site.",
  },
];

export function ProcessShots() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Inside the workshop"
        title={
          <>
            Raw material
            <br />
            to finished piece.
          </>
        }
        intro="Five stages, all under one roof, all tracked against the same project number."
      />

      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
        {steps.map((s, idx) => (
          <figure
            key={s.n}
            data-reveal="clip-up"
            data-reveal-delay={idx * 0.09}
            className="group w-[78vw] shrink-0 snap-start sm:w-[52vw] md:w-auto"
          >
            <div className="overflow-hidden bg-muted">
              <img
                src={getImageSrc(s.img)}
                alt={s.title}
                width={s.w}
                height={s.h}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
            </div>
            <figcaption className="mt-4 border-t border-border pt-4">
              <span className="text-[10px] tracking-[0.28em] text-accent uppercase">{s.n}</span>
              <h3 className="mt-2 font-serif text-xl text-foreground transition-colors duration-300 group-hover:text-accent">
                {s.title}
              </h3>
              <p className={`${bodyClass} mt-2 text-muted-foreground`}>{s.copy}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
