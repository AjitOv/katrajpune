import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/react"
import FloatingWhatsAppButton from "@/components/support/FloatingWhatsAppButton"
import "./tailwind.css"
import SiteHeader from "@/components/navigation/SiteHeader"
import SiteFooter from "@/components/navigation/SiteFooter"
import { jsonLd } from "@/lib/seo"

export const viewport: Viewport = {
  themeColor: "#FF7A00",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  metadataBase: new URL("https://katrajpune.com"),
  title: {
    default: "KatrajPune — Local Business Directory and Map for Katraj, Pune",
    template: "%s | KatrajPune",
  },
  description:
    "Search local listings by category or neighbourhood, explore the map, and read practical guides to Katraj, Pune.",
  keywords: [
    "Katraj Pune",
    "Katraj business directory",
    "Katraj map",
    "Bharati Vidyapeeth shops",
    "restaurants in Katraj",
    "hospitals in Katraj",
    "schools in Katraj",
    "Katraj Kondhwa road",
    "Katraj Chowk",
    "Pune 411046 businesses",
    "local services Katraj",
    "hyperlocal Pune",
  ],
  authors: [{ name: "KatrajPune", url: "https://katrajpune.com" }],
  creator: "KatrajPune",
  publisher: "KatrajPune",
  category: "Hyperlocal Business Directory & Map",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: "KatrajPune — Katraj Business Directory & Map",
    description:
      "Find groceries, restaurants, healthcare, schools, and essential services in Katraj, Pune on an interactive map and directory grid.",
    type: "website",
    url: "https://katrajpune.com",
    siteName: "KatrajPune",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "KatrajPune — Katraj Business Directory & Interactive Map",
    description: "Find local listings and practical neighbourhood guides in Katraj, Pune.",
  },
  alternates: {
    canonical: "https://katrajpune.com",
  },
  other: {
    // Geographic Search Engine Optimization (GEO) Tags
    "geo.region": "IN-MH",
    "geo.placename": "Katraj, Pune, Maharashtra, India",
    "geo.position": "18.452936;73.855301",
    ICBM: "18.452936, 73.855301",
    "DC.title": "KatrajPune Hyperlocal Directory",
    "DC.coverage": "Katraj, Pune, Maharashtra 411046, India",
    "DC.subject": "Local businesses, restaurants, doctors, hospitals, schools, shops in Katraj Pune",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Global JSON-LD Schema (WebSite + Organization + Place for AEO & GEO)
  const websiteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://katrajpune.com/#website",
        url: "https://katrajpune.com",
        name: "KatrajPune",
        description:
          "Hyperlocal business directory and interactive map for Katraj, Pune, Maharashtra 411046.",
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://katrajpune.com/directory?search={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://katrajpune.com/#organization",
        name: "KatrajPune",
        url: "https://katrajpune.com",
        logo: "https://katrajpune.com/icon-512.png",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Katraj",
          addressRegion: "Maharashtra",
          postalCode: "411046",
          addressCountry: "IN",
        },
      },
      {
        "@type": "Place",
        "@id": "https://katrajpune.com/#place",
        name: "Katraj, Pune",
        description: "A prominent suburb and educational-commercial hub in southern Pune, Maharashtra.",
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.452936,
          longitude: 73.855301,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Katraj",
          addressRegion: "Maharashtra",
          postalCode: "411046",
          addressCountry: "IN",
        },
        containedInPlace: {
          "@type": "City",
          name: "Pune",
        },
      },
    ],
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="author" href="/humans.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(websiteSchema) }}
        />
        <meta name="google-adsense-account" content="ca-pub-9730255492246554" />
      </head>
      <body
        className="antialiased min-h-screen flex flex-col"
        style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          backgroundColor: "#F7F9FC",
          color: "#10243A",
        }}
      >
        <SiteHeader />
        <div className="flex-1 flex flex-col relative w-full">
          {children}
        </div>
        <SiteFooter />
        <FloatingWhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
