import type { Metadata } from "next";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";

const title = "Pricing — Pay Only for the Modules You Use | Deetzo";
const description =
  "No fixed plans. Pick the modules your business needs, book a free demo, and get a quote tailored to your team size and workflow.";
const ogImageAlt = "Deetzo pricing — pay only for the modules you use";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    type: "website",
    siteName: "Deetzo",
    locale: "en_IN",
    url: "/pricing",
    title,
    description,
    images: [
      {
        url: "/og/pricing.png",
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
    images: [{ url: "/og/pricing.png", alt: ogImageAlt }],
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="page-structured-data" data={pageStructuredData["/pricing"]} />
      {children}
    </>
  );
}
