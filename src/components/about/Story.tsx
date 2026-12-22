"use client";

import { getImageSrc } from "@/lib/utils";
import workshopImg from "@/assets/workshop.jpg";
import { Section, bodyClass, eyebrowClass, headingClass } from "@/components/home/section";

export function Story() {
  return (
    <Section id="story">
      <div className="grid gap-10 border-t border-border pt-8 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-reveal="clip-up" className="overflow-hidden bg-muted">
            <img
              src={getImageSrc(workshopImg)}
              alt="Sumit Decor craftsmen assembling joinery in the in-house manufacturing unit"
              loading="lazy"
              width={1600}
              height={1100}
              className="w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <p data-reveal="fade-up" className={`${bodyClass} mt-5 text-muted-foreground`}>
            The Horamavu manufacturing unit — where most of what we specify is actually
            made.
          </p>
        </div>

        <div data-reveal-group data-reveal-stagger="0.1">
          <p className={`${eyebrowClass} mb-6 text-muted-foreground`}>Our story</p>
          <h2 className={headingClass}>
            We started because
            <br />
            handovers kept failing.
          </h2>
          <div className={`${bodyClass} mt-8 space-y-5 text-muted-foreground`}>
            <p>
              Sumit Decor began with a simple frustration. Beautiful drawings were being
              handed to third-party contractors and coming back as something else — wrong
              veneer, wrong tolerance, wrong date. The client was left mediating between
              a designer and a carpenter who had never met.
            </p>
            <p>
              So we built the other half ourselves. A small studio in Bengaluru first,
              then our own machinery, then a full manufacturing floor. Today the same
              team that draws your wardrobe cuts it, finishes it and installs it —
              one contract, one schedule, one person accountable.
            </p>
            <p>
              We take on fewer projects than we could. Every home, store and workplace we
              deliver is meant to be walked through years later without excuses.
            </p>
          </div>
          <div className="mt-10 border-t border-border pt-6">
            <p className="font-serif text-xl text-foreground">Ghanshyam Sharma</p>
            <p className="mt-1 text-[10px] tracking-[0.28em] text-muted-foreground uppercase">
              Founder &amp; Principal Designer
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
