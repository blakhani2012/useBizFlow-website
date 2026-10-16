import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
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

const description =
  "CRM, inventory, sales, purchases, production, books and tasks in one platform. Built for growing businesses in India.";

export const metadata: Metadata = {
  metadataBase: new URL("https://deetzo.com"),
  title: {
    default: "Deetzo — All-in-One Business Management Platform",
    template: "%s",
  },
  description,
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Deetzo",
    images: [
      {
        url: "/screenshots/capture-v3/crm-hero.webp",
        width: 1797,
        height: 874,
        alt: "Deetzo CRM dashboard with the pipeline and today's follow-ups",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/screenshots/capture-v3/crm-hero.webp"],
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
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <DirectContact />
      </body>
    </html>
  );
}
