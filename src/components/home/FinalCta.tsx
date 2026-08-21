"use client";

import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { Section, headingClass, bodyClass } from "@/components/home/section";

const whatsappNumber = "919830000000";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Sumit%20Decor%2C%20I%27m%20interested%20in%20a%20design%20consultation.`;

export function FinalCta() {
  return (
    <Section id="cta" tone="dark" className="!py-12 sm:!py-16 md:!py-20">
      <div
        data-reveal="line"
        className="h-px w-full bg-white/15"
      />
      <div
        data-reveal="fade-up"
        className="flex flex-col items-start justify-between gap-8 pt-8 sm:gap-10 sm:pt-10 md:flex-row md:items-end"
      >
        <div className="max-w-2xl">
          <h2 className={headingClass}>Ready to transform your space?</h2>
          <p className={`${bodyClass} mt-4 max-w-md text-white/60 sm:mt-5`}>
            Message us on WhatsApp for a quick response. A senior designer will
            reply with next steps within the working day.
          </p>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
        >
          <span className="flex items-center gap-3">
            <WhatsAppIcon className="h-5 w-5" />
            Start on WhatsApp
          </span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </a>
      </div>
    </Section>
  );
}
