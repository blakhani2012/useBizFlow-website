"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import CountrySelect from "@/components/CountrySelect";

const navigation = [
  { name: "Features", href: "/features" },
  { name: "Product Tour", href: "/demo" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8" aria-label="Global">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center">
            <img
              src="/deetzo_wordmark_navy.svg"
              alt="Deetzo"
              width={666}
              height={200}
              className="h-9 w-auto"
            />
          </Link>

          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => {
              const current = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={`text-sm font-medium transition-colors ${
                    current ? "text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex lg:items-center lg:gap-x-4">
            <CountrySelect className="w-44" />
            <a
              href="https://app.deetzo.com"
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              Sign In
            </a>
            <Link
              href="/contact?interest=Product Demo"
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Book a Demo
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden -m-2 p-2 text-muted"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="flex flex-col gap-2 pt-2">
              {navigation.map((item) => {
                const current = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`block px-3 py-2 text-base font-medium rounded-lg transition-colors ${
                      current
                        ? "text-foreground bg-surface"
                        : "text-muted hover:text-foreground hover:bg-surface"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <CountrySelect className="my-1" />
              <a
                href="https://app.deetzo.com"
                className="block px-3 py-2 text-base font-medium text-muted hover:text-foreground hover:bg-surface rounded-lg transition-colors"
              >
                Sign In
              </a>
              <Link
                href="/contact?interest=Product Demo"
                className="mt-2 block rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book a Demo
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
