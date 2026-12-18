import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found — Deetzo",
  description:
    "This page is not on Deetzo. Head home, or open the product tour.",
  robots: {
    index: false,
    follow: true,
  },
};

const links = [
  { name: "Features", href: "/features" },
  { name: "Product Tour", href: "/demo" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-28 lg:px-8 text-center">
        <p className="font-display text-7xl sm:text-8xl lg:text-9xl font-bold text-primary leading-none tracking-tight">
          404
        </p>
        <h1 className="mt-5 text-lg sm:text-xl font-semibold text-foreground">
          This page isn&apos;t here
        </h1>
        <p className="mt-6 text-lg text-muted leading-relaxed">
          The link may be old, or the address may be mistyped. The rest of
          Deetzo is still where you left it.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
          >
            Go to the homepage
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-foreground hover:bg-surface transition-colors"
          >
            See the product tour
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-muted hover:text-foreground transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
