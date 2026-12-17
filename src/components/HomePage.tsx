"use client";

import { useState } from "react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Bell,
  Shield,
  Globe,
  Smartphone,
  ScanBarcode,
  FolderOpen,
  ArrowRight,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { addOnPlans, formatRupees } from "@/lib/pricing";

const modules = [
  {
    id: "crm",
    label: "CRM",
    description:
      "Leads, quotes, and the next follow-up on one board. Email and WhatsApp stay on the lead.",
    image: "/screenshots/capture-v3/crm-hero.webp",
    alt: "Deetzo CRM dashboard with the pipeline and today's follow-ups",
    href: "/features#crm",
  },
  {
    id: "inventory",
    label: "Inventory",
    description:
      "Product master, variants, and live stock. Scan to receive, pick, or count.",
    image: "/screenshots/capture-v3/inventory.webp",
    alt: "Deetzo inventory list",
    href: "/features#inventory",
  },
  {
    id: "sales",
    label: "Sales",
    description:
      "GST tax invoices, proformas, delivery challans, and e-way bills, as PDFs.",
    image: "/screenshots/capture-v3/sales-invoices.webp",
    alt: "Deetzo sales invoices",
    href: "/features#sales",
  },
  {
    id: "purchases",
    label: "Purchases",
    description:
      "Requisitions, purchase orders, and goods receipt, with approval before the order goes out.",
    image: "/screenshots/capture-v3/purchases.webp",
    alt: "Deetzo purchase orders",
    href: "/features#purchases",
  },
  {
    id: "production",
    label: "Production",
    description:
      "Bill of materials, work orders, inspections, and lot traceability through to dispatch.",
    image: "/screenshots/capture-v3/work-orders.webp",
    alt: "Deetzo work orders",
    href: "/features#manufacturing",
  },
  {
    id: "books",
    label: "Books",
    description:
      "Balance sheet, profit and loss, and the journal, posted from the invoices you already raise.",
    image: "/screenshots/capture-v3/books.webp",
    alt: "Deetzo books and accounting",
    href: "/features#books",
  },
  {
    id: "tasks",
    label: "Tasks",
    description:
      "Work assigned to a person, with a deadline, linked back to the lead or the order.",
    image: "/screenshots/capture-v3/tasks.webp",
    alt: "Deetzo task list",
    href: "/features#more",
  },
];

// Facts a buyer can act on, not vanity numbers.
const flow = [
  {
    title: "Lead to quote",
    detail: "A lead becomes a quote. Accepting the quote marks the lead won.",
  },
  {
    title: "Sales order",
    detail: "The order is the hub. It shows the invoice, the delivery, and what is still open.",
  },
  {
    title: "Make or buy",
    detail: "A manufactured item raises a work order. A shortage raises a purchase.",
  },
  {
    title: "Invoice",
    detail: "Finalising the invoice takes the goods out of stock and posts the sale.",
  },
  {
    title: "Books",
    detail: "Payments, bills, and payroll post their own entries. Nobody types the journal.",
  },
];

const industries: { name: string; detail: string; href?: string }[] = [
  {
    name: "Manufacturing",
    href: "/manufacturing-erp",
    detail:
      "Work orders, inspections, and traceability follow your shop floor. We set the stages, the quality gates, and how a shortage becomes a purchase.",
  },
  {
    name: "Trading",
    detail:
      "Purchases, stock, GST invoices, and e-way bills follow how you buy and sell. We match approvals and the document set to your desk.",
  },
  {
    name: "Services",
    detail:
      "Leads, quotes, tasks, and books follow how you sell and deliver. We set the pipeline, and what a won quote becomes.",
  },
];

const facts = [
  "Seven modules, switch on only what you need",
  "Web, iOS and Android from one login",
  "GST invoices, proformas and challans as PDFs",
  `Plans from ${formatRupees(addOnPlans.basic.monthly)} a month + GST`,
];

const highlights = [
  "Department presets, so each person sees only their work",
  "Workflow automation engine with custom rules",
  "Real-time push & email notifications",
  "Professional PDF & DOCX document generation",
  "Comprehensive analytics and reports",
  "Google Drive-like document management",
  "Barcode scanning for inventory operations",
  "Multi-tenant architecture for data isolation",
];

const platformTiles = [
  { icon: Globe, label: "Web, iOS & Android", desc: "One codebase, all platforms" },
  { icon: Shield, label: "Enterprise Security", desc: "Role-based access control" },
  { icon: Bell, label: "Smart Notifications", desc: "Push, email & in-app alerts" },
  { icon: Smartphone, label: "Mobile-First", desc: "Optimized for on-the-go" },
  { icon: ScanBarcode, label: "Barcode Scanning", desc: "Receive, pick and count by scan" },
  { icon: FolderOpen, label: "Documents", desc: "Folders, search, any file type" },
];

const testimonials = [
  {
    quote:
      "Deetzo replaced 4 different tools we were using. Everything from CRM to invoicing is now in one place.",
    who: "Director",
    where: "Manufacturing pilot · early-access customer",
  },
  {
    quote:
      "The GST compliance features saved us hours every month. The invoice generation is professional and fast.",
    who: "Finance head",
    where: "Trading pilot · early-access customer",
  },
  {
    quote:
      "Our sales team works the CRM pipeline every day. Lead scoring and the next follow-up sit on the same board as the quote.",
    who: "Sales head",
    where: "Services pilot · early-access customer",
  },
];

export default function HomePage() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const active = modules.find((mod) => mod.id === activeId) ?? modules[0];

  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid min-w-0 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-center">
            <AnimatedSection className="min-w-0">
              <p className="text-sm font-semibold text-primary mb-4">All-in-one business platform</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05]">
                Run your entire business from one place
              </h1>
              <p className="mt-6 text-lg text-muted max-w-xl leading-relaxed">
                Deetzo is ERP software for growing Indian businesses. It runs
                CRM, inventory, GST invoicing, purchases, production and
                quality, books and tasks in one platform, on web, iOS and
                Android.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <Link
                  href="/contact?interest=Product Demo"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
                >
                  Book a Free Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-foreground hover:bg-surface transition-colors"
                >
                  <PlayCircle className="h-5 w-5 text-primary" />
                  See the product tour
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Modular, pay only for what you use
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Free 30-min demo
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="min-w-0">
              <div
                className="mb-3 flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Deetzo modules"
                onKeyDown={(event) => {
                  const current = modules.findIndex((mod) => mod.id === active.id);
                  const next =
                    event.key === "ArrowRight"
                      ? modules[(current + 1) % modules.length]
                      : event.key === "ArrowLeft"
                        ? modules[(current - 1 + modules.length) % modules.length]
                        : null;
                  if (!next) return;
                  event.preventDefault();
                  setActiveId(next.id);
                  requestAnimationFrame(() =>
                    document.getElementById(`module-tab-${next.id}`)?.focus()
                  );
                }}
              >
                {modules.map((mod) => {
                  const selected = mod.id === active.id;
                  return (
                    <button
                      key={mod.id}
                      id={`module-tab-${mod.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="module-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveId(mod.id)}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                        selected
                          ? "bg-primary text-white"
                          : "bg-white text-muted ring-1 ring-slate-200 hover:text-foreground"
                      }`}
                    >
                      {mod.label}
                    </button>
                  );
                })}
              </div>
              <div id="module-panel" role="tabpanel" aria-labelledby={`module-tab-${active.id}`}>
                <Link href={active.href} className="block max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <img
                    key={active.id}
                    src={active.image}
                    alt={active.alt}
                    width={1797}
                    height={874}
                    className="block aspect-[1797/874] h-auto w-full bg-surface"
                    fetchPriority="high"
                  />
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {active.description}{" "}
                  <Link href={active.href} className="font-medium text-primary hover:text-primary-dark">
                    See {active.label}
                  </Link>
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="bg-surface border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
            {facts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5 text-sm text-foreground">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it fits together — distilled from the Academy flows guide */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                One record, handed from desk to desk
              </h2>
              <p className="mt-4 text-lg text-muted leading-relaxed">
                Deetzo is not a set of separate apps that share a login. A quote
                accepted in CRM becomes a sales order. That order raises the work
                for the factory and the purchase desk. Each document keeps a link
                to the one it came from.
              </p>
            </div>
          </AnimatedSection>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {flow.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-slate-200 bg-surface p-5">
                <div className="text-xs font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8">
            <a
              href="https://erp.deetzo.com/academy/flows.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark"
            >
              See how the modules connect
              <ArrowRight className="h-4 w-4" />
            </a>
          </p>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Customized for your industry
              </h2>
              <p className="mt-4 text-lg text-muted leading-relaxed">
                The platform is the same. The setup is not. We shape Deetzo
                around manufacturing, trading, or services, and we implement an
                integration when a step in your process lives in another system.
                That work is scoped in the quote.
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {industries.map((industry) => (
              <article key={industry.name} className="flex flex-col rounded-xl border border-slate-200 bg-surface p-6">
                <h3 className="text-lg font-semibold text-foreground">{industry.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{industry.detail}</p>
                <Link
                  href={
                    industry.href ??
                    `/contact?interest=Implementation&industry=${encodeURIComponent(industry.name)}`
                  }
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark"
                >
                  {industry.href
                    ? `See ${industry.name.toLowerCase()} ERP`
                    : `Discuss ${industry.name.toLowerCase()}`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimatedSection>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Built for real businesses, not just demos
              </h2>
              <p className="mt-4 text-lg text-muted leading-relaxed">
                Deetzo comes packed with the features your team will actually use.
                From day one.
              </p>
              <ul className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {platformTiles.map((item) => (
                  <div
                    key={item.label}
                    className="bg-white border border-slate-200 rounded-xl p-5"
                  >
                    <item.icon className="h-6 w-6 text-primary mb-3" />
                    <div className="text-sm font-semibold text-foreground">{item.label}</div>
                    <div className="text-xs text-muted mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pilot feedback */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                What our pilot businesses told us
              </h2>
              <p className="mt-4 text-lg text-muted">
                Deetzo was shaped around early-access customers in manufacturing,
                trading and services.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.who} delay={i * 0.04} className="h-full">
                <figure className="flex h-full flex-col bg-surface rounded-2xl p-6 border border-slate-100">
                  <blockquote className="text-base text-foreground leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto pt-5 border-t border-slate-200/70">
                    <div className="text-sm font-semibold text-foreground">{t.who}</div>
                    <div className="text-xs text-muted mt-0.5">{t.where}</div>
                  </figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">
            Quotes from early-access customers. Named case studies coming with our next release.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to streamline your business?
            </h2>
            <p className="mt-4 text-lg text-violet-100 max-w-2xl mx-auto">
              Run CRM, sales, purchases, inventory, production and books in one place.
              Book a free demo and we&apos;ll tailor it to the modules you need.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact?interest=Product Demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-primary shadow-lg hover:bg-violet-50 transition-colors"
              >
                Book a Free Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <PlayCircle className="h-5 w-5" />
                Take the Product Tour
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
