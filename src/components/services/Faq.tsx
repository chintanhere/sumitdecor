import { Section, SectionHeader, bodyClass } from "@/components/home/section";

export const faqs = [
  {
    q: "How long does a project take?",
    a: "A 3BHK home typically runs twelve weeks from frozen drawings to handover. A retail store is usually four to seven weeks; larger offices are quoted stage by stage. You get a dated schedule before work starts.",
  },
  {
    q: "What actually drives the cost?",
    a: "Three things: the volume of joinery, the material grade (laminate versus veneer versus stone) and the amount of civil work. We quote line by line, so you can move any of the three and see the effect immediately.",
  },
  {
    q: "How does the first consultation work?",
    a: "A designer visits the site or you visit the studio and workshop. We measure, discuss how you'll use the space and leave you with a scope and a budget band. There is no charge and no obligation.",
  },
  {
    q: "Can we hire you for design only, or manufacturing only?",
    a: "Yes to both. We take design-and-visualisation-only commissions, and we also build to third-party drawings when you already have an architect and need units made and installed correctly.",
  },
  {
    q: "What warranty and after-care do you provide?",
    a: "Warranty documentation is handed over with the site, covering our workmanship and the hardware brands used. We also schedule an annual service visit to tighten, align and touch up installed elements.",
  },
  {
    q: "Do you work outside Bengaluru?",
    a: "Our studio and manufacturing unit are in Horamavu, Bengaluru. We deliver across Karnataka, and take outstation commercial fit-outs where the scope justifies a resident site team.",
  },
];

export function Faq() {
  return (
    <Section id="faq">
      <SectionHeader
        eyebrow="Questions"
        title="The things everyone asks first."
        intro="If your question isn't here, WhatsApp us — you'll get a straight answer, not a callback script."
      />

      <div data-reveal className="border-t border-border">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-serif text-xl leading-tight sm:text-2xl">{f.q}</h3>
              <span
                className="mt-2 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className={`${bodyClass} max-w-2xl pb-6 text-muted-foreground`}>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
