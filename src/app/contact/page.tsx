import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { FloatingWhatsApp } from "@/components/home/FloatingWhatsApp";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { VisitUs } from "@/components/contact/VisitUs";
import { SocialBand } from "@/components/contact/SocialBand";
import { addressLines, email, phoneDisplay, socials } from "@/components/contact/data";

const title = "Contact Sumit Decor — Bengaluru Interiors & Manufacturing";
const description =
  "Talk to Sumit Decor in Bengaluru: WhatsApp, phone, email or one flexible enquiry form for bulk orders, custom furniture and full interior projects.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title,
    description,
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Sumit Decor",
  description,
  telephone: phoneDisplay,
  email,
  address: {
    "@type": "PostalAddress",
    streetAddress: addressLines[0],
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560113",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "17:00",
    },
  ],
  sameAs: socials.map((s) => s.href),
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <SiteHeader />
      <main>
        <ContactHero />
        <ContactChannels />
        <EnquiryForm />
        <VisitUs />
        <SocialBand />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
