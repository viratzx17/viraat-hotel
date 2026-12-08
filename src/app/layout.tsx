import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/constants";
import { getSiteSettings } from "@/lib/data";
import { getSafeSiteUrl } from "@/lib/utils";
import { PublicShell } from "@/components/layout/PublicShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = getSafeSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VIRAAT HOTEL & RESTAURANT | Luxury Hotel, Resort & Event Venue in Fatehpur",
    template: "%s | VIRAAT HOTEL & RESTAURANT, Fatehpur",
  },
  description:
    "Experience royal Indian hospitality at VIRAAT HOTEL & RESTAURANT on GT Road, Chitaura, near Medical College, Fatehpur, Uttar Pradesh. Book rooms, swimming pool sessions, weddings, engagements, birthday parties, and grand celebrations.",
  keywords: [
    "VIRAAT Hotel & Restaurant Fatehpur",
    "Hotel in Fatehpur",
    "Resort in Fatehpur",
    "Wedding venue in Fatehpur",
    "Birthday party venue in Fatehpur",
    "Swimming pool booking in Fatehpur",
    "GT Road Chitaura hotel Fatehpur",
    "Hotel near Medical College Fatehpur",
    "Banquet and event venue Fatehpur UP",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    title: "VIRAAT HOTEL & RESTAURANT | Fatehpur, Uttar Pradesh",
    description:
      "Where Royal Hospitality Meets Timeless Celebrations. Rooms, swimming pool reservations, weddings, and private celebrations on GT Road, Chitaura, Fatehpur.",
    images: [
      {
        url: "/images/hero-palace.jpg",
        width: 1280,
        height: 720,
        alt: "VIRAAT HOTEL & RESTAURANT — Royal Indian Luxury Hospitality in Fatehpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VIRAAT HOTEL & RESTAURANT | Fatehpur",
    description:
      "Rooms, resort swimming pool booking, wedding ceremonies, and celebrations at GT Road, Chitaura, Fatehpur.",
    images: ["/images/hero-palace.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1C050B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const settings = getSiteSettings();

  // Verified LocalBusiness / Hotel JSON-LD structured data ONLY (no fabricated ratings/prices)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: settings?.brandName || BRAND.name,
    description:
      "Hospitality destination for room stays, swimming pool reservations, weddings, engagements, birthday parties, and family celebrations in Fatehpur, Uttar Pradesh, India.",
    url: siteUrl,
    telephone: [
      settings?.phonePrimary || "+91 9935209000",
      settings?.phoneSecondary || "+91 9140737517",
      settings?.phoneTertiary || "+91 7652056454",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "GT Road, Chitaura, Near Medical College",
      addressLocality: "Fatehpur",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    hasMap: settings?.mapsLinkUrl || BRAND.mapsLinkUrl,
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#FAF6F0] text-[#1C1416] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <PublicShell settings={settings}>{children}</PublicShell>
      </body>
    </html>
  );
}
