import type { Metadata } from "next";
import { Cormorant_Garamond, Work_Sans } from "next/font/google";
import "@/styles.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sumit Decor — Luxury Interior Design & Manufacturing",
  description:
    "Turnkey luxury interiors designed, manufactured and executed in-house by Sumit Decor.",
  authors: [{ name: "Sumit Decor" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Sumit Decor — Luxury Interior Design & Manufacturing",
    description:
      "Turnkey luxury interiors designed, manufactured and executed in-house by Sumit Decor.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${workSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
