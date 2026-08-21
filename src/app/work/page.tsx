import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { FloatingWhatsApp } from "@/components/home/FloatingWhatsApp";
import { WorkHero } from "@/components/work/WorkHero";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { ManufacturingOverview } from "@/components/work/ManufacturingOverview";
import { ProcessShots } from "@/components/work/ProcessShots";
import { CustomCapability } from "@/components/work/CustomCapability";
import { TradeCapability } from "@/components/work/TradeCapability";
import { QuoteRequest } from "@/components/work/QuoteRequest";
import { projects } from "@/components/work/data";

const title = "Work & Manufacturing — Sumit Decor | Interiors Built In-House";
const description =
  "Residential and commercial interior projects by Sumit Decor, plus our Bengaluru manufacturing capability: materials, finishes, bespoke furniture and bulk trade orders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title,
    description,
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const workJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sumit Decor selected projects",
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    description: p.short,
  })),
};

export default function WorkPage() {
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      <SiteHeader />
      <main>
        <WorkHero />
        <ProjectGallery />
        <ManufacturingOverview />
        <ProcessShots />
        <CustomCapability />
        <TradeCapability />
        <QuoteRequest />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
