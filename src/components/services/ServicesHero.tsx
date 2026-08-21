"use client";

import { getImageSrc } from "@/lib/utils";
import heroImg from "@/assets/service-commercial.jpg";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { useGsapParallax } from "@/hooks/use-gsap-parallax";

const whatsappNumber = "919830000000";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Sumit%20Decor%2C%20I%27d%20like%20to%20discuss%20a%20project.`;

export function ServicesHero() {
  const sectionRef = useGsapReveal<HTMLElement>();
  const imgRef = useGsapParallax<HTMLImageElement>({ speed: 12, scale: 1.1 });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-ink text-white">
      <img
        ref={imgRef}
        src={getImageSrc(heroImg)}
        alt="A Sumit Decor commercial interior with walnut panelling and linear lighting"
        className="absolute inset-0 h-full w-full object-cover opacity-30 will-change-transform"
        width={1600}
        height={1100}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 pt-32 pb-12 sm:px-6 sm:pt-40 sm:pb-16 md:px-12 md:pt-44 md:pb-24">
        <p
          data-reveal="fade-up"
          className="text-[10px] leading-none tracking-[0.28em] text-white/60 uppercase sm:text-[11px] sm:tracking-[0.35em]"
        >
          Services
        </p>
        <span
          data-reveal="line"
          data-reveal-delay="0.1"
          className="mt-6 mb-6 block h-px w-16 bg-accent sm:w-24"
          aria-hidden="true"
        />
        <h1
          data-reveal="fade-up"
          data-reveal-delay="0.2"
          className="max-w-4xl font-serif text-[11vw] leading-[1.02] sm:text-5xl md:text-6xl"
        >
          Interiors designed, made
          <br className="hidden sm:block" /> and installed by one team.
        </h1>
        <p
          data-reveal="fade-up"
          data-reveal-delay="0.3"
          className="mt-6 max-w-lg text-[13px] leading-relaxed text-white/70 sm:mt-8 sm:text-sm"
        >
          Homes, retail and workplaces across Bengaluru — from a single wardrobe run to a
          full turnkey fit-out, held under one contract and one schedule.
        </p>

        <div
          data-reveal="fade-up"
          data-reveal-delay="0.4"
          className="mt-10 flex w-full flex-col gap-3 sm:mt-12 sm:w-auto sm:flex-row"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5" />
              Book a consultation
            </span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
          <a
            href="#quote"
            className="group inline-flex w-full items-center justify-between gap-4 border border-white/30 px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:border-white hover:bg-white/5 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span>Request a quote</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
