import type { Metadata } from "next";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";

const title = "Features — CRM, Sales, Inventory, Projects & More | Deetzo";
const description =
  "Explore Deetzo's modules: CRM with lead scoring, GST invoicing, purchase approvals, live inventory, production control and quality, books and accounting, projects and tasks.";
const ogImageAlt = "Deetzo features — every module your business runs on";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    type: "website",
    siteName: "Deetzo",
    locale: "en_IN",
    url: "/features",
    title,
    description,
    images: [
      {
        url: "/og/features.png",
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
    images: [{ url: "/og/features.png", alt: ogImageAlt }],
  },
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="page-structured-data" data={pageStructuredData["/features"]} />
      {children}
    </>
  );
}
