"use client";

import { getImageSrc } from "@/lib/utils";
import workshopImg from "@/assets/workshop.jpg";
import projectImg from "@/assets/project-2.jpg";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

export function WorkshopBand() {
  const sectionRef = useGsapReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="bg-background py-8 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-12">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <figure data-reveal="clip-up">
            <div className="overflow-hidden bg-muted">
              <img
                src={getImageSrc(workshopImg)}
                alt="Panels being finished under quality control at the Sumit Decor workshop"
                loading="lazy"
                width={1600}
                height={1100}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <figcaption className="mt-4 text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
              Quality control — every panel checked before dispatch
            </figcaption>
          </figure>
          <figure data-reveal="clip-up" data-reveal-delay="0.15">
            <div className="overflow-hidden bg-muted">
              <img
                src={getImageSrc(projectImg)}
                alt="A finished Sumit Decor interior installed on site"
                loading="lazy"
                width={1600}
                height={1100}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <figcaption className="mt-4 text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
              Installation — by the same team that made it
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
