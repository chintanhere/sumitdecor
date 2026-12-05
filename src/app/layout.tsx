import type { Metadata } from "next";
import "@/styles.css";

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
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
