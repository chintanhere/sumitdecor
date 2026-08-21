"use client";

import Link from "next/link";
import { Section, SectionHeader } from "@/components/home/section";
import { useInView } from "@/hooks/use-in-view";
import { getImageSrc } from "@/lib/utils";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  {
    img: p1,
    w: 1200,
    h: 1500,
    name: "Residence No. 14",
    category: "Private Residence",
    place: "Alipore, Kolkata",
  },
  {
    img: p2,
    w: 1400,
    h: 1000,
    name: "Stone & Light Flagship",
    category: "Retail",
    place: "Park Street",
  },
  {
    img: p3,
    w: 1400,
    h: 1000,
    name: "Meridian Corporate HQ",
    category: "Workplace",
    place: "Salt Lake Sector V",
  },
  {
    img: p4,
    w: 1200,
    h: 1500,
    name: "Suite Series 07",
    category: "Hospitality",
    place: "New Town",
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
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.12 });

  return (
    <article
      ref={ref}
      className={`group flex flex-col ${layout} ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } transition-all duration-1000 ease-out`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="relative flex-1 overflow-hidden bg-muted">
        <img
          src={getImageSrc(project.img)}
          alt={`${project.name} — ${project.category} interior in ${project.place}`}
          loading="lazy"
          width={project.w}
          height={project.h}
          className="aspect-[16/11] h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.05,0.01,0.99)] group-hover:scale-[1.05]"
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
  const { ref: headerRef, inView: headerInView } = useInView<HTMLDivElement>({
    threshold: 0.2,
  });

  return (
    <Section id="work">
      <div
        ref={headerRef}
        className={`${
          headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        } transition-all duration-1000 ease-out`}
      >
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
      </div>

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

      <div className="mt-12 md:mt-16">
        <Link
          href="/work"
          className="inline-flex items-center gap-3 text-[10px] tracking-[0.28em] text-foreground uppercase sm:text-[11px]"
        >
          View all projects &amp; manufacturing
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
