"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { Section, bodyClass, headingClass } from "@/components/home/section";

const whatsappNumber = "919830000000";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Sumit%20Decor%2C%20I%27d%20like%20to%20meet%20the%20team.`;

export function AboutCta() {
  return (
    <Section id="meet" tone="dark" className="!py-12 sm:!py-16 md:!py-20">
      <div
        data-reveal="line"
        className="h-px w-full bg-white/15"
      />
      <div
        data-reveal="fade-up"
        className="flex flex-col items-start justify-between gap-8 pt-8 sm:gap-10 sm:pt-10 md:flex-row md:items-end"
      >
        <div className="max-w-2xl">
          <h2 className={headingClass}>Meet us — book a consultation.</h2>
          <p className={`${bodyClass} mt-4 max-w-md text-white/60 sm:mt-5`}>
            Visit the studio and the workshop, meet the designer who would lead your
            project, and leave with an honest scope and budget band.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/#consult"
            className="group inline-flex w-full items-center justify-between gap-4 bg-accent px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span>Book a consultation</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>
    </Section>
  );
}
