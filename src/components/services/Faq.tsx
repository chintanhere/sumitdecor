"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { faqs } from "@/components/services/data";

export function Faq() {
  return (
    <Section id="faq">
      <SectionHeader
        eyebrow="Questions"
        title="The things everyone asks first."
        intro="If your question isn't here, WhatsApp us — you'll get a straight answer, not a callback script."
      />

      <div data-reveal-group data-reveal-stagger="0.08" className="border-t border-border">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-border transition-colors duration-200 hover:bg-muted/20">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-serif text-xl leading-tight text-foreground transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                {f.q}
              </h3>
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
