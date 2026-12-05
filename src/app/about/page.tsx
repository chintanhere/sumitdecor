import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/SiteFooter";
import { FloatingWhatsApp } from "@/components/home/FloatingWhatsApp";
import { AboutHero } from "@/components/about/AboutHero";
import { Story } from "@/components/about/Story";
import { Values } from "@/components/about/Values";
import { Team } from "@/components/about/Team";
import { Leadership } from "@/components/about/Leadership";
import { WorkshopBand } from "@/components/about/WorkshopBand";

export const metadata: Metadata = {
  title: "About — Sumit Decor | Interior Design & In-house Manufacturing",
  description:
    "The story behind Sumit Decor: a Bengaluru design studio with its own manufacturing unit, built so design, joinery and site execution answer to one team.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — Sumit Decor | Interior Design & In-house Manufacturing",
    description:
      "The story behind Sumit Decor: a Bengaluru design studio with its own manufacturing unit, built so design, joinery and site execution answer to one team.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <SiteHeader />
      <main>
        <AboutHero />
        <Story />
        <Values />
        <Leadership />
        <Team />
        <WorkshopBand />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
