# Work Page — Projects + Manufacturing

A single `/work` page in the existing black / white / grey + #D30000 language, with the same serif headings, sans body, section rhythm and GSAP reveals used on Home, About and Services. All content static for now.

## Page flow

1. **Work hero** — dark band, eyebrow "Selected Work", headline about proof of craft, one line of intro, jump links to "Projects" and "Manufacturing".
2. **Filterable gallery** — filter row with two groups: Type (All / Residential / Commercial) and Style (Modern / Minimalist / Luxury / Classic). Filters are client-side; active pill uses the red accent. Grid re-flows with a soft fade/stagger when the filter changes, and shows a graceful "no projects match" state.
3. **Project cards** — photo, project title, short description, space type (e.g. 4BHK Apartment, Retail Showroom), and style tags. Hover: image scale + red underline, matching the homepage portfolio treatment. Clicking a card opens a lightweight detail overlay with the larger photo and full description (no separate route).
4. **Manufacturing overview** — capability statement plus a grid covering materials worked (plywood, veneer, solid wood, laminates, glass, metal, stone), techniques (CNC, edge banding, spray finishing, joinery, upholstery), and quality standards (moisture-tested cores, hardware grades, pre-dispatch QC).
5. **Process shots band** — raw material → machining → assembly → finishing → finished piece, using workshop imagery, presented as a captioned horizontal sequence.
6. **Material & finish swatch gallery** — visual swatch tiles grouped by family (Veneers, Laminates, Solid Surfaces, Metals, Fabrics) with names and short notes; hover reveals the finish label.
7. **Custom furniture capability** — bespoke design-to-manufacture explained in short numbered steps (measure, detail drawing, prototype, production, install) alongside an image.
8. **Bulk / trade capability** — B2B block: monthly production capacity, multi-site rollouts, trade pricing, delivery timelines, architect/contractor partnerships.
9. **Quote CTA** — flexible "Request a Quote" form with an enquiry type selector (Bulk order / Custom furniture / Interior project), name, phone, email, city, quantity or scope, and message; Zod-validated with the same success state as the existing forms. Beside it, a WhatsApp button styled for trade enquiries.

## Technical notes

- New route `src/routes/work.tsx` with its own title, description, og/twitter meta and `ItemList` JSON-LD for the projects.
- New components under `src/components/work/`: `WorkHero`, `ProjectGallery` (filter state + cards + overlay), `ManufacturingOverview`, `ProcessShots`, `SwatchGallery`, `CustomCapability`, `TradeCapability`, `QuoteRequest`.
- Project and swatch data live in `src/components/work/data.ts` so entries are easy to edit.
- Reuses the shared `Section`, eyebrow and heading primitives from `src/components/home/section.tsx`, `use-gsap-reveal`, and `WhatsAppIcon`.
- Existing images (`hero`, `project-1..4`, `workshop`, `service-commercial`) are reused; a small number of new images will be generated for process steps and swatch families so each tile is distinct.
- `SiteHeader` gets a "Work" link routing to `/work`; `SiteFooter` Explore column adds the same link. Homepage portfolio "View all" points to `/work`.
- Mobile: filter row scrolls horizontally, gallery is single column, swatches two-up, form fields full width.
