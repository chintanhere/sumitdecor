"use client";

import Link from "next/link";
import { Section, SectionHeader } from "@/components/home/section";
import { getImageSrc } from "@/lib/utils";
import img1 from "@/assets/project-1.jpg";
import img2 from "@/assets/project-2.jpg";
import img3 from "@/assets/project-3.jpg";
import img4 from "@/assets/project-4.jpg";

const styles = [
  {
    label: "Modern",
    note: "Warm woods, clean lines",
    image: img1,
    alt: "Modern interior with warm wood panelling by Sumit Decor",
  },
  {
    label: "Minimalist",
    note: "Quiet palettes, hidden storage",
    image: img2,
    alt: "Minimalist interior with concealed storage by Sumit Decor",
  },
  {
    label: "Luxury",
    note: "Stone, brass, layered light",
    image: img3,
    alt: "Luxury interior with stone and brass detailing by Sumit Decor",
  },
  {
    label: "Contemporary Indian",
    note: "Craft detail, modern frame",
    image: img4,
    alt: "Contemporary Indian interior with craft detailing by Sumit Decor",
  },
];

export function StyleTeaser() {
  return (
    <Section id="styles" tone="dark">
      <SectionHeader
        tone="dark"
        eyebrow="Aesthetics"
        title="Pick the language. We hold it to the last handle."
        intro="A quick read of the directions we work in most — the full projects sit in the portfolio."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {styles.map((s, idx) => (
          <Link
            key={s.label}
            href="/work"
            data-reveal="clip-up"
            data-reveal-delay={idx * 0.1}
            className="group block"
          >
            <div className="overflow-hidden bg-white/5">
              <img
                src={getImageSrc(s.image)}
                alt={s.alt}
                loading="lazy"
                width={1600}
                height={1100}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
            </div>
            <h3 className="mt-4 font-serif text-lg text-white transition-colors duration-300 group-hover:text-accent sm:text-xl">
              {s.label}
            </h3>
            <p className="mt-1 text-xs text-white/50">{s.note}</p>
          </Link>
        ))}
      </div>

      <div data-reveal="fade-up" className="mt-10">
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 text-[10px] tracking-[0.28em] text-white uppercase sm:text-[11px]"
        >
          <span>View the portfolio</span>
          <span className="h-px w-8 bg-accent transition-all duration-300 group-hover:w-12" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
