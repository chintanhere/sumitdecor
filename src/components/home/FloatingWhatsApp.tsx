"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";

const whatsappNumber = "919535401428";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Sumit%20Decor%2C%20I%27m%20interested%20in%20a%20design%20consultation.`;

export function FloatingWhatsApp() {
  const btnRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }] = await Promise.all([import("gsap")]);
      if (cancelled) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: 1.2,
            ease: "back.out(1.7)",
          }
        );
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <a
      ref={btnRef}
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      className="fixed right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-110 active:scale-95 md:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
