"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const stats: { target?: number; text?: string; suffix?: string; label: string; decimals?: number }[] = [
  { target: 10000, suffix: " sq. ft.", label: "Facility floor", decimals: 0 },
  { target: 600, suffix: "+", label: "Modules / month", decimals: 0 },
  { target: 20, suffix: "+", label: "Craftsmen on floor", decimals: 0 },
  { text: "Pan India", label: "Cities served" },
];

const points = [
  {
    t: "Multi-site rollouts",
    c: "Repeatable kits produced to one signed-off prototype, so store nine looks like store one.",
  },
  {
    t: "Trade pricing",
    c: "Slab-based rates for architects, contractors and developers, with a dedicated account contact.",
  },
  {
    t: "Contract-grade specification",
    c: "Fire-retardant substrates, rub-tested fabrics and commercial hardware where the brief demands it.",
  },
  {
    t: "Scheduled delivery",
    c: "Phased dispatch aligned to your site programme, with packing lists and install crews included.",
  },
];

export function TradeCapability() {
  return (
    <Section tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Bulk & trade"
        title={
          <>
            Built for volume,
            <br />
            without losing the finish.
          </>
        }
        intro="We manufacture for architects, contractors, developers, retail chains and hospitality groups — as a white-label partner or a named one."
      />

      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <dl className="grid grid-cols-2 gap-8 md:col-span-4 md:content-start">
          {stats.map((s, idx) => (
            <div
              key={s.label}
              data-reveal="fade-up"
              data-reveal-delay={idx * 0.1}
              className="border-t border-white/15 pt-4"
            >
              {s.text ? (
                <dt className="font-serif text-3xl sm:text-4xl">{s.text}</dt>
              ) : (
                <dt
                  data-reveal="counter"
                  data-counter-target={s.target}
                  data-counter-suffix={s.suffix}
                  data-counter-decimals={s.decimals}
                  className="font-serif text-3xl sm:text-4xl"
                >
                  0{s.suffix}
                </dt>
              )}
              <dd className="mt-2 text-[10px] tracking-[0.24em] text-white/45 uppercase">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>

        <div
          data-reveal-group
          data-reveal-stagger="0.1"
          className="grid gap-8 md:col-span-8 md:grid-cols-2"
        >
          {points.map((p) => (
            <div
              key={p.t}
              className="group border-t border-white/15 pt-4 transition-colors duration-300 hover:border-accent"
            >
              <h3 className="font-serif text-xl text-white transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                {p.t}
              </h3>
              <p className={`${bodyClass} mt-2 text-white/60`}>{p.c}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
