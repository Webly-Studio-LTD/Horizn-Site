import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import Logo from "@/components/Logo";
import { APP_STORE_URL } from "@/lib/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const BASE_URL = "https://www.horizn-app.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Horizn",
      url: BASE_URL,
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@horizn.app",
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Horizn",
      description: "Open-World Driving. In Real Life.",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "MobileApplication",
      "@id": `${BASE_URL}/#app`,
      name: "Horizn",
      description:
        "Earn points for every mile. Discover new locations. Compete with friends. Horizn turns every drive into an adventure.",
      applicationCategory: "SportsApplication",
      operatingSystem: "iOS",
      downloadUrl: APP_STORE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "GBP",
        availability: "https://schema.org/InStock",
      },
      publisher: { "@id": `${BASE_URL}/#organization` },
      featureList: [
        "Live map with real-time friend locations",
        "Weekly driving challenges",
        "Global and friends leaderboards",
        "Driving clubs",
        "XP and achievement system",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Horizn — Open-World Driving. In Real Life.",
  description:
    "Earn points for every mile. Discover new places. Compete with friends and clubs. Horizn turns every drive into an open-world adventure. Now on iOS.",
  applicationName: "Horizn",
  authors: [{ name: "Horizn", url: BASE_URL }],
  creator: "Horizn",
  publisher: "Horizn",
  category: "sports",
  keywords: [
    "Horizn",
    "driving app",
    "gamified driving",
    "open-world driving",
    "real life driving game",
    "iOS driving app",
    "Android driving app",
    "driving challenges",
    "driving leaderboards",
    "car app",
    "driving tracker",
    "driving game real life",
    "earn points driving",
    "car club app",
    "driving community",
    "road trip app",
    "miles tracker",
    "driver rewards app",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Horizn — Open-World Driving. In Real Life.",
    description:
      "Earn points for every mile. Discover new places. Compete with friends and clubs. Now on iOS.",
    url: BASE_URL,
    siteName: "Horizn",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Horizn — Open-World Driving. In Real Life.",
    description: "Every drive becomes an adventure. Now on iOS.",
    site: "@horiznapp",
    creator: "@horiznapp",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="splash" aria-hidden>
          <Logo variant="icon" size={72} className="drop-shadow-[0_8px_30px_rgba(255,107,0,0.45)]" />
          <span className="splash-mark">
            HORIZN<span className="dot">.</span>
          </span>
          <span className="splash-bar" />
        </div>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
