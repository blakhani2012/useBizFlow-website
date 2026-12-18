import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
import Analytics from "@/components/Analytics";
import AttributionTracker from "@/components/AttributionTracker";
import { LocationPrompt } from "@/components/CountrySelect";
import JsonLd, { siteStructuredData } from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DirectContact } from "@/components/SiteContact";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for headings only. Geist stays on body and UI text.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const title = "Deetzo — ERP Software for Growing Indian Businesses";
const description =
  "CRM, inventory, sales, purchases, production, books and tasks in one platform. Built for growing businesses in India.";
const ogImageAlt = "Deetzo — all-in-one software for how your business runs";

export const metadata: Metadata = {
  // Every relative URL below (canonicals, OG images) resolves against this.
  metadataBase: new URL("https://deetzo.com"),
  title: {
    default: title,
    template: "%s",
  },
  description,
  applicationName: "Deetzo",
  keywords: [
    "ERP",
    "CRM",
    "inventory management",
    "sales management",
    "GST invoice",
    "business management",
    "SaaS",
    "India",
  ],
  authors: [{ name: "Finscape Innovation", url: "https://deetzo.com" }],
  creator: "Finscape Innovation",
  publisher: "Finscape Innovation",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Deetzo",
    locale: "en_IN",
    url: "/",
    title,
    description,
    images: [
      {
        url: "/og/home.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/og/home.png", alt: ogImageAlt }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/*
          First focusable element on every page so keyboard and screen-reader
          users can jump past the nav. Hidden until it receives focus.
        */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <JsonLd id="site-structured-data" data={siteStructuredData} />
        <Analytics />
        <AttributionTracker />
        <LocationPrompt />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
        <DirectContact />
      </body>
    </html>
  );
}
