"use client";

import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Users,
  Package,
  FileText,
  ShoppingCart,
  Factory,
  ClipboardCheck,
  Landmark,
  Bell,
  Shield,
  Zap,
  Globe,
  Smartphone,
  ScanBarcode,
  FolderOpen,
  ArrowRight,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";

const modules = [
  {
    icon: Users,
    title: "CRM & Lead Management",
    description:
      "Visual Kanban pipeline, lead scoring, automated workflows, email and WhatsApp, quotes.",
    color: "from-blue-500 to-blue-600",
    href: "/features#crm",
  },
  {
    icon: Package,
    title: "Inventory Management",
    description:
      "Product master with variants, live stock, barcode scanning, low-stock alerts, catalogs.",
    color: "from-emerald-500 to-emerald-600",
    href: "/features#inventory",
  },
  {
    icon: FileText,
    title: "Sales & Invoicing",
    description:
      "GST-compliant tax invoices, proforma invoices, delivery challans, professional PDFs.",
    color: "from-violet-500 to-violet-600",
    href: "/features#sales",
  },
  {
    icon: ShoppingCart,
    title: "Purchase Management",
    description:
      "Purchase orders with multi-level approval, goods receipt notes, supplier ledger, payments.",
    color: "from-orange-500 to-orange-600",
    href: "/features#purchases",
  },
  {
    icon: Factory,
    title: "Production Control & Quality",
    description:
      "Bill of materials, work orders, inspections, non-conformance, control points, lot traceability.",
    color: "from-rose-500 to-rose-600",
    href: "/features#manufacturing",
  },
  {
    icon: ClipboardCheck,
    title: "Task Management",
    description:
      "Full task lifecycle, team assignment, deadlines, attachments, and links to CRM activities.",
    color: "from-cyan-500 to-cyan-600",
    href: "/features#more",
  },
  {
    icon: Landmark,
    title: "Books & Accounting",
    description:
      "Balance sheet, P&L, trial balance, journal and fixed assets, posted from the documents you already raise.",
    color: "from-amber-500 to-amber-600",
    href: "/features#books",
  },
];

// Facts a buyer can act on, not vanity numbers.
const facts = [
  "Seven modules, switch on only what you need",
  "Web, iOS and Android from one login",
  "GST invoices, proformas and challans as PDFs",
  "Free 30-minute demo, quote per module",
];

const highlights = [
  "Role-based team permissions with 6 preset roles",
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
      "Our sales team loves the CRM pipeline view. Lead scoring and automation have improved our conversion rate.",
    who: "Sales head",
    where: "Services pilot · early-access customer",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 animate-float" />
          <div className="absolute top-60 -left-20 h-60 w-60 rounded-full bg-accent/5 animate-float-delayed" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
          <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                <Zap className="h-4 w-4" />
                All-in-one business platform
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.05]">
                Run your entire
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {" "}business{" "}
                </span>
                from one place
              </h1>
              <p className="mt-6 text-lg text-muted max-w-xl leading-relaxed">
                CRM, inventory, sales, purchases, production control, books and
                tasks, integrated in one platform built for growing Indian
                businesses.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-4">
                <Link
                  href="/contact?interest=Product Demo"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all hover:shadow-xl hover:shadow-primary/30"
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

            <AnimatedSection delay={0.1}>
              <Link href="/demo#crm" className="relative block group">
                <div className="rounded-2xl bg-white shadow-2xl shadow-slate-300/40 border border-slate-200/70 overflow-hidden">
                  <div className="bg-slate-100 px-4 py-2.5 flex items-center gap-3 border-b border-slate-200/60">
                    <div className="flex gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="bg-white rounded-full px-4 py-0.5 text-[11px] text-muted border border-slate-200">
                        erp.deetzo.com/#/crm
                      </div>
                    </div>
                  </div>
                  <div className="relative bg-slate-50">
                    <img
                      src="/screenshots/capture-v3/crm-hero.webp"
                      alt="Deetzo CRM dashboard: 41 leads, ₹32.5L pipeline, today's follow-ups and this week's pipeline snapshot"
                      width={1797}
                      height={874}
                      className="w-full h-auto block"
                      fetchPriority="high"
                    />
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                        <PlayCircle className="h-5 w-5" />
                        Open this screen in the tour
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-muted">
                  The CRM dashboard, captured from the live product. 34 more screens in the tour.
                </p>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="bg-white border-y border-slate-100">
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

      {/* Modules */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Everything you need to run your business
              </h2>
              <p className="mt-4 text-lg text-muted">
                Seven modules, one platform. No more juggling between tools.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {modules.map((mod, i) => (
              <AnimatedSection key={mod.title} delay={i * 0.04} className="h-full">
                <Link
                  href={mod.href}
                  className="group flex h-full flex-col bg-white rounded-2xl border border-slate-200 p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${mod.color} mb-4`}
                  >
                    <mod.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {mod.description}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    See features
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Built for real businesses, not just demos
              </h2>
              <p className="mt-4 text-lg text-slate-400 leading-relaxed">
                Deetzo comes packed with the features your team will actually use.
                From day one.
              </p>
              <div className="mt-10 grid sm:grid-cols-2 gap-4">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="text-sm text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {platformTiles.map((item) => (
                  <div
                    key={item.label}
                    className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5"
                  >
                    <item.icon className="h-7 w-7 text-primary-light mb-3" />
                    <div className="text-sm font-semibold text-white">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-1">{item.desc}</div>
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
      <section className="bg-gradient-to-r from-primary to-primary-dark py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to streamline your business?
            </h2>
            <p className="mt-4 text-lg text-violet-100 max-w-2xl mx-auto">
              Run CRM, sales, purchases, inventory and production in one place.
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
