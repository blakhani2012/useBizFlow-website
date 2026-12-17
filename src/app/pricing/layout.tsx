import type { Metadata } from "next";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";

const title = "Pricing — Basic, Pro and Business Plans | Deetzo";
const description =
  "Basic is ₹2,500 a month for up to 10 users and Pro is ₹9,800 for up to 50. Add modules as you grow, or ask about Business. Prices exclude GST.";
const ogImageAlt = "Deetzo pricing — Basic, Pro and Business plans";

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
