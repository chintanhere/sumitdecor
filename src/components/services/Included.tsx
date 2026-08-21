import { Section, SectionHeader, bodyClass } from "@/components/home/section";

const items = [
  {
    n: "01",
    title: "Design consultation",
    body: "A site visit, requirement mapping and an honest budget band before any drawing begins.",
  },
  {
    n: "02",
    title: "3D visualisation",
    body: "Photoreal views of every room or zone, revised until you can picture living or trading in it.",
  },
  {
    n: "03",
    title: "Material selection",
    body: "Named laminates, veneers, stone and hardware — brands and codes you can look up yourself.",
  },
  {
    n: "04",
    title: "Manufacturing & execution",
    body: "Units built on our own floor, civil and finishing run by one project manager on a published schedule.",
  },
  {
    n: "05",
    title: "Handover & warranty",
    body: "A snagging round, cleaned site, warranty documentation and after-care for everything installed.",
  },
];

export function Included() {
  return (
    <Section id="included" tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Always included"
        title="Every engagement covers all five."
        intro="No à-la-carte surprises. Whatever the scale, the scope of care stays the same."
      />

      <div
        data-reveal
        data-reveal-group
        className="grid gap-px border-y border-white/12 sm:grid-cols-2 lg:grid-cols-5"
      >
        {items.map((i) => (
          <div
            key={i.n}
            className="py-8 sm:px-8 sm:first:pl-0 lg:border-l lg:border-white/12 lg:first:border-l-0 lg:first:pl-0"
          >
            <span className="font-serif text-3xl leading-none text-accent">{i.n}</span>
            <h3 className="mt-6 font-serif text-xl leading-tight">{i.title}</h3>
            <p className={`${bodyClass} mt-4 text-white/60`}>{i.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
