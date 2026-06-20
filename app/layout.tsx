import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
});

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shaylabs.com"),
  title: {
    default: "Shay Labs Beauty Brand Accelerator — Turn Your Idea Into a Manufacturer-Ready Launch Plan",
    template: "%s — Shay Labs",
  },
  description:
    "Shay Labs helps early-stage beauty founders refine their product concept, prepare for formulation, connect with trusted suppliers, and build a realistic path toward production and launch.",
  openGraph: {
    title: "Shay Labs Beauty Brand Accelerator",
    description:
      "Turn your beauty product idea into a manufacturer-ready launch plan in 12 weeks. Operator-led, application-based.",
    siteName: "Shay Labs",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
