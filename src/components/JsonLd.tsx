/**
 * schema.org structured data (JSON-LD).
 *
 * Rendered as a plain <script type="application/ld+json"> so it is present in
 * the prerendered HTML of every route — crawlers never execute our JS bundle.
 *
 * Sitewide graph lives in the root layout. Each route adds one extra block
 * from `pageStructuredData` so search engines can tell pages apart.
 */

import { addOnPlans, formatRupees, priceSummary } from "@/lib/pricing";
import { PHONE_E164, socialLinks } from "@/lib/social";

const SITE_URL = "https://deetzo.com";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const BRAND_ID = `${SITE_URL}/#brand`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;
const LOGO_ID = `${SITE_URL}/#logo`;

const hoursAvailable = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  opens: "10:00",
  closes: "19:00",
};

type JsonLdProps = {
  id: string;
  data: Record<string, unknown>;
};

export default function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      // JSON.stringify output is escaped so a "</script>" sequence in any value
      // cannot break out of the tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Site-wide graph: the company (Finscape Innovation), the Deetzo brand,
 * the website, and the product.
 */
export const siteStructuredData: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Finscape Innovation",
      legalName: "Finscape Innovation",
      alternateName: "Deetzo",
      url: SITE_URL,
      email: "support@deetzo.com",
      telephone: PHONE_E164,
      description:
        "Finscape Innovation builds Deetzo, an all-in-one business management platform for manufacturers, traders and service businesses.",
      logo: {
        "@type": "ImageObject",
        "@id": LOGO_ID,
        url: `${SITE_URL}/logo-light.png`,
        contentUrl: `${SITE_URL}/logo-light.png`,
        width: 499,
        height: 180,
        caption: "Deetzo",
      },
      image: { "@id": LOGO_ID },
      brand: { "@id": BRAND_ID },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      sameAs: socialLinks.map((link) => link.href),
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: PHONE_E164,
          email: "support@deetzo.com",
          url: `${SITE_URL}/contact`,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
          hoursAvailable,
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "support@deetzo.com",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
          hoursAvailable,
        },
      ],
    },
    {
      "@type": "Brand",
      "@id": BRAND_ID,
      name: "Deetzo",
      url: SITE_URL,
      logo: { "@id": LOGO_ID },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Deetzo",
      inLanguage: "en-IN",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": SOFTWARE_ID,
      name: "Deetzo",
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "ERP and CRM",
      operatingSystem: "Web, Android, iOS",
      inLanguage: "en-IN",
      description:
        "Deetzo is an all-in-one business management platform — CRM, sales and GST invoicing, purchases, live inventory, production control and quality, books and accounting, and tasks — for growing businesses in India.",
      featureList: [
        "CRM with lead scoring and follow-ups",
        "Sales orders, quotations and GST invoicing",
        "Purchase requests, approvals and vendor bills",
        "Live inventory and stock control",
        "Production control and quality management",
        "Books and accounting",
        "Projects and task boards",
      ],
      screenshot: {
        "@type": "ImageObject",
        url: `${SITE_URL}/screenshots/capture-v3/crm-hero.webp`,
        width: 1797,
        height: 874,
        caption: "Deetzo CRM dashboard with the pipeline and today's follow-ups",
      },
      offers: Object.values(addOnPlans).map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} plan`,
        description: `Up to ${plan.users} users, billed monthly`,
        url: `${SITE_URL}/pricing`,
        price: plan.monthly,
        priceCurrency: "INR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: plan.monthly,
          priceCurrency: "INR",
          // UN/CEFACT code for a month.
          unitCode: "MON",
          valueAddedTaxIncluded: false,
        },
      })),
      softwareHelp: {
        "@type": "CreativeWork",
        url: `${SITE_URL}/features`,
      },
      brand: { "@id": BRAND_ID },
      publisher: { "@id": ORGANIZATION_ID },
      provider: { "@id": ORGANIZATION_ID },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
  ],
};

type PageSchema = {
  type: "WebPage" | "AboutPage" | "ContactPage";
  path: string;
  name: string;
  description: string;
  about: "software" | "organization";
  image?: { url: string; width: number; height: number };
  crumb?: string;
  mainEntity?: boolean;
};

function pageGraph(page: PageSchema): Record<string, unknown> {
  const url = page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`;
  const pageId = page.path === "/" ? `${SITE_URL}#webpage` : `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;

  const webpage: Record<string, unknown> = {
    "@type": page.type,
    "@id": pageId,
    url,
    name: page.name,
    description: page.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: {
      "@id": page.about === "software" ? SOFTWARE_ID : ORGANIZATION_ID,
    },
    publisher: { "@id": ORGANIZATION_ID },
  };

  if (page.image) {
    webpage.primaryImageOfPage = {
      "@type": "ImageObject",
      url: `${SITE_URL}${page.image.url}`,
      width: page.image.width,
      height: page.image.height,
    };
  }

  if (page.mainEntity) {
    webpage.mainEntity = { "@id": ORGANIZATION_ID };
  }

  const graph: Record<string, unknown>[] = [webpage];

  if (page.crumb) {
    webpage.breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.crumb,
          item: url,
        },
      ],
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Per-route WebPage (or subtype) plus BreadcrumbList on inner pages. */
export const pageStructuredData: Record<string, Record<string, unknown>> = {
  "/": pageGraph({
    type: "WebPage",
    path: "/",
    name: "Deetzo — ERP Software for Growing Indian Businesses",
    description:
      "CRM, inventory, sales, purchases, production, books and tasks in one platform. Built for growing businesses in India.",
    about: "software",
    image: { url: "/og/home.png", width: 1200, height: 630 },
  }),
  "/features": pageGraph({
    type: "WebPage",
    path: "/features",
    name: "ERP Features — CRM, GST Invoicing, Inventory & More | Deetzo",
    description:
      "See the Deetzo ERP modules on real product screens: CRM, GST invoicing, purchases, inventory, production and quality, books, projects and tasks.",
    about: "software",
    image: { url: "/og/features.png", width: 1200, height: 630 },
    crumb: "Features",
  }),
  "/demo": pageGraph({
    type: "WebPage",
    path: "/demo",
    name: "Deetzo ERP Product Tour — 35 Real Screens",
    description:
      "Click through 35 real Deetzo screens: CRM, GST invoicing, purchases, inventory, work orders, quality, books and tasks. No sign-up needed.",
    about: "software",
    image: { url: "/og/demo.png", width: 1200, height: 630 },
    crumb: "Product Tour",
  }),
  "/pricing": pageGraph({
    type: "WebPage",
    path: "/pricing",
    name: "Pricing — Basic, Pro and Business Plans | Deetzo",
    description:
      "Basic is ₹2,500 a month for up to 10 users and Pro is ₹9,800 for up to 50. Add modules as you grow, or ask about Business. Prices exclude GST.",
    about: "software",
    image: { url: "/og/pricing.png", width: 1200, height: 630 },
    crumb: "Pricing",
  }),
  "/manufacturing-erp": pageGraph({
    type: "WebPage",
    path: "/manufacturing-erp",
    name: "Manufacturing ERP Software for Indian Factories | Deetzo",
    description: `Manufacturing ERP for small and mid-sized Indian factories: BOMs, work orders, job work, quality checks and GST invoicing. From ${formatRupees(
      priceSummary("basic", ["manufacturing"], "month").subtotal
    )} a month + GST.`,
    about: "software",
    image: { url: "/og/manufacturing-erp.png", width: 1200, height: 630 },
    crumb: "Manufacturing ERP",
  }),
  "/trading-erp": pageGraph({
    type: "WebPage",
    path: "/trading-erp",
    name: "Trading ERP Software for Wholesalers & Distributors | Deetzo",
    description: `Trading ERP for Indian wholesalers, distributors and importers: stock, purchases, GST invoices, e-way bills and landed cost. From ${formatRupees(
      priceSummary("basic", [], "month").subtotal
    )} a month + GST.`,
    about: "software",
    image: { url: "/og/trading-erp.png", width: 1200, height: 630 },
    crumb: "Trading ERP",
  }),
  "/services-erp": pageGraph({
    type: "WebPage",
    path: "/services-erp",
    name: "ERP Software for Service Companies in India | Deetzo",
    description: `ERP for Indian service companies: quotations, projects, timesheets, support requests, GST invoices and repeat AMC billing. From ${formatRupees(
      priceSummary("basic", ["crm", "projects"], "month").subtotal
    )} a month + GST.`,
    about: "software",
    image: { url: "/og/services-erp.png", width: 1200, height: 630 },
    crumb: "Services ERP",
  }),
  "/about": pageGraph({
    type: "AboutPage",
    path: "/about",
    name: "About Deetzo — Built by Finscape Innovation",
    description:
      "Why we built an all-in-one business management platform for growing Indian businesses, and the team behind Deetzo.",
    about: "organization",
    image: { url: "/og/about.png", width: 1200, height: 630 },
    crumb: "About",
  }),
  "/contact": pageGraph({
    type: "ContactPage",
    path: "/contact",
    name: "Book a Free Demo — Contact Deetzo",
    description:
      "Book a free 30-minute demo, ask about modules and pricing, or get support. We respond within one business day.",
    about: "organization",
    image: { url: "/og/contact.png", width: 1200, height: 630 },
    crumb: "Contact",
    mainEntity: true,
  }),
  "/privacy": pageGraph({
    type: "WebPage",
    path: "/privacy",
    name: "Privacy Policy | Deetzo",
    description:
      "How Deetzo collects, uses, and protects your information — covering the website, demo requests, and the Deetzo application.",
    about: "organization",
    crumb: "Privacy Policy",
  }),
  "/terms": pageGraph({
    type: "WebPage",
    path: "/terms",
    name: "Terms of Service | Deetzo",
    description:
      "The terms that govern your use of the Deetzo website and the Deetzo business management platform.",
    about: "organization",
    crumb: "Terms of Service",
  }),
};
