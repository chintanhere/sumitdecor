"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const stages = [
  {
    n: "01",
    title: "Consultation & brief",
    duration: "Week 1",
    body: "We measure the site, map how you'll use it and agree a realistic budget band before drawing anything.",
    deliverables: ["Site measurement drawing", "Requirement brief", "Indicative budget band"],
  },
  {
    n: "02",
    title: "Design & 3D visualisation",
    duration: "Weeks 2–4",
    body: "Layout options, a material palette and photoreal walkthroughs, revised with you until the drawing set is frozen.",
    deliverables: ["Layout options", "3D walkthrough", "Material and finish schedule"],
  },
  {
    n: "03",
    title: "Costing & contract",
    duration: "Week 4",
    body: "A line-item quotation against the frozen drawings, with a payment plan and a dated delivery schedule.",
    deliverables: ["Itemised quotation", "Payment plan", "Published project schedule"],
  },
  {
    n: "04",
    title: "In-house manufacturing",
    duration: "Weeks 5–9",
    body: "Carcasses, shutters, joinery and loose furniture produced on our own machinery, checked before dispatch.",
    deliverables: ["Production drawings", "Factory QC checks", "Dispatch schedule"],
  },
  {
    n: "05",
    title: "Site execution",
    duration: "Weeks 6–11",
    body: "Civil, electrical, false ceiling, finishes and installation run by one project manager with weekly progress against the schedule.",
    deliverables: ["Weekly progress report", "Single point of contact", "Site safety and cleaning"],
  },
  {
    n: "06",
    title: "Handover & after-care",
    duration: "Week 12",
    body: "A joint snagging round, closed within a fixed window, then warranty papers and an annual service call.",
    deliverables: ["Snag list closure", "Warranty documentation", "Annual service visit"],
  },
];

export function ProcessDetail() {
  return (
    <Section id="process">
      <SectionHeader
        eyebrow="How it runs"
        title="Twelve weeks, six stages, one accountable team."
        intro="Indicative for a 3BHK. Larger commercial fit-outs shift the dates, never the sequence."
      />

      <ol data-reveal-group data-reveal-stagger="0.08" className="divide-y divide-border border-y border-border">
        {stages.map((s) => (
          <li
            key={s.n}
            className="group grid gap-4 py-8 transition-colors duration-300 hover:bg-muted/30 md:grid-cols-12 md:gap-8"
          >
            <div className="flex items-baseline gap-4 md:col-span-3 md:block">
              <span className="font-serif text-2xl leading-none text-accent transition-transform duration-300 group-hover:translate-x-1">
                {s.n}
              </span>
              <p className="text-[10px] tracking-[0.28em] text-muted-foreground uppercase md:mt-4">
                {s.duration}
              </p>
            </div>
            <div className="md:col-span-5">
              <h3 className="font-serif text-2xl leading-tight text-foreground transition-colors duration-300 group-hover:text-accent">
                {s.title}
              </h3>
              <p className={`${bodyClass} mt-3 max-w-md text-muted-foreground`}>{s.body}</p>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground md:col-span-4">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2 h-px w-4 shrink-0 bg-accent transition-all duration-300 group-hover:w-6" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
