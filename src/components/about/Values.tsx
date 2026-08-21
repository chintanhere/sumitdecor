"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const values = [
  {
    n: "01",
    title: "Quality we can inspect",
    body: "Materials specified by name, hardware you can look up, and finishes checked on our own floor before they reach your site.",
  },
  {
    n: "02",
    title: "Personalised, not templated",
    body: "Every plan starts from how you actually live or trade — never a catalogue layout resized to fit your carpet area.",
  },
  {
    n: "03",
    title: "Seamless execution",
    body: "Design, manufacturing and site work sit under a single contract and a single project manager. No handover gaps.",
  },
  {
    n: "04",
    title: "Delivered on the date",
    body: "A published schedule at kick-off, weekly progress against it, and a snag-free handover with warranty documentation.",
  },
];

export function Values() {
  return (
    <Section id="values" tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Philosophy"
        title="Four things we refuse to compromise."
        intro="They sound obvious. Holding all four at once, on every project, is the whole business."
      />

      <div
        data-reveal-group
        data-reveal-stagger="0.12"
        className="grid gap-px border-y border-white/12 sm:grid-cols-2 lg:grid-cols-4"
      >
        {values.map((v) => (
          <div
            key={v.n}
            className="group py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:px-8 sm:first:pl-0 lg:border-l lg:border-white/12 lg:first:border-l-0 lg:first:pl-0"
          >
            <span className="font-serif text-3xl leading-none text-accent transition-transform duration-300 group-hover:translate-x-1">
              {v.n}
            </span>
            <h3 className="mt-6 font-serif text-2xl leading-tight text-white transition-colors duration-300 group-hover:text-accent">
              {v.title}
            </h3>
            <p className={`${bodyClass} mt-4 text-white/60`}>
              {v.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
