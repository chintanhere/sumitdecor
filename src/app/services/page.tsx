import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { FloatingWhatsApp } from "@/components/home/FloatingWhatsApp";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceCategories } from "@/components/services/ServiceCategories";
import { Included } from "@/components/services/Included";
import { ProcessDetail } from "@/components/services/ProcessDetail";
import { StyleTeaser } from "@/components/services/StyleTeaser";
import { Faq } from "@/components/services/Faq";
import { faqs } from "@/components/services/data";
import { QuoteCta } from "@/components/services/QuoteCta";

const title = "Services — Sumit Decor | Residential, Commercial & Turnkey Interiors";
const description =
  "Residential, commercial and turnkey interior services in Bengaluru: design consultation, 3D visualisation, material selection, in-house manufacturing, execution and handover.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title,
    description,
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Interior design, manufacturing and turnkey execution",
  provider: {
    "@type": "LocalBusiness",
    name: "Sumit Decor",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9, Kalkere Main Rd, Banjara Layout, Horamavu Agara",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560113",
      addressCountry: "IN",
    },
  },
  areaServed: "Bengaluru, Karnataka",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior services",
    itemListElement: [
      "Residential Interiors",
      "Commercial Interiors",
      "Turnkey & Manufacturing",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />
      <main>
        <ServicesHero />
        <ServiceCategories />
        <Included />
        <ProcessDetail />
        <StyleTeaser />
        <Faq />
        <QuoteCta />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
