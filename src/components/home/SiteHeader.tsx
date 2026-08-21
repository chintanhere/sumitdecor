"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "Work", href: "/work", route: true },
  { label: "About", href: "/about", route: true },
  { label: "Services", href: "/services", route: true },
  { label: "Contact", href: "/contact", route: true },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="relative z-50 mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-6 md:flex md:justify-between md:px-12 md:py-7">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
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

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) =>
            l.route ? (
              <Link
                key={l.label}
                href={l.href}
                className="text-[11px] tracking-[0.28em] text-white/70 uppercase transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="text-[11px] tracking-[0.28em] text-white/70 uppercase transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ),
          )}
          <Link
            href="/#consult"
            className="inline-flex items-center gap-3 bg-accent px-5 py-3 text-[11px] tracking-[0.28em] text-white uppercase transition-opacity hover:opacity-90"
          >
            Book a consultation
            <span aria-hidden="true">→</span>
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
              const cls = `border-b border-white/12 py-5 font-serif text-3xl text-white transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`;
              const style = { transitionDelay: open ? `${120 + i * 60}ms` : "0ms" };
              return l.route ? (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={style}
                  className={cls}
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={style}
                  className={cls}
                >
                  {l.label}
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col gap-6">
            <Link
              href="/#consult"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-between bg-accent px-6 py-4 text-[11px] tracking-[0.28em] text-white uppercase"
            >
              Book a consultation
              <span aria-hidden="true">→</span>
            </Link>
            <p className="text-[11px] leading-relaxed tracking-[0.24em] text-white/40 uppercase">
              Interior design &amp; in-house manufacturing
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
