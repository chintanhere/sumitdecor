# Services Page

A dedicated `/services` page that explains the offering to both homeowners (B2C) and businesses (B2B), in the same editorial black / white / grey language with #D30000 accents used on the site today.

## Page structure

1. **Hero** — dark band, eyebrow "Services", serif headline ("Interiors designed, made and installed by one team."), one supporting line, and two CTAs: "Book a Consultation" (WhatsApp) and "Request a Quote" (scrolls to the form).
2. **Service categories** — three cards, each with an image, a short positioning line, and a bullet list of typical scope:
   - Residential Interiors (homes, apartments, villas — B2C)
   - Commercial Interiors (retail, offices, hospitality — B2B)
   - Turnkey & Manufacturing (full-scope contracts, modular units, loose furniture, bulk fit-outs)
3. **What's included** — a five-item scope grid: design consultation, 3D visualisation, material selection, in-house manufacturing & execution, handover with warranty. Framed as "every engagement includes", so scope is unambiguous.
4. **Detailed process** — expanded version of the homepage rail: the same five stages, but each with what we do, what the client gets (deliverables), and a typical duration.
5. **Style teaser by category** — a compact image row of Modern, Minimalist, Luxury and Contemporary Indian aesthetics, each linking to the homepage portfolio section.
6. **FAQ** — six accordion items: typical timelines, what drives cost, how the consultation works, whether design-only is possible, warranty and after-care, working outside Bengaluru.
7. **Quote CTA band** — "Request a Quote": a short form (name, phone, email, project type, city, approximate area, budget band, brief) with client-side validation and a success state, plus a secondary WhatsApp button for people who'd rather chat.

## Navigation

The header's "Services" link currently points to the homepage `#credentials` anchor — it will point to `/services` instead (desktop and mobile menus). The footer gets a link to the page too.

## Technical notes

- New route `src/routes/services.tsx` with its own `head()`: unique title, description, og:title/og:description, og:type, canonical `/services`, plus `Service` / `FAQPage` JSON-LD.
- Sections as components under `src/components/services/`, reusing `Section`, `SectionHeader` and the shared typography primitives from `src/components/home/section.tsx`, so spacing and type scale match the rest of the site.
- Reuses the existing GSAP scroll-reveal hook (`data-reveal` / `data-reveal-group`) and the existing `WhatsAppIcon`.
- Imagery reuses the existing project and workshop assets; two or three new category images generated if the current set doesn't cover retail/office well.
- The quote form validates and confirms locally, same as the homepage consultation form — nothing is stored yet. Say the word and I'll add Lovable Cloud so quote requests are saved and emailed to you.
