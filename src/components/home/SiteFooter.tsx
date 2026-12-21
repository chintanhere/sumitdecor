"use client";

import Link from "next/link";
import { socials } from "@/components/contact/data";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

export function SiteFooter() {
  const footerRef = useGsapReveal<HTMLElement>();

  return (
    <footer ref={footerRef} className="bg-background pt-10 pb-24 sm:pt-12 sm:pb-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-12">
        <div
          data-reveal="line"
          className="h-px w-full bg-border"
        />
        <div className="flex flex-col gap-10 pt-10 md:flex-row md:justify-between">
          <div data-reveal="fade-up">
            <div className="flex items-center gap-3">
              <img src="/favicon.png" alt="Sumit Decor logo" className="h-9 w-auto" />
              <span className="flex items-baseline gap-2">
                <span className="font-serif text-lg tracking-[0.22em] text-foreground uppercase">
                  Sumit
                </span>
                <span className="font-serif text-lg tracking-[0.22em] text-muted-foreground uppercase">
                  Decor
                </span>
              </span>
            </div>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Interior design and manufacturing. Design. Execute. Deliver.
            </p>
          </div>

          <div
            data-reveal="fade-up"
            data-reveal-group
            className="grid grid-cols-1 gap-8 text-sm text-muted-foreground sm:grid-cols-2 sm:gap-12 lg:grid-cols-4"
          >
            <div className="space-y-3">
              <p className="text-[10px] tracking-[0.28em] text-foreground uppercase">
                Studio
              </p>
              <p>
                9, Kalkere Main Rd, Banjara Layout
                <br />
                Horamavu Agara, Horamavu
                <br />
                Bengaluru, Karnataka 560113
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] tracking-[0.28em] text-foreground uppercase">
                Contact
              </p>
              <p>+91 95354 01428</p>
              <p>hello@sumitdecor.in</p>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] tracking-[0.28em] text-foreground uppercase">
                Explore
              </p>
              <p>
                <Link href="/services" className="transition-colors hover:text-foreground">
                  Services
                </Link>
              </p>
              <p>
                <Link href="/about" className="transition-colors hover:text-foreground">
                  About
                </Link>
              </p>
              <p>
                <Link href="/work" className="transition-colors hover:text-foreground">
                  Work
                </Link>
              </p>
              <p>
                <Link href="/work#manufacturing" className="transition-colors hover:text-foreground">
                  Manufacturing
                </Link>
              </p>
              <p>
                <Link href="/contact" className="transition-colors hover:text-foreground">
                  Contact
                </Link>
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] tracking-[0.28em] text-foreground uppercase">
                Follow
              </p>
              {socials.map((s) => (
                <p key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </div>

        <p
          data-reveal="fade"
          className="mt-12 text-[11px] tracking-[0.2em] text-muted-foreground uppercase"
        >
          © {new Date().getFullYear()} Sumit Decor
        </p>
      </div>
    </footer>
  );
}
