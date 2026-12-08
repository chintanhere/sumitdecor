"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Section, bodyClass, eyebrowClass, headingClass } from "@/components/home/section";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";

const enquiryTypes = [
  "Bulk / trade order",
  "Custom furniture piece",
  "Full interior project",
  "Material & finish samples",
];

const whatsappNumber = "919535401428";
const whatsappHref = `https://wa.me/${whatsappNumber}?text=Hi%20Sumit%20Decor%2C%20I%27d%20like%20to%20discuss%20a%20trade%20enquiry.`;

const schema = z.object({
  name: z.string().trim().min(2, "Please add your full name."),
  phone: z.string().trim().min(8, "Please add a reachable phone number."),
  email: z.string().trim().email("Please add a valid email address."),
  company: z.string().trim().optional(),
  city: z.string().trim().optional(),
  type: z.string(),
  scope: z.string().trim().optional(),
  message: z.string().trim().optional(),
});

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none";
const labelClass = "block text-[10px] tracking-[0.28em] text-muted-foreground uppercase";

export function QuoteRequest() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const result = schema.safeParse(data);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setError(null);
    setSent(true);
  }

  return (
    <Section id="quote">
      <div className="grid gap-10 sm:gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal-group className="border-t border-border pt-8">
          <p className={`${eyebrowClass} mb-6 text-muted-foreground`}>Request a quote</p>
          <h2 className={headingClass}>
            Bulk, bespoke
            <br />
            or one room.
          </h2>
          <p className={`${bodyClass} mt-6 max-w-sm text-muted-foreground`}>
            Tell us what you need made. Trade enquiries get an indicative rate card and lead time
            within one working day.
          </p>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 group inline-flex w-full items-center justify-between gap-4 bg-whatsapp px-6 py-4 text-[10px] tracking-[0.24em] text-white uppercase transition-all duration-300 hover:gap-6 hover:opacity-90 sm:w-auto sm:justify-start sm:px-8 sm:text-[11px] sm:tracking-[0.28em]"
          >
            <span className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp trade desk
            </span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </a>

          <dl className="mt-10 space-y-6 text-sm text-muted-foreground">
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-foreground uppercase">Workshop</dt>
              <dd className="mt-1">
                9, Kalkere Main Rd, Banjara Layout, Horamavu Agara, Bengaluru 560113
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-foreground uppercase">Trade desk</dt>
              <dd className="mt-1">+91 95354 01428 · hello@sumitdecor.in</dd>
            </div>
          </dl>
        </div>

        <div className="border-t border-border pt-8">
          {sent ? (
            <div data-reveal="fade-up" className="flex h-full flex-col justify-center py-16">
              <span className="h-px w-16 bg-accent" aria-hidden="true" />
              <h3 className="mt-6 font-serif text-3xl">Thank you.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Your request is noted. We'll come back with an indicative scope, rate and lead time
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
                <label className={labelClass} htmlFor="name">
                  Full name
                </label>
                <input id="name" name="name" className={fieldClass} placeholder="Your name" />
              </div>
              <div>
                <label className={labelClass} htmlFor="phone">
                  Phone
                </label>
                <input id="phone" name="phone" className={fieldClass} placeholder="+91" />
              </div>
              <div>
                <label className={labelClass} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldClass}
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="company">
                  Company / firm (optional)
                </label>
                <input
                  id="company"
                  name="company"
                  className={fieldClass}
                  placeholder="Studio or brand name"
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="city">
                  City
                </label>
                <input id="city" name="city" className={fieldClass} placeholder="Bengaluru" />
              </div>
              <div>
                <label className={labelClass} htmlFor="type">
                  Enquiry type
                </label>
                <select id="type" name="type" className={fieldClass}>
                  {enquiryTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="scope">
                  Scope &amp; volume
                </label>
                <input
                  id="scope"
                  name="scope"
                  className={fieldClass}
                  placeholder="e.g. 12 retail cash desks, 3BHK joinery package…"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="message">
                  Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  className={fieldClass}
                  placeholder="Timeline, architectural drawings available, finish preferences…"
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
                  <span>Submit trade enquiry</span>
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
