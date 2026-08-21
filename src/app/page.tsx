import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Portfolio } from "@/components/home/Portfolio";
import { Process } from "@/components/home/Process";
import { SocialProof } from "@/components/home/SocialProof";
import { ConsultForm } from "@/components/home/ConsultForm";
import { FinalCta } from "@/components/home/FinalCta";
import { FloatingWhatsApp } from "@/components/home/FloatingWhatsApp";
import { SiteFooter } from "@/components/home/SiteFooter";

export const metadata: Metadata = {
  title: "Sumit Decor — Luxury Interior Design & Manufacturing",
  description:
    "Turnkey luxury interiors for homes, retail and workplaces. Designed, manufactured in-house and executed on schedule. Design. Execute. Deliver.",
  openGraph: {
    title: "Sumit Decor — Luxury Interior Design & Manufacturing",
    description:
      "Turnkey luxury interiors for homes, retail and workplaces. Designed, manufactured in-house and executed on schedule. Design. Execute. Deliver.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function HomePage() {
  return (
    <div className="bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <Portfolio />
        <Process />
        <SocialProof />
        <ConsultForm />
        <FinalCta />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}
