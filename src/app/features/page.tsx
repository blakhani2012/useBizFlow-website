"use client";

import AnimatedSection from "@/components/AnimatedSection";
import { screenshotSources } from "@/lib/screenshots";
import {
  Users,
  Package,
  FileText,
  ShoppingCart,
  Factory,
  ClipboardCheck,
  BarChart3,
  Bell,
  FolderOpen,
  ScanBarcode,
  ArrowRight,
  Workflow,
  Mail,
  MessageSquare,
  Calendar,
  Star,
  FileSpreadsheet,
  Truck,
  ShieldCheck,
  UserCog,
  Network,
  FileWarning,
  Waypoints,
  FileCog,
  Landmark,
  Scale,
  BookOpen,
  Building2,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";

const featureSections = [
  {
    id: "crm",
    icon: Users,
    title: "CRM & Lead Management",
    subtitle:
      "Deetzo CRM tracks each lead from first contact to an accepted quote. It scores leads 0-100, keeps email and WhatsApp on the lead record, and turns an accepted quote into a sales order.",
    gradient: "from-blue-500 to-blue-600",
    screenshot: "/screenshots/capture-v3/crm.webp",
    screenshotAlt:
      "Deetzo CRM dashboard: pipeline value, win rate, conversion, today's follow-ups, and a live pipeline snapshot",
    tourStop: "crm",
    features: [
      { icon: Users, title: "Visual Pipeline", desc: "Drag-and-drop Kanban with New, Qualified, Proposal, Negotiation, Won/Lost." },
      { icon: Star, title: "Lead Scoring", desc: "0-100 score from profile completeness, engagement, deal size and priority." },
      { icon: Workflow, title: "Workflow Automation", desc: "Auto-assign leads, set priority, notify and create tasks from custom rules." },
      { icon: Mail, title: "Email Integration", desc: "Templates, open tracking and follow-ups directly from the CRM." },
      { icon: MessageSquare, title: "WhatsApp Integration", desc: "Share quotes, catalogs and messages with pre-built templates." },
      { icon: Calendar, title: "Activity Calendar", desc: "Every lead activity, follow-up, task and deadline on one calendar." },
      { icon: FileText, title: "Quote Management", desc: "Create, compare and version quotes with PDF/DOCX export." },
      { icon: BarChart3, title: "CRM Analytics", desc: "Team performance, lead sources, conversion and pipeline value." },
    ],
  },
  {
    id: "inventory",
    icon: Package,
    title: "Inventory Management",
    subtitle:
      "Deetzo inventory keeps the product master, variants, and live stock in one place. You scan to receive, pick, or count, and share a catalog as a PDF.",
    gradient: "from-emerald-500 to-emerald-600",
    screenshot: "/screenshots/capture-v3/inventory.webp",
    screenshotAlt:
      "Deetzo inventory: product catalogue with SKUs, categories, live stock levels and low-stock highlighting",
    tourStop: "inventory",
    more: { href: "/trading-erp", label: "See Deetzo for traders" },
    features: [
      { icon: Package, title: "Product Master", desc: "Pricing tiers, HSN codes, dimensions, material grades and images." },
      { icon: BarChart3, title: "Stock Tracking", desc: "Live stock with low-stock alerts, reorder points and safety stock." },
      { icon: ScanBarcode, title: "Barcode Scanning", desc: "Identify products and run stock operations by scan, on mobile." },
      { icon: FileSpreadsheet, title: "Catalog Generation", desc: "Shareable PDF catalogs with images, specs and pricing." },
    ],
  },
  {
    id: "sales",
    icon: FileText,
    title: "Sales & Invoicing",
    subtitle:
      "Deetzo sales raises GST tax invoices, proformas, delivery challans, and e-way bills as PDFs, with CGST, SGST and IGST calculated on the document.",
    gradient: "from-violet-500 to-violet-600",
    screenshot: "/screenshots/capture-v3/sales-invoices.webp",
    screenshotAlt:
      "Deetzo invoices: outstanding, overdue, draft and paid KPIs over GST tax invoices with payment tracking",
    tourStop: "sales-invoices",
    features: [
      { icon: FileText, title: "Tax Invoices", desc: "GST-compliant invoices with automatic CGST, SGST and IGST." },
      { icon: FileText, title: "Multiple Invoice Types", desc: "Tax invoice, proforma invoice and delivery challan, each formatted correctly." },
      { icon: FileSpreadsheet, title: "PDF Export", desc: "Your logo, signature, terms and a complete tax breakdown." },
      { icon: BarChart3, title: "Sales Reports", desc: "Product-wise, customer-wise and period-wise analytics with CSV export." },
    ],
  },
  {
    id: "purchases",
    icon: ShoppingCart,
    title: "Purchase Management",
    subtitle:
      "Deetzo purchases run requisitions, purchase orders, and goods receipt through approval before the order goes out, and keeps the supplier ledger next to the PO.",
    gradient: "from-orange-500 to-orange-600",
    screenshot: "/screenshots/capture-v3/purchases.webp",
    screenshotAlt:
      "Deetzo purchases: purchase orders with approval workflow, goods-receipt progress and open-value KPIs",
    tourStop: "purchases",
    features: [
      { icon: ShoppingCart, title: "Purchase Orders", desc: "Full lifecycle: Draft, Submitted, Approved, Rejected, Received." },
      { icon: ShieldCheck, title: "Multi-level Approvals", desc: "Configurable approval chain with comments, history and rejections." },
      { icon: Truck, title: "Goods Receipt", desc: "Partial or full deliveries with quality flags and automatic stock updates." },
      { icon: FileSpreadsheet, title: "Supplier Ledger", desc: "Payments, outstanding balances and the complete transaction history." },
    ],
  },
  {
    id: "manufacturing",
    icon: Factory,
    title: "Production Control & Quality",
    subtitle:
      "Deetzo production control runs bills of materials, work orders, inspections, and non-conformance, with lot traceability from receipt through to dispatch.",
    gradient: "from-rose-500 to-rose-600",
    screenshot: "/screenshots/capture-v3/work-orders.webp",
    screenshotAlt:
      "Deetzo work orders: finished goods and sub-assemblies with live progress, floor status and drafts to release",
    tourStop: "work-orders",
    more: { href: "/manufacturing-erp", label: "See Deetzo for factories" },
    features: [
      { icon: Network, title: "Bill of Materials", desc: "Multi-level BOMs with operations and revisions, costed against live stock." },
      { icon: Factory, title: "Work Orders", desc: "Release finished goods and sub-assemblies, track floor status in table or board." },
      { icon: ShieldCheck, title: "Quality Overview", desc: "First-pass yield, rejections, quarantine, open NCRs and a supplier scorecard." },
      { icon: ClipboardCheck, title: "Inspection Worklist", desc: "Incoming, in-process and final inspections in one queue." },
      { icon: FileWarning, title: "Non-Conformance (NCR)", desc: "Severity, quantity held, and rework, scrap or use-as-is disposition." },
      { icon: Waypoints, title: "Control Points", desc: "Gate quality at receipt, first article, in-process, final and dispatch." },
      { icon: FileCog, title: "Quality Templates", desc: "Versioned inspection specs with sample size and acceptance rules." },
      { icon: ScanBarcode, title: "Lot Traceability", desc: "Trace any lot or serial forwards and backwards." },
    ],
  },
  {
    id: "books",
    icon: Landmark,
    title: "Books & Accounting",
    subtitle:
      "Deetzo books posts the journal from the invoices, bills, payments, and stock moves you already raise, then shows the balance sheet, P&L, and trial balance.",
    gradient: "from-amber-500 to-amber-600",
    screenshot: "/screenshots/capture-v3/books.webp",
    screenshotAlt:
      "Deetzo books: balance sheet with assets, liabilities and equity, alongside P&L, trial balance, journal and fixed-asset tabs",
    tourStop: "books",
    features: [
      { icon: Scale, title: "Balance Sheet", desc: "Assets, liabilities and equity, with a running check that the books balance." },
      { icon: BarChart3, title: "Profit & Loss", desc: "Income and expenses for any period, drillable down to the entry." },
      { icon: FileSpreadsheet, title: "Trial Balance", desc: "Every account with its debit and credit totals before you close a period." },
      { icon: BookOpen, title: "Journal", desc: "Entries posted automatically from invoices, bills, payments and stock moves." },
      { icon: Landmark, title: "Chart of Accounts", desc: "A ready GST-aware chart you can extend with your own ledgers." },
      { icon: Building2, title: "Fixed Assets", desc: "Asset register with depreciation carried through to the balance sheet." },
    ],
  },
  {
    id: "more",
    icon: ClipboardCheck,
    title: "Tasks, Documents & Team",
    subtitle:
      "Deetzo tasks assign work to a person with a deadline, attach files, and link the task back to the lead or the order. Documents and department presets sit next to it.",
    gradient: "from-cyan-500 to-cyan-600",
    screenshot: "/screenshots/capture-v3/tasks-board.webp",
    screenshotAlt: "Deetzo tasks board: team tasks by status with assignees and deadlines",
    tourStop: "tasks-board",
    more: { href: "/services-erp", label: "See Deetzo for service companies" },
    features: [
      { icon: ClipboardCheck, title: "Task Management", desc: "Assignment, deadlines, attachments and links to CRM activities." },
      { icon: FolderOpen, title: "Document Management", desc: "Folders, upload, search and multi-format support." },
      { icon: Bell, title: "Smart Notifications", desc: "11 notification types with per-channel control for push and email." },
      { icon: UserCog, title: "Team & Permissions", desc: "Department presets with module-level permissions and invite onboarding." },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                Powerful features for every department
              </h1>
              <p className="mt-5 text-lg text-muted leading-relaxed">
                CRM, inventory, sales, purchases, production control, books and
                tasks in one platform. Every screen below is the real product.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {featureSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-4 py-2 text-sm font-medium text-muted hover:text-primary hover:border-primary/30 transition-colors shadow-sm"
                >
                  <section.icon className="h-4 w-4" />
                  {section.title.split(" &")[0].split(",")[0]}
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Module sections: screenshot on one side, feature list on the other */}
      {featureSections.map((section, sectionIndex) => {
        const flip = sectionIndex % 2 === 1;
        const twoColumns = section.features.length > 4;
        return (
          <section
            key={section.id}
            id={section.id}
            className={`scroll-mt-20 py-16 sm:py-20 ${sectionIndex % 2 === 0 ? "bg-white" : "bg-surface"}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div
                className={`grid gap-10 lg:gap-14 items-center ${
                  twoColumns ? "lg:grid-cols-[6fr_6fr]" : "lg:grid-cols-[7fr_5fr]"
                }`}
              >
                <AnimatedSection className={flip ? "lg:order-2" : ""}>
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                    <img
                      {...screenshotSources(section.screenshot)}
                      alt={section.screenshotAlt}
                      width={1600}
                      height={914}
                      loading={sectionIndex === 0 ? "eager" : "lazy"}
                      fetchPriority={sectionIndex === 0 ? "high" : undefined}
                      decoding="async"
                      className="w-full h-auto block"
                    />
                  </div>
                  <Link
                    href={`/demo#${section.tourStop}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Open this screen in the product tour
                  </Link>
                </AnimatedSection>

                <AnimatedSection className={flip ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${section.gradient}`}
                    >
                      <section.icon className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-muted leading-relaxed mb-6">
                    {section.subtitle}
                    {"more" in section && section.more && (
                      <>
                        {" "}
                        <Link
                          href={section.more.href}
                          className="font-medium text-primary hover:underline"
                        >
                          {section.more.label}
                        </Link>
                      </>
                    )}
                  </p>

                  <ul
                    className={`grid gap-x-6 gap-y-5 ${twoColumns ? "sm:grid-cols-2" : "grid-cols-1"}`}
                  >
                    {section.features.map((feature) => (
                      <li key={feature.title} className="flex gap-3">
                        <feature.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                        <div>
                          <h3 className="text-sm font-semibold text-foreground">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed mt-0.5">
                            {feature.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </AnimatedSection>
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground">
            Questions people ask about the product
          </h2>
          <dl className="mt-10 space-y-8">
            <div>
              <dt>
                <h3 className="text-lg font-semibold text-foreground">
                  Does Deetzo generate GST invoices and e-way bills?
                </h3>
              </dt>
              <dd className="mt-2 text-muted leading-relaxed">
                Yes. Deetzo raises GST tax invoices, proformas, and delivery
                challans as PDFs, and it creates e-way bills from the same sales
                documents.
              </dd>
            </div>
            <div>
              <dt>
                <h3 className="text-lg font-semibold text-foreground">
                  Can Deetzo track production work orders and quality inspections?
                </h3>
              </dt>
              <dd className="mt-2 text-muted leading-relaxed">
                Yes. A manufactured item raises a work order. Inspections, control
                points, and non-conformance sit on that order, with lot
                traceability through to dispatch.
              </dd>
            </div>
            <div>
              <dt>
                <h3 className="text-lg font-semibold text-foreground">
                  Does Deetzo work on mobile?
                </h3>
              </dt>
              <dd className="mt-2 text-muted leading-relaxed">
                Yes. The same login works on web, iOS, and Android, including
                barcode scanning for receiving, picking, and stock counts.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="text-3xl font-bold text-foreground">
                  See it on your own workflows
                </h2>
                <p className="mt-3 text-muted">
                  A free 30-minute demo on your use cases, then pick a plan and add
                  only the modules you need.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link
                  href="/contact?interest=Product Demo"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
                >
                  Book a Free Demo <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-8 py-3.5 text-base font-semibold text-foreground hover:bg-surface transition-colors"
                >
                  See plans and prices
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
