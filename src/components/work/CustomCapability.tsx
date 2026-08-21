"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { getImageSrc } from "@/lib/utils";
import custom from "@/assets/custom-furniture.jpg";

const steps = [
  { n: "01", t: "Measure & brief", c: "Site dimensions, use, load and the look you're after." },
  { n: "02", t: "Detail drawing", c: "Shop drawings with joinery, hardware and finish callouts." },
  { n: "03", t: "Prototype", c: "A sample leg, joint or full mock-up before we commit material." },
  { n: "04", t: "Production", c: "Machined, assembled and hand-finished on the factory floor." },
  { n: "05", t: "Delivery & install", c: "Packed, delivered and levelled in place by our own crew." },
];

export function CustomCapability() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Bespoke furniture"
        title={
          <>
            One-off pieces,
            <br />
            built to your drawing.
          </>
        }
        intro="Dining tables, beds, consoles, bars, reception desks and storage — designed with you or produced from an architect's detail."
      />

      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div data-reveal="clip-up" className="overflow-hidden bg-muted">
            <img
              src={getImageSrc(custom)}
              alt="Bespoke walnut and brass sideboard"
              width={1200}
              height={1500}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>
        <ol data-reveal-group data-reveal-stagger="0.08" className="md:col-span-7">
          {steps.map((s) => (
            <li
              key={s.n}
              className="group grid grid-cols-[auto_1fr] gap-5 border-t border-border py-6 transition-colors duration-300 hover:bg-muted/30 last:border-b sm:gap-8"
            >
              <span className="text-[10px] tracking-[0.28em] text-accent transition-transform duration-300 group-hover:translate-x-1 uppercase">
                {s.n}
              </span>
              <div>
                <h3 className="font-serif text-xl text-foreground transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                  {s.t}
                </h3>
                <p className={`${bodyClass} mt-2 max-w-md text-muted-foreground`}>{s.c}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
