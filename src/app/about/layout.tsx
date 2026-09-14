import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Deetzo — Built by Finscape Innovation",
  description:
    "Why we built an all-in-one business management platform for growing Indian businesses, and the team behind Deetzo.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
