# About Page — Sumit Decor

A dedicated `/about` page that humanises the brand: founder story, philosophy, values, team, milestones and a closing consultation CTA. Same black / white / grey system with #D30000 accents, serif headings, GSAP scroll reveals — reusing the existing `Section`, `SectionHeader` and reveal primitives so it feels continuous with the homepage.

## Page structure

1. **Header + page hero** — the existing site header on a dark band. Eyebrow "About Sumit Decor", serif headline ("Built by people who make what they draw."), one supporting line, thin red rule.
2. **Founder / origin story** — two columns: workshop image on one side, narrative on the other — why Sumit Decor started, the frustration with split design-and-execution vendors, and the decision to bring manufacturing in-house. Signed off with founder name and role.
3. **Philosophy & values** — three or four value cards with large red numerals: Uncompromised quality, Personalised design, Seamless single-team execution, Delivered on schedule.
4. **Team** — grid of roles (designers, 3D visualisers, craftsmen, project managers) with short descriptions and a count per discipline. Uses existing photography; no invented headshots.
5. **Milestones timeline** — vertical hairline timeline: founding year, first commercial fit-out, in-house manufacturing unit opens, projects/sq-ft milestones, recent notable work.
6. **Workshop / at-work strip** — full-width image band from the existing library with a short caption on craft and quality control.
7. **CTA band** — dark section: "Meet us — book a consultation." with a primary link to the homepage consultation form and the WhatsApp CTA alongside.
8. **Footer** — existing `SiteFooter`, plus the floating WhatsApp button on mobile.

## Content notes

Story, values, team counts and milestone years will be written as credible placeholder copy in your brand voice. Send me the real founding year, founder name and any awards and I'll swap the exact facts in.

## Technical notes

- New route `src/routes/about.tsx` with its own `head()` (title, description, og:title, og:description, og:type, twitter:card) and a single H1.
- Sections composed in `src/components/about/` (Story, Values, Team, Timeline, WorkshopBand, AboutCta), built on the shared `Section` / `SectionHeader` primitives and `data-reveal` attributes.
- Header nav "About" changes from the `#process` anchor to a router `<Link to="/about">`; the mobile overlay link updates too. All other nav items stay as homepage anchors that route back to `/` when clicked from About.
- Images reused from `src/assets/` (workshop, project shots) with descriptive alt text and lazy loading.
- No backend — nothing new is stored.
