"use client";

import { Section, bodyClass, eyebrowClass } from "@/components/home/section";
import {
  addressLines,
  email,
  mapsHref,
  phoneDisplay,
  phoneHref,
  waHref,
} from "@/components/contact/data";

const channels = [
  {
    eyebrow: "Call",
    value: phoneDisplay,
    note: "Mon — Sat, studio hours",
    href: phoneHref,
    external: false,
  },
  {
    eyebrow: "Email",
    value: email,
    note: "Drawings, BOQs, rate cards",
    href: `mailto:${email}`,
    external: false,
  },
  {
    eyebrow: "WhatsApp",
    value: "Chat with us directly",
    note: "Fastest reply — send photos",
    href: waHref("Hi Sumit Decor, I have an enquiry."),
    external: true,
  },
  {
    eyebrow: "Studio & workshop",
    value: addressLines[0],
    note: "Horamavu Agara, Bengaluru 560113",
    href: mapsHref,
    external: true,
  },
];

export function ContactChannels() {
  return (
    <Section id="channels">
      <div
        data-reveal-group
        data-reveal-stagger="0.08"
        className="grid gap-px border-t border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
      >
        {channels.map((c) => (
          <a
            key={c.eyebrow}
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-[180px] flex-col justify-between bg-background p-6 transition-colors duration-300 hover:bg-muted/40 sm:p-8"
          >
            <p className={`${eyebrowClass} text-muted-foreground transition-colors group-hover:text-accent`}>
              {c.eyebrow}
            </p>
            <div className="mt-8">
              <p className="font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-accent">
                {c.value}
              </p>
              <p className={`${bodyClass} mt-2 text-muted-foreground`}>{c.note}</p>
              <span
                aria-hidden="true"
                className="mt-4 block h-px w-8 bg-accent transition-all duration-500 group-hover:w-16"
              />
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
