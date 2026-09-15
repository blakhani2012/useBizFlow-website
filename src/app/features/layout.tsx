import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features — CRM, Sales, Inventory, Projects & More | Deetzo",
  description:
    "Explore Deetzo's modules: CRM with lead scoring, GST invoicing, purchase approvals, live inventory, production control and quality, books and accounting, projects and tasks.",
};

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
