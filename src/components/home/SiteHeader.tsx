"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Work", href: "/work", route: true },
  { label: "About", href: "/about", route: true },
  { label: "Services", href: "/services", route: true },
  { label: "Contact", href: "/contact", route: true },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const el = headerRef.current;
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
        gsap.from("[data-header-logo]", {
          opacity: 0,
          y: -16,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.1,
        });

        gsap.from("[data-header-nav] > *", {
          opacity: 0,
          y: -14,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.25,
        });
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <header ref={headerRef} className="absolute inset-x-0 top-0 z-30">
      <div className="relative z-50 mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-6 md:flex md:justify-between md:px-12 md:py-7">
        <Link
          href="/"
          data-header-logo
          className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <img
            src="/favicon.png"
            alt="Sumit Decor logo"
            className="h-8 w-auto shrink-0 md:h-10"
          />
          <span className="flex min-w-0 items-baseline gap-1.5 md:gap-2">
            <span className="font-serif text-base tracking-[0.18em] text-white uppercase md:text-xl md:tracking-[0.22em]">
              Sumit
            </span>
            <span className="font-serif text-base tracking-[0.18em] text-white/60 uppercase md:text-xl md:tracking-[0.22em]">
              Decor
            </span>
          </span>
        </Link>

        <nav data-header-nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => {
            const active = isActive(l.href);
            const cls = `group relative py-1 text-[11px] tracking-[0.28em] uppercase transition-colors ${
              active ? "text-white" : "text-white/70 hover:text-white"
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-white transition-transform duration-300 ease-out ${
                  active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            );
            return l.route ? (
              <Link
                key={l.label}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cls}
              >
                {l.label}
                {underline}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cls}
              >
                {l.label}
                {underline}
              </a>
            );
          })}
          <Link
            href="/#consult"
            className="group inline-flex items-center gap-3 bg-accent px-5 py-3 text-[11px] tracking-[0.28em] text-white uppercase transition-all duration-300 hover:gap-5 hover:opacity-90"
          >
            <span>Book a consultation</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 shrink-0 items-center justify-center md:hidden"
        >
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 block h-px w-6 bg-white transition-all duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 block h-px bg-white transition-all duration-300 ${
                open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-ink transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <nav className="flex flex-col">
            {links.map((l, i) => {
              const active = isActive(l.href);
              const cls = `group flex items-center justify-between border-b py-5 font-serif text-3xl transition-all duration-500 ${
                active
                  ? "border-white text-white"
                  : "border-white/12 text-white/70 hover:border-white/50 hover:text-white"
              } ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`;
              const style = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
              const indicator = (
                <span
                  aria-hidden="true"
                  className={`h-px bg-white transition-all duration-300 ${
                    active ? "w-8" : "w-0 group-hover:w-8"
                  }`}
                />
              );
              return l.route ? (
                <Link
                  key={l.label}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  style={style}
                  className={cls}
                >
                  <span>{l.label}</span>
                  {indicator}
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  style={style}
                  className={cls}
                >
                  <span>{l.label}</span>
                  {indicator}
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col gap-6">
            <Link
              href="/#consult"
              onClick={() => setOpen(false)}
              className="group inline-flex items-center justify-between gap-4 bg-accent px-6 py-4 text-[11px] tracking-[0.28em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90"
            >
              <span>Book a consultation</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
            <p className="text-[11px] leading-relaxed tracking-[0.24em] text-white/40 uppercase">
              Architecture • Interior • IHM
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
