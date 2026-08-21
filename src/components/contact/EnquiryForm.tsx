"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Section, bodyClass, eyebrowClass, headingClass } from "@/components/home/section";
import { WhatsAppIcon } from "@/components/home/WhatsAppIcon";
import { email, phoneDisplay, phoneHref, waHref } from "@/components/contact/data";

type EnquiryType = "Bulk order" | "Custom furniture" | "Interior design project";

const types: EnquiryType[] = ["Bulk order", "Custom furniture", "Interior design project"];

const optional = z.string().trim().max(500).optional();

const schema = z.object({
  name: z.string().trim().min(2, "Please add your full name.").max(100),
  phone: z.string().trim().min(8, "Please add a reachable phone number.").max(20),
  email: z.string().trim().email("Please add a valid email address.").max(255),
  city: z.string().trim().min(2, "Please add your city.").max(80),
  type: z.string(),
  productType: optional,
  quantity: optional,
  timeline: optional,
  preferences: optional,
  dimensions: optional,
  propertyType: optional,
  spaceSize: optional,
  budget: optional,
  message: z.string().trim().max(1000).optional(),
});

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none";
const labelClass = "block text-[10px] tracking-[0.28em] text-muted-foreground uppercase";

export function EnquiryForm() {
  const [type, setType] = useState<EnquiryType>("Interior design project");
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
    <Section id="enquiry">
      <div className="grid gap-10 sm:gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal data-reveal-group className="border-t border-border pt-8">
          <p className={`${eyebrowClass} mb-6 text-muted-foreground`}>Send an enquiry</p>
          <h2 className={headingClass}>
            One form.
            <br />
            Any request.
          </h2>
          <p className={`${bodyClass} mt-6 max-w-sm text-muted-foreground`}>
            Pick what you need and we'll only ask for what's relevant. You'll hear back with a
            scope, indicative cost and lead time within one working day.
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

          <dl className="mt-10 space-y-6 text-sm text-muted-foreground">
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-foreground uppercase">Phone</dt>
              <dd className="mt-1">
                <a href={phoneHref} className="transition-colors hover:text-foreground">
                  {phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] tracking-[0.28em] text-foreground uppercase">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${email}`} className="transition-colors hover:text-foreground">
                  {email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div data-reveal className="border-t border-border pt-8">
          {sent ? (
            <div className="flex h-full flex-col justify-center py-16">
              <span className="h-px w-16 bg-accent" aria-hidden="true" />
              <h3 className="mt-6 font-serif text-3xl">Thank you.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Your enquiry is noted. We'll come back within one working day — or message us on
                WhatsApp if it's urgent.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              data-reveal
              data-reveal-group
              className="grid gap-6 sm:grid-cols-2 sm:gap-8"
            >
              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>I'm enquiring about</legend>
                <input type="hidden" name="type" value={type} />
                <div className="mt-4 flex flex-wrap gap-3">
                  {types.map((t) => {
                    const active = t === type;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        aria-pressed={active}
                        className={`px-4 py-3 text-[10px] tracking-[0.22em] uppercase transition-colors sm:px-5 ${
                          active
                            ? "bg-accent text-white"
                            : "border border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label className={labelClass} htmlFor="c-name">
                  Full name
                </label>
                <input id="c-name" name="name" className={fieldClass} placeholder="Your name" />
              </div>
              <div>
                <label className={labelClass} htmlFor="c-phone">
                  Phone
                </label>
                <input id="c-phone" name="phone" className={fieldClass} placeholder="+91" />
              </div>
              <div>
                <label className={labelClass} htmlFor="c-email">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  className={fieldClass}
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="c-city">
                  City / location
                </label>
                <input
                  id="c-city"
                  name="city"
                  className={fieldClass}
                  defaultValue="Bengaluru"
                  placeholder="Bengaluru"
                />
              </div>

              {type === "Bulk order" && (
                <>
                  <div>
                    <label className={labelClass} htmlFor="c-product">
                      Product type
                    </label>
                    <input
                      id="c-product"
                      name="productType"
                      className={fieldClass}
                      placeholder="e.g. workstations, wardrobes"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="c-qty">
                      Quantity
                    </label>
                    <input
                      id="c-qty"
                      name="quantity"
                      className={fieldClass}
                      placeholder="e.g. 40 units"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="c-timeline">
                      Required timeline
                    </label>
                    <input
                      id="c-timeline"
                      name="timeline"
                      className={fieldClass}
                      placeholder="e.g. delivery by March"
                    />
                  </div>
                </>
              )}

              {type === "Custom furniture" && (
                <>
                  <div>
                    <label className={labelClass} htmlFor="c-pref">
                      Design preferences
                    </label>
                    <input
                      id="c-pref"
                      name="preferences"
                      className={fieldClass}
                      placeholder="Material, finish, style"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="c-dim">
                      Dimensions
                    </label>
                    <input
                      id="c-dim"
                      name="dimensions"
                      className={fieldClass}
                      placeholder="e.g. 2400 × 900 × 750 mm"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground sm:col-span-2">
                    Have reference images?{" "}
                    <a
                      href={waHref("Hi Sumit Decor, here are reference images for a custom piece.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-accent pb-0.5 text-foreground"
                    >
                      Send them over WhatsApp
                    </a>{" "}
                    and we'll match them to your enquiry.
                  </p>
                </>
              )}

              {type === "Interior design project" && (
                <>
                  <div>
                    <label className={labelClass} htmlFor="c-property">
                      Property type
                    </label>
                    <input
                      id="c-property"
                      name="propertyType"
                      className={fieldClass}
                      placeholder="Apartment, villa, office, retail"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="c-size">
                      Space size
                    </label>
                    <input
                      id="c-size"
                      name="spaceSize"
                      className={fieldClass}
                      placeholder="e.g. 1,850 sq ft"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor="c-budget">
                      Budget range (optional)
                    </label>
                    <input
                      id="c-budget"
                      name="budget"
                      className={fieldClass}
                      placeholder="e.g. ₹15 — 25 lakh"
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="c-message">
                  Anything else
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={3}
                  className={fieldClass}
                  placeholder="Drawings available, site status, target handover…"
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
                  <span>Send enquiry</span>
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
