import Link from "next/link";
import { SocialLinks } from "@/components/SiteContact";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/social";

const footerLinks = {
  Product: [
    { name: "Features", href: "/features" },
    { name: "Product Tour", href: "/demo" },
    { name: "Pricing", href: "/pricing" },
    { name: "Manufacturing ERP", href: "/manufacturing-erp" },
    { name: "Trading ERP", href: "/trading-erp" },
    { name: "Services ERP", href: "/services-erp" },
  ],
  Modules: [
    { name: "CRM & Leads", href: "/features#crm" },
    { name: "Inventory", href: "/features#inventory" },
    { name: "Sales & Invoicing", href: "/features#sales" },
    { name: "Purchases", href: "/features#purchases" },
    { name: "Production & Quality", href: "/features#manufacturing" },
    { name: "Books & Accounting", href: "/features#books" },
    { name: "Tasks & Documents", href: "/features#more" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Book a Free Demo", href: "/contact?interest=Product Demo" },
    { name: "Help & Support", href: "/contact?interest=Technical Support" },
    { name: "Sign In", href: "https://app.deetzo.com" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white text-muted border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2">
            <img
              src="/deetzo_wordmark_navy.svg"
              alt="Deetzo"
              width={666}
              height={200}
              className="h-8 w-auto mb-4"
            />
            <p className="text-sm text-muted max-w-xs">
              The all-in-one business management platform for growing companies
              in India. CRM, inventory, sales, purchases, production, books and tasks.
            </p>
            <a
              href="mailto:support@deetzo.com"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-foreground hover:text-primary transition-colors"
            >
              support@deetzo.com
            </a>
            <a
              href={PHONE_TEL}
              className="mt-1 block text-sm text-foreground hover:text-primary transition-colors"
            >
              {PHONE_DISPLAY}
            </a>
            <div className="mt-4">
              <SocialLinks />
            </div>
            <p className="mt-3 text-sm text-muted">
              Finscape Innovation · Ahmedabad, Gujarat
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-foreground mb-3">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 pb-16 border-t border-slate-200 flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:pb-4 md:pr-16">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Deetzo by Finscape Innovation. All rights reserved.
          </p>
          <p className="text-sm text-muted">
            Mon – Sat, 10:00 AM – 7:00 PM IST
          </p>
        </div>
      </div>
    </footer>
  );
}
