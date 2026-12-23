import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { NoticeBar } from "@/components/notice-bar";
import { SiteFooter } from "@/components/site-footer";
import { OrganizationJsonLd } from "@/components/json-ld";
import { ContactDrawerProvider } from "@/components/contact-drawer";
// Cookieloze statistieken van Vercel: geen consent-banner nodig en de
// privacyverklaring ("alleen functionele en analytische cookies") blijft kloppen.
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Merklettertype: Chakra Petch (technical sans, sluit aan op het woordmerk)
 * voor koppen, buttons, navigatie en labels. Lokaal gehost in app/fonts, dus
 * geen verzoek naar Google bij een bezoek. Bodytekst valt terug op Arial
 * (systeemfont) — zie globals.css.
 */
const chakraPetch = localFont({
  variable: "--font-chakra-petch",
  src: [
    { path: "./fonts/chakra-petch-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/chakra-petch-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/chakra-petch-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/chakra-petch-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Aannemer in Enschede & Twente`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    // Geen title/url hier: pagina's zonder eigen openGraph erven dit blok
    // volledig, en zouden anders sitewide dezelfde og:title/og:url tonen.
    type: "website",
    locale: site.locale,
    siteName: site.name,
    description: site.description,
    images: [
      {
        url: "/images/brand/hero.png",
        width: 1200,
        height: 630,
        alt: "MTB Bouw — aannemer in Twente",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${chakraPetch.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <OrganizationJsonLd />
        <ContactDrawerProvider>
          <SiteHeader />
          <NoticeBar />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ContactDrawerProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
