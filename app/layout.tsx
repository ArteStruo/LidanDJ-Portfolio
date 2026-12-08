import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";

import { AppShell } from "@/components/AppShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, absoluteUrl, isProductionDeploy, site, socialList } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const TITLE = "DJ Lidan | Progressive House DJ & Producer in Colombo, Sri Lanka";

export const viewport: Viewport = {
  themeColor: "#0a0909",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | DJ Lidan",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  publisher: site.name,
  category: "Music",
  keywords: [
    "DJ Lidan",
    "Lidan",
    "Nadil Kottegoda",
    "progressive house DJ Sri Lanka",
    "Colombo DJ",
    "melodic house DJ",
    "hire a DJ in Sri Lanka",
    "DJ booking Colombo",
    "electronic music producer Sri Lanka",
  ],
  // No site-wide canonical: each page sets its own, so 404s and admin pages
  // never claim to be the home page.
  verification: {
    google: "BLZMGZuK9dHBORuKIHARth1kagN3PmHPaK-rtnKXblU",
  },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: TITLE,
    description: site.description,
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "DJ Lidan, progressive house DJ from Colombo, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: isProductionDeploy,
    follow: isProductionDeploy,
    googleBot: {
      index: isProductionDeploy,
      follow: isProductionDeploy,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// One connected graph: WebSite -> Person (the artist) <- booking Service.
// Pages add their own nodes (events, playlist, gallery) that reference #person.
const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": ["Person", "MusicGroup"],
      "@id": `${SITE_URL}/#person`,
      name: site.name,
      alternateName: site.alternateNames,
      url: SITE_URL,
      image: absoluteUrl("/images/gallery/Studio-3.jpeg"),
      description: site.description,
      genre: site.genres,
      jobTitle: "DJ and electronic music producer",
      nationality: { "@type": "Country", name: site.country },
      homeLocation: {
        "@type": "Place",
        name: `${site.city}, ${site.country}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.city,
          addressCountry: site.countryCode,
        },
      },
      knowsAbout: ["Progressive house", "Melodic house", "DJ performance", "Music production"],
      email: `mailto:${site.email}`,
      sameAs: socialList.map((s) => s.href),
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#booking`,
      name: "DJ Lidan bookings",
      serviceType: "DJ performance",
      url: absoluteUrl("/contact"),
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: { "@type": "Country", name: site.country },
      description:
        "Progressive and melodic house DJ sets for clubs, festivals, private events, weddings and corporate events across Sri Lanka and abroad.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrains.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-night text-ink">
        <JsonLd data={siteGraph} />
        <AppShell>{children}</AppShell>
        <Toaster theme="dark" position="top-right" richColors />
      </body>
    </html>
  );
}
