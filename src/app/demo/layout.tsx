import type { Metadata } from "next";

const title = "Deetzo ERP Product Tour — 35 Real Screens";
const description =
  "Click through 35 real Deetzo screens: CRM, GST invoicing, purchases, inventory, work orders, quality, books and tasks. No sign-up needed.";
const ogImageAlt = "See Deetzo in action — self-guided product tour";

/**
 * `demo/page.tsx` owns the `title` and `description` (page metadata wins over
 * layout metadata for the same key). This layout adds the share and canonical
 * metadata that the page does not declare, so the two merge rather than
 * conflict — keep the copy above in sync with the page if it changes.
 */
export const metadata: Metadata = {
  alternates: {
    canonical: "/demo",
  },
  openGraph: {
    type: "website",
    siteName: "Deetzo",
    locale: "en_IN",
    url: "/demo",
    title,
    description,
    images: [
      {
        url: "/og/demo.png",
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
    images: [{ url: "/og/demo.png", alt: ogImageAlt }],
  },
};

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
