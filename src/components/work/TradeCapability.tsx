import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const stats = [
  { v: "18,000", l: "sq. ft. facility" },
  { v: "600+", l: "modules / month" },
  { v: "40", l: "craftsmen on floor" },
  { v: "6", l: "cities served" },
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
        <dl data-reveal className="grid grid-cols-2 gap-8 md:col-span-4 md:content-start">
          {stats.map((s) => (
            <div key={s.l} className="border-t border-white/15 pt-4">
              <dt className="font-serif text-3xl sm:text-4xl">{s.v}</dt>
              <dd className="mt-2 text-[10px] tracking-[0.24em] text-white/45 uppercase">
                {s.l}
              </dd>
            </div>
          ))}
        </dl>

        <div data-reveal data-reveal-group className="grid gap-8 md:col-span-8 md:grid-cols-2">
          {points.map((p) => (
            <div key={p.t} className="border-t border-white/15 pt-4">
              <h3 className="font-serif text-xl sm:text-2xl">{p.t}</h3>
              <p className={`${bodyClass} mt-2 text-white/60`}>{p.c}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
