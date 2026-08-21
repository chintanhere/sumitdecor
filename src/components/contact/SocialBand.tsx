"use client";

import { Section, bodyClass, eyebrowClass, headingClass } from "@/components/home/section";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { socials, waHref } from "@/components/contact/data";

export function SocialBand() {
  return (
    <Section id="follow" tone="dark">
      <div className="grid gap-10 border-t border-white/15 pt-8 md:grid-cols-12 md:gap-12">
        <p
          data-reveal="fade-up"
          className={`${eyebrowClass} text-white/50 md:col-span-2`}
        >
          Follow
        </p>
        <div data-reveal-group data-reveal-stagger="0.08" className="md:col-span-6">
          <h2 className={headingClass}>
            New work, every
            <br />
            week.
          </h2>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-white/25 pb-1 text-[10px] tracking-[0.24em] text-white/70 uppercase transition-colors hover:border-accent hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div data-reveal-group className="md:col-span-4 md:self-end">
          <p className={`${bodyClass} max-w-sm text-white/60`}>
            Prefer to talk it through? Message us on WhatsApp — send photos of the space and
            we'll take it from there.
          </p>
          <a
            href={waHref("Hi Sumit Decor, I'd like to chat about a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 group inline-flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5" />
              Chat with us directly
            </span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>
    </Section>
  );
}
