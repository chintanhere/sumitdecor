"use client";

import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { addressLines, hours, mapsHref } from "@/components/contact/data";
import { mapEmbedSrc } from "@/components/contact/data";

export function VisitUs() {
  return (
    <Section id="visit">
      <SectionHeader
        eyebrow="Visit us"
        title={
          <>
            The studio and
            <br />
            the workshop, together.
          </>
        }
        intro="Walk the floor, see the finishes in person and meet the team that will build your project."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div data-reveal-group data-reveal-stagger="0.08">
          <p className="text-[10px] tracking-[0.28em] text-foreground uppercase">Address</p>
          <address className={`${bodyClass} mt-3 not-italic text-muted-foreground`}>
            {addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex items-center gap-2 border-b border-accent pb-1 text-[10px] tracking-[0.24em] text-foreground uppercase"
          >
            <span>Get directions</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>

          <p className="mt-10 text-[10px] tracking-[0.28em] text-foreground uppercase">
            Business hours
          </p>
          <dl className="mt-3 space-y-3">
            {hours.map((h) => (
              <div
                key={h.day}
                className="flex items-baseline justify-between gap-6 border-b border-border pb-3 text-sm"
              >
                <dt className="text-muted-foreground">{h.day}</dt>
                <dd className="text-foreground">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal="clip-up" className="overflow-hidden border border-border">
          <iframe
            title="Sumit Decor studio location map"
            src={mapEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[280px] w-full grayscale transition-all duration-700 hover:grayscale-0 sm:h-[400px] lg:h-full lg:min-h-[440px]"
          />
        </div>
      </div>
    </Section>
  );
}
