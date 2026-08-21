"use client";

import { useEffect, useState } from "react";
import { Section, SectionHeader, bodyClass } from "@/components/home/section";
import { projects, type Project } from "@/components/work/data";
import { getImageSrc } from "@/lib/utils";

function Card({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-reveal="fade-up"
      data-reveal-delay={(index % 3) * 0.1}
      className="group flex flex-col text-left cursor-pointer"
    >
      <div className="overflow-hidden bg-muted">
        <img
          src={getImageSrc(project.img)}
          alt={project.name}
          width={project.w}
          height={project.h}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-xl transition-colors duration-300 group-hover:text-accent sm:text-2xl">
          {project.name}
        </h3>
        <span className="text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
          {project.type}
        </span>
      </div>
      <span className="mt-2 block h-px w-0 bg-accent transition-all duration-500 group-hover:w-16" />
      <p className={`${bodyClass} mt-3 text-muted-foreground`}>{project.short}</p>
      <p className="mt-3 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
        {project.space}
      </p>
    </button>
  );
}

function Detail({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 backdrop-blur-sm transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="mx-auto flex min-h-full max-w-[1100px] flex-col justify-center px-5 py-16 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="mb-8 self-end text-[10px] tracking-[0.28em] text-white/60 uppercase transition-colors hover:text-white"
        >
          Close ✕
        </button>
        <div className="overflow-hidden bg-black/40">
          <img
            src={getImageSrc(project.img)}
            alt={project.name}
            width={project.w}
            height={project.h}
            className="max-h-[60vh] w-full object-cover"
          />
        </div>
        <div className="mt-8 grid gap-6 border-t border-white/15 pt-8 text-white md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h3 className="font-serif text-3xl sm:text-4xl">{project.name}</h3>
            <p className="mt-3 text-[11px] tracking-[0.2em] text-white/50 uppercase">
              {project.space}
            </p>
            <p className="mt-1 text-[11px] tracking-[0.2em] text-white/50 uppercase">
              {project.place}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-white/65 md:col-span-7">{project.detail}</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectGallery() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Projects"
        title={
          <>
            Homes and workplaces,
            <br />
            delivered end to end.
          </>
        }
        intro="Tap any project to read how it was made."
      />

      <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Card key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
        ))}
      </div>

      {open && <Detail project={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}
