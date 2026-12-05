"use client";

import { Section, SectionHeader } from "@/components/home/section";

const leaders = [
  { name: "Ghanshyam Sharma", role: "MD & Founder" },
  { name: "Manmohan Sharma", role: "CEO" },
  { name: "Yogesh Sharma", role: "Architect & Interior Designer" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

export function Leadership() {
  return (
    <Section id="leadership">
      <SectionHeader eyebrow="About the team" title="The people who lead Sumit Decor." />

      <div
        data-reveal-group
        data-reveal-stagger="0.12"
        className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12"
      >
        {leaders.map((p) => (
          <div key={p.name} className="group">
            <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-muted transition-colors duration-500 group-hover:bg-ink">
              <span className="font-serif text-7xl leading-none text-accent transition-transform duration-500 group-hover:scale-110">
                {initials(p.name)}
              </span>
            </div>
            <h3 className="mt-6 font-serif text-2xl leading-none text-foreground">{p.name}</h3>
            <p className="mt-3 text-[10px] tracking-[0.28em] text-muted-foreground uppercase sm:text-[11px]">
              {p.role}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
