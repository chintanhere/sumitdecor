"use client";

import Link from "next/link";
import { Section, SectionHeader } from "@/components/home/section";
import { getImageSrc } from "@/lib/utils";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/prestige-apartments.jpg";

const projects = [
  {
    img: p1,
    w: 1200,
    h: 1500,
    name: "Penthouse",
    category: "Private Residence",
    place: "Mahadevpura, Bengaluru",
  },
  {
    img: p2,
    w: 1400,
    h: 1000,
    name: "Kushals",
    category: "Retail",
    place: "Banjara Hills, Hyderabad",
  },
  {
    img: p3,
    w: 1400,
    h: 1000,
    name: "Real Estate HQ",
    category: "Workplace",
    place: "Yelahanka, Bengaluru",
  },
  {
    img: p4,
    w: 1107,
    h: 1333,
    name: "Prestige Apartments",
    category: "Residential",
    place: "Hebbal, Bengaluru",
  },
];

function ProjectCard({
  project,
  index,
  layout,
}: {
  project: (typeof projects)[number];
  index: number;
  layout: string;
}) {
  return (
    <article
      data-reveal="fade-up"
      data-reveal-delay={(index % 2) * 0.12}
      className={`group flex flex-col ${layout}`}
    >
      <div className="relative flex-1 overflow-hidden bg-muted">
        <img
          src={getImageSrc(project.img)}
          alt={`${project.name} — ${project.category} interior in ${project.place}`}
          loading="lazy"
          width={project.w}
          height={project.h}
          className="aspect-[16/11] h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.05,0.01,0.99)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 ease-out group-hover:bg-ink/10" />
        <span className="absolute top-0 left-0 bg-background px-4 py-2 font-serif text-sm text-foreground transition-transform duration-500 ease-out group-hover:translate-x-1">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6 border-t border-border pt-4 transition-transform duration-500 ease-out group-hover:translate-y-1">
        <div>
          <h3 className="font-serif text-xl text-foreground transition-colors duration-300 group-hover:text-accent md:text-2xl">
            {project.name}
          </h3>
          <p className="mt-1 text-xs tracking-[0.18em] text-muted-foreground uppercase">
            {project.place}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="shrink-0 text-[10px] tracking-[0.28em] text-accent uppercase transition-transform duration-500 ease-out group-hover:-translate-x-1">
            {project.category}
          </span>
          <span className="h-[1px] w-0 bg-accent transition-all duration-700 ease-out group-hover:w-full" />
        </div>
      </div>
    </article>
  );
}

export function Portfolio() {
  return (
    <Section id="work">
      <SectionHeader
        eyebrow="Selected Work"
        title={
          <>
            Projects delivered
            <br />
            end to end.
          </>
        }
        intro="Every project below was designed, manufactured and installed in-house — no subcontracted guesswork."
      />

      <div className="grid gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-16">
        {projects.map((p, i) => {
          const layout = [
            "md:col-span-7",
            "md:col-span-5",
            "md:col-span-5",
            "md:col-span-7",
          ][i % 4]!;
          return <ProjectCard key={p.name} project={p} index={i} layout={layout} />;
        })}
      </div>

      <div data-reveal="fade-up" className="mt-12 md:mt-16">
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 text-[10px] tracking-[0.28em] text-foreground uppercase sm:text-[11px]"
        >
          <span>View all projects &amp; manufacturing</span>
          <span className="h-px w-8 bg-accent transition-all duration-300 group-hover:w-12" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
