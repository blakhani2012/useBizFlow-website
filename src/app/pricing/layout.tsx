import type { Metadata } from "next";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";
import {
  pricingPageDescription as description,
  pricingPageTitle as title,
} from "@/lib/pricing";

const ogImageAlt = "Deetzo pricing — Basic, Pro and Customize plans";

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
