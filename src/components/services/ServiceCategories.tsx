"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { getImageSrc } from "@/lib/utils";
import residentialImg from "@/assets/project-1.jpg";
import commercialImg from "@/assets/service-commercial.jpg";
import turnkeyImg from "@/assets/workshop.jpg";

const categories = [
  {
    n: "01",
    title: "Residential Interiors",
    audience: "For homeowners",
    image: residentialImg,
    alt: "A completed Sumit Decor residential living room interior",
    body: "Apartments, villas and independent homes — planned around how you actually live, not a catalogue layout resized to your carpet area.",
    scope: [
      "Modular kitchens and wardrobes",
      "Living, dining and bedroom furniture",
      "Complete customisation to your space and style",
      "False ceiling, lighting and electricals",
      "Flooring, wall finishes and painting",
      "Loose furniture, soft furnishing and styling",
    ],
  },
  {
    n: "02",
    title: "Commercial Interiors",
    audience: "For businesses",
    image: commercialImg,
    alt: "A Sumit Decor commercial office interior with walnut panelling",
    body: "Retail, offices, clinics and hospitality — built to run hard, open on the announced date and survive years of footfall.",
    scope: [
      "Space planning and layout efficiency",
      "Reception, cabins and meeting rooms",
      "Retail display, counters and storage",
      "Branded joinery and signage integration",
      "Statutory-compliant MEP coordination",
    ],
  },
  {
    n: "03",
    title: "Turnkey & Manufacturing",
    audience: "For both",
    image: turnkeyImg,
    alt: "Craftsmen finishing panels at the Sumit Decor manufacturing unit",
    body: "One contract from empty shell to handover — or manufacturing alone, if you already have a designer and just need units built right.",
    scope: [
      "Single-contract, single-schedule delivery",
      "In-house modular and carcass production",
      "Custom joinery and loose furniture",
      "Bulk fit-outs across multiple sites",
      "Third-party drawings executed to spec",
    ],
  },
];

export function ServiceCategories() {
  return (
    <Section id="categories">
      <SectionHeader
        eyebrow="What we do"
        title="Three ways to work with us."
        intro="Whether it's one home or twelve stores, the same studio designs it and the same floor makes it."
      />

      <div className="grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
        {categories.map((c, idx) => (
          <article
            key={c.n}
            data-reveal="fade-up"
            data-reveal-delay={idx * 0.12}
            className="group flex flex-col"
          >
            <div className="overflow-hidden bg-muted">
              <img
                src={getImageSrc(c.image)}
                alt={c.alt}
                loading="lazy"
                width={1600}
                height={1100}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </div>
            <p className={`${bodyClass} mt-6 text-[10px] tracking-[0.28em] text-accent uppercase`}>
              {c.audience}
            </p>
            <h3 className="mt-3 font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-accent sm:text-3xl">
              {c.title}
            </h3>
            <p className={`${bodyClass} mt-4 text-muted-foreground`}>{c.body}</p>
            <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
              {c.scope.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-2 h-px w-4 shrink-0 bg-accent transition-all duration-300 group-hover:w-6" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
