"use client";

import { useState, type FormEvent } from "react";
import { Section, bodyClass, eyebrowClass, headingClass } from "@/components/home/section";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";

const projectTypes = ["Residential", "Commercial", "Turnkey", "Manufacturing only"];
const budgets = ["Under ₹10L", "₹10L – ₹35L", "₹35L – ₹1Cr", "₹1Cr +"];

const whatsappNumber = "919535401428";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Sumit%20Decor%2C%20I%27d%20like%20a%20quote.`;

const fieldClass =
  "w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder:text-white/35 focus:border-accent focus:outline-none";
const labelClass = "block text-[10px] tracking-[0.28em] text-white/45 uppercase";

export function QuoteCta() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!name || !phone || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please add your name, phone number and a valid email.");
      return;
    }
    setError(null);
    setSent(true);
  }

  return (
    <Section id="quote" tone="dark">
      <div className="grid gap-10 sm:gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal-group className="border-t border-white/15 pt-8">
          <p className={`${eyebrowClass} mb-6 text-white/50`}>Request a quote</p>
          <h2 className={headingClass}>
            Tell us the scope,
            <br />
            get a real number.
          </h2>
          <p className={`${bodyClass} mt-6 max-w-sm text-white/60`}>
            Send the basics and we'll come back within one working day with an indicative
            budget band and the next step. Prefer to talk? WhatsApp is faster.
          </p>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 group inline-flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5" />
              Book a consultation
            </span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>

          <dl className="mt-10 space-y-6 text-sm text-white/60">
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-white/40 uppercase">Studio</dt>
              <dd className="mt-1">+91 95354 01428</dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-white/40 uppercase">Email</dt>
              <dd className="mt-1">hello@sumitdecor.in</dd>
            </div>
          </dl>
        </div>

        <div className="border-t border-white/15 pt-8">
          {sent ? (
            <div data-reveal="fade-up" className="flex h-full flex-col justify-center py-16">
              <span className="h-px w-16 bg-accent" aria-hidden="true" />
              <h3 className="mt-6 font-serif text-3xl">Thank you.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                Your request is noted. We'll come back with an indicative scope and budget
                within one working day.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              data-reveal-group
              data-reveal-stagger="0.06"
              className="grid gap-6 sm:grid-cols-2 sm:gap-8"
            >
              <div>
                <label className={labelClass} htmlFor="q-name">
                  Full name
                </label>
                <input id="q-name" name="name" className={fieldClass} placeholder="Your name" />
              </div>
              <div>
                <label className={labelClass} htmlFor="q-phone">
                  Phone
                </label>
                <input id="q-phone" name="phone" className={fieldClass} placeholder="+91" />
              </div>
              <div>
                <label className={labelClass} htmlFor="q-email">
                  Email
                </label>
                <input
                  id="q-email"
                  name="email"
                  type="email"
                  className={fieldClass}
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="q-city">
                  City
                </label>
                <input id="q-city" name="city" className={fieldClass} placeholder="Bengaluru" />
              </div>
              <div>
                <label className={labelClass} htmlFor="q-type">
                  Project type
                </label>
                <select id="q-type" name="type" className={`${fieldClass} text-white`}>
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-ink">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="q-budget">
                  Budget range
                </label>
                <select id="q-budget" name="budget" className={`${fieldClass} text-white`}>
                  {budgets.map((b) => (
                    <option key={b} value={b} className="bg-ink">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="q-message">
                  Brief / notes
                </label>
                <textarea
                  id="q-message"
                  name="message"
                  rows={3}
                  className={fieldClass}
                  placeholder="Carpet area, requirements, timeline…"
                />
              </div>

              {error && (
                <p className="text-sm text-accent sm:col-span-2" role="alert">
                  {error}
                </p>
              )}

              <div className="pb-16 sm:col-span-2 sm:pb-0">
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-between gap-4 bg-accent px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
                >
                  <span>Request quotation</span>
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
