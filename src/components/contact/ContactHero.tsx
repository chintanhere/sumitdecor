"use client";

import { bodyClass, containerClass, eyebrowClass } from "@/components/home/section";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { waHref } from "@/components/contact/data";

export function ContactHero() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className="bg-ink pt-28 pb-12 text-white sm:pt-36 sm:pb-16 md:pt-44 md:pb-24"
    >
      <div className={containerClass}>
        <div className="grid gap-8 border-t border-white/15 pt-8 md:grid-cols-12 md:gap-12">
          <p data-reveal className={`${eyebrowClass} text-white/50 md:col-span-2`}>
            Contact
          </p>
          <h1
            data-reveal
            className="font-serif text-4xl leading-[1.05] sm:text-6xl md:col-span-7 md:text-7xl"
          >
            Let's talk
            <br />
            about your space.
          </h1>
          <div data-reveal data-reveal-group className="md:col-span-3 md:self-end">
            <p className={`${bodyClass} max-w-sm text-white/60`}>
              Bulk order, one bespoke piece or a full interior — tell us what you need and we
              reply within one working day.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={waHref("Hi Sumit Decor, I'd like to chat about a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] whitespace-nowrap text-white uppercase transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat with us
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-3 border border-white/25 px-6 py-4 text-[10px] tracking-[0.24em] whitespace-nowrap text-white uppercase transition-colors hover:border-accent"
              >
                Send an enquiry
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
