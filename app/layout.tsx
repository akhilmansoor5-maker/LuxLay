import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site, whatsappHref } from "@/lib/content";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "LUXLAY — Tile adhesives, waterproofing and construction chemicals",
    template: "%s · LUXLAY",
  },
  description:
    "LUXLAY supplies tile adhesives, waterproofing and construction chemicals across Kerala, and guides the system before the first tile is laid. Warehouses in Manjeri, Kottakkal and Calicut.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "LUXLAY",
    email: site.email,
    telephone: "+918921581057",
    areaServed: "Kerala",
    description:
      "Tile adhesives, waterproofing and construction chemicals, with technical guidance and site support.",
  };

  return (
    <html lang="en" className={grotesk.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sand focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <a
          href={whatsappHref("Hello LUXLAY, I would like to talk about a project.")}
          className="fixed bottom-5 right-5 z-40 hidden min-h-11 items-center rounded-full bg-sand px-5 text-sm font-semibold text-ink shadow-lg hover:bg-paper lg:inline-flex"
        >
          WhatsApp
        </a>
      </body>
    </html>
  );
}
