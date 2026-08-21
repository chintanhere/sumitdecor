# Contact Page

A dedicated `/contact` page built to convert — one flexible enquiry form plus every direct channel, styled with the existing black / white / grey + #D30000 system.

## Sections

1. **Contact hero** — dark band, "Let's talk" heading, one-line promise (reply within one working day), two CTAs: WhatsApp chat and jump-to-form.
2. **Channel cards** — phone, email, WhatsApp, studio address, each tappable (`tel:`, `mailto:`, `wa.me`, maps link).
3. **Enquiry form** — the main conversion block, with conditional fields:
   - Always: name, phone, email, city (default Bengaluru)
   - Type selector: Bulk Order / Custom Furniture / Interior Design Project
   - Bulk: product type, quantity, required timeline
   - Custom: design preferences, dimensions, plus a note to send reference photos over WhatsApp (no uploads for now)
   - Interior design: property type, space size, budget range (optional)
   - Free-text message, Zod validation, inline errors, success state
4. **Visit us** — embedded Google map for 9 Kalkere Main Rd, Horamavu Agara, Bengaluru 560113, alongside business hours (Mon–Sat 10:00–19:00, Sunday by appointment) and directions link.
5. **Follow / final CTA** — Instagram, Facebook, YouTube links plus a repeated prominent WhatsApp button.

## Details

- New route `src/routes/contact.tsx` with its own title/description/OG metadata and LocalBusiness JSON-LD (address, phone, opening hours, social profiles as `sameAs`).
- New components under `src/components/contact/`: `ContactHero`, `ContactChannels`, `EnquiryForm`, `VisitUs`, `SocialBand`.
- Reuses `Section`, `eyebrowClass`, `headingClass`, `bodyClass` primitives and the existing GSAP `data-reveal` scroll animations so spacing and typography match the other pages.
- Map embedded as a lazy-loaded iframe (no API key needed) framed in the same bordered style as other media.
- Header and footer get a "Contact" link to the new route; the homepage/services/work WhatsApp numbers stay as they are.
- Social URLs use Instagram, Facebook and YouTube — placeholder handles (`/sumitdecor`) until you send the exact profile links.
- Form is front-end only for now (validation + success message, no storage). If you later want enquiries saved and reference images uploaded, that needs Lovable Cloud.

## Mobile

Single-column stack, full-width tap targets, sticky floating WhatsApp button remains visible, map height reduced on small screens.
