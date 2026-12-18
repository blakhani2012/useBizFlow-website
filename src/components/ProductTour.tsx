"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import {
  LayoutDashboard,
  Factory,
  Network,
  ShieldCheck,
  ClipboardCheck,
  FileWarning,
  Waypoints,
  FileCog,
  Gauge,
  Users,
  CalendarClock,
  BarChart3,
  Contact,
  Megaphone,
  ListChecks,
  KanbanSquare,
  Activity,
  FolderKanban,
  FileText,
  ShoppingBag,
  FileSpreadsheet,
  Truck,
  UserSquare,
  ShoppingCart,
  Wallet,
  Building2,
  Boxes,
  Landmark,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CheckCircle2,
  MousePointerClick,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { screenshotSources } from "@/lib/screenshots";

const AUTOPLAY_MS = 6000;

// Horizontal travel (px) that counts as a swipe on the stage.
const SWIPE_THRESHOLD_PX = 40;

interface Hotspot {
  left: number; // % of image width
  top: number; // % of image height
  width: number;
  height: number;
  target: string; // stop id
  label: string;
  pulse?: boolean; // glowing dot (content hotspots) vs quiet tab region
}

// The redesigned app groups its sidebar into collapsible sections and expands
// only the current screen's group, so the sidebar is contextual per screen —
// cross-module navigation lives in the tour's left rail, not an overlay.
//
// The two in-screen tab bars ARE consistent per module, so we overlay them.
// Coordinates are % of the 3010×1720 image (= CSS px in the 1505×860 capture
// viewport ÷ 15.05 for x, ÷ 8.60 for y).

// CRM top tab bar. Quotes and Cards have no dedicated stop, and Contacts is
// deliberately absent from the tour — that screen is a list of real email
// addresses and phone numbers, so it is never captured.
const CRM_TABS = [
  { target: "crm", label: "Dashboard", left: 16.5, width: 7.5 },
  { target: "crm-leads", label: "Leads", left: 26.5, width: 6.5 },
  { target: "crm-followups", label: "Follow-ups", left: 45.0, width: 8 },
  { target: "crm-reports", label: "Reports", left: 54.5, width: 6.5 },
  { target: "crm-cases", label: "Cases", left: 73.5, width: 6.5 },
  { target: "crm-campaigns", label: "Campaigns", left: 92.0, width: 7 },
];

const crmTabsFor = (current: string): Hotspot[] =>
  CRM_TABS.filter((t) => t.target !== current).map((t) => ({
    left: t.left,
    top: 6.2,
    width: t.width,
    height: 5,
    target: t.target,
    label: t.label,
    pulse: false,
  }));

// Tasks view switcher (My Day / List / Board / Deadline / Dashboard) — we tour
// List, Board and the analytics Dashboard. The Sep 2026 redesign moved this
// switcher out of a strip under the title and into the header row, top right,
// so these sit much further right and higher than they used to.
const TASK_TABS = [
  { target: "tasks", label: "List", left: 71.8, width: 3.7 },
  { target: "tasks-board", label: "Board", left: 76.0, width: 3.6 },
  { target: "tasks-dashboard", label: "Analytics", left: 86.2, width: 4.6 },
];

const taskTabsFor = (current: string): Hotspot[] =>
  TASK_TABS.filter((t) => t.target !== current).map((t) => ({
    left: t.left,
    top: 8.1,
    width: t.width,
    height: 3.5,
    target: t.target,
    label: t.label,
    pulse: false,
  }));

interface Stop {
  id: string;
  icon: LucideIcon;
  label: string;
  module: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  url: string;
  hotspots: Hotspot[];
  crmTabs?: boolean; // screen shows the CRM top tab bar
  taskTabs?: boolean; // screen shows the Tasks view switcher
}

const IMG = "/screenshots/capture-v3";

const stops: Stop[] = [
  // ───────────────────────────── Overview
  {
    id: "home",
    icon: LayoutDashboard,
    label: "Business Dashboard",
    module: "Overview",
    title: "Run your whole day from one screen",
    description:
      "The moment you log in: a row of what needs attention right now, then today's and this month's sales, what is still outstanding, six months of revenue against collections, and the customers worth chasing — with one-tap actions for invoices, work orders and the catalogue.",
    highlights: [
      "Needs attention up top: low stock, overdue tasks, money owed",
      "Today's sales, this month, outstanding, drafts, unpaid and overdue",
      "Revenue against collections, and outstanding dues with one-tap reminders",
    ],
    image: `${IMG}/home.webp`,
    url: "app.deetzo.com/#/home",
    hotspots: [
      { left: 17, top: 20.3, width: 26.6, height: 6.8, target: "inventory", label: "159 products low — open the catalogue" },
      { left: 44.4, top: 20.3, width: 26.6, height: 6.8, target: "tasks", label: "6 tasks overdue across the team" },
      { left: 71.7, top: 20.3, width: 26.7, height: 6.8, target: "sales-invoices", label: "₹24.8L outstanding from 11 customers" },
      { left: 84, top: 8.75, width: 5.3, height: 3.5, target: "bom", label: "Jump to the bill of materials" },
      { left: 89.8, top: 8.75, width: 8.6, height: 3.5, target: "work-orders", label: "Open work orders" },
    ],
  },

  // ───────────────────────────── CRM
  {
    id: "crm",
    icon: Gauge,
    label: "CRM Dashboard",
    module: "CRM",
    title: "Your pipeline, scored and prioritised",
    description:
      "Total and open leads, pipeline value, win rate and conversion across the top, then today's follow-ups queued in order and a stage-by-stage snapshot of where every deal sits.",
    highlights: [
      "41 leads, ₹32.5L pipeline, 78.6% win rate on closed deals",
      "Today's follow-ups with one-tap complete and reschedule",
      "Pipeline snapshot from New through to Won",
    ],
    image: `${IMG}/crm.webp`,
    url: "app.deetzo.com/#/crm/dashboard",
    crmTabs: true,
    hotspots: [],
  },
  {
    id: "crm-leads",
    icon: Users,
    label: "Leads",
    module: "CRM",
    title: "Every lead, filtered the way you work",
    description:
      "One table for the whole funnel with saved views, stage filters and owner filters, plus CSV import and export. Stage counts sit above the list so you can jump straight to what needs moving.",
    highlights: [
      "Filter by stage, owner, platform or your own saved views",
      "New, Proposal, Won and win-rate counters across the top",
      "Import and export the list as CSV",
    ],
    image: `${IMG}/crm-leads.webp`,
    url: "app.deetzo.com/#/crm/leads",
    crmTabs: true,
    hotspots: [],
  },
  {
    id: "crm-followups",
    icon: CalendarClock,
    label: "Follow-ups",
    module: "CRM",
    title: "Work top to bottom, one action a card",
    description:
      "Queues for due today, overdue, awaiting reply and no next step, each card carrying the call, the attempt count and the deal value. Log the outcome or snooze without leaving the list.",
    highlights: [
      "Queues by due, overdue, awaiting reply and no next step",
      "Log a call, WhatsApp or email straight from the card",
      "Suggested next step, with the lead's timeline beside it",
    ],
    image: `${IMG}/crm-followups.webp`,
    url: "app.deetzo.com/#/crm/follow-ups",
    crmTabs: true,
    hotspots: [],
  },
  {
    id: "crm-cases",
    icon: ShieldCheck,
    label: "Cases",
    module: "CRM",
    title: "Support cases with an SLA clock",
    description:
      "Post-sale issues tracked separately from the pipeline: priority, status, owner and age, with a count of what is open, waiting on the customer and already past its SLA.",
    highlights: [
      "Open, waiting, overdue and resolved counts up top",
      "Priority and SLA age on every case",
      "Sorted by priority then oldest, so nothing rots",
    ],
    image: `${IMG}/crm-cases.webp`,
    url: "app.deetzo.com/#/crm/cases",
    crmTabs: true,
    hotspots: [],
  },
  {
    id: "crm-campaigns",
    icon: Megaphone,
    label: "Campaigns",
    module: "CRM",
    title: "Email campaigns tied back to leads won",
    description:
      "Build and schedule campaigns, then measure them where it matters — sends, open rate, leads generated and deals won against the budget you set.",
    highlights: [
      "Draft, scheduled, sending, paused and completed states",
      "Sent, open rate, leads and won on every campaign row",
      "Budget tracked per campaign",
    ],
    image: `${IMG}/crm-campaigns.webp`,
    url: "app.deetzo.com/#/crm/campaigns",
    crmTabs: true,
    hotspots: [],
  },
  {
    id: "crm-reports",
    icon: BarChart3,
    label: "CRM Reports",
    module: "CRM",
    title: "Where deals stall, in days",
    description:
      "A conversion funnel from New to Won with the value at each stage, and stage analytics showing the average days a deal sits before it moves.",
    highlights: [
      "Lead conversion funnel with value at every stage",
      "Average days in stage, New through Won",
      "Export to Excel for the board pack",
    ],
    image: `${IMG}/crm-reports.webp`,
    url: "app.deetzo.com/#/crm/reports",
    crmTabs: true,
    hotspots: [],
  },

  // ───────────────────────────── Sales
  {
    id: "sales-invoices",
    icon: FileText,
    label: "Invoices",
    module: "Sales",
    title: "GST invoices, and who still owes you",
    description:
      "Outstanding, overdue, drafts and paid across the top, then every tax invoice, proforma and challan with its age and the amount still open.",
    highlights: [
      "97 invoices billed, outstanding and overdue split out",
      "Tax invoice, proforma and challan in one register",
      "Approval queue for invoices that need a second pair of eyes",
    ],
    image: `${IMG}/sales-invoices.webp`,
    url: "app.deetzo.com/#/sales/invoices",
    hotspots: [],
  },
  {
    id: "sales-orders",
    icon: ShoppingBag,
    label: "Sales Orders",
    module: "Sales",
    title: "Order backlog, from draft to fully invoiced",
    description:
      "Every order with its delivery date, line count and remaining value, grouped by how far through the cycle it is — draft, confirmed, partially invoiced or closed.",
    highlights: [
      "Draft, confirmed, partial and fully invoiced counts",
      "Open backlog value across all live orders",
      "Remaining versus total on every line",
    ],
    image: `${IMG}/sales-orders.webp`,
    url: "app.deetzo.com/#/sales/orders",
    hotspots: [],
  },
  {
    id: "sales-quotes",
    icon: FileSpreadsheet,
    label: "Quotes",
    module: "Sales",
    title: "Quotes that convert into orders",
    description:
      "Draft, sent and accepted quotes with expiry dates and a live win rate, each linked back to the lead it came from and forward to the order it became.",
    highlights: [
      "Draft, sent, viewed, accepted and rejected states",
      "Win rate across everything decided so far",
      "Every quote traceable back to its source lead",
    ],
    image: `${IMG}/sales-quotes.webp`,
    url: "app.deetzo.com/#/sales/quotes",
    hotspots: [],
  },
  {
    id: "sales-deliveries",
    icon: Truck,
    label: "Deliveries",
    module: "Sales",
    title: "Dispatch notes against the order",
    description:
      "Goods sent to customers with carrier and LR number, showing what is still to dispatch, what is in transit and what has been received and invoiced.",
    highlights: [
      "To dispatch, in transit, delivered and returned",
      "Carrier and LR number captured per dispatch",
      "Invoiced flag so nothing ships without billing",
    ],
    image: `${IMG}/sales-deliveries.webp`,
    url: "app.deetzo.com/#/sales/deliveries",
    hotspots: [],
  },
  {
    id: "sales-payments",
    icon: Wallet,
    label: "Payments Received",
    module: "Sales",
    title: "Receipts matched to the invoices they clear",
    description:
      "Money in, by mode and customer, applied against invoices with TDS withheld and advances on account tracked separately.",
    highlights: [
      "Receipts by UPI, bank transfer and the rest",
      "TDS deducted by customers held apart",
      "Advances on account, ready to apply",
    ],
    image: `${IMG}/sales-payments.webp`,
    url: "app.deetzo.com/#/sales/payments",
    hotspots: [],
  },
  {
    id: "sales-eway-bills",
    icon: Waypoints,
    label: "E-Way Bills",
    module: "Sales",
    title: "E-way bills against finalised documents",
    description:
      "Goods in movement, drafted from the invoice or challan they belong to, ready to file once the business links its e-way bill portal account.",
    highlights: [
      "Drafted straight from the finalised document",
      "Draft, generated, failed and cancelled states",
      "Connects to the government portal for filing",
    ],
    image: `${IMG}/sales-eway-bills.webp`,
    url: "app.deetzo.com/#/sales/eway-bills",
    hotspots: [],
  },
  {
    id: "sales-customers",
    icon: UserSquare,
    label: "Customers",
    module: "Sales",
    title: "Customers, categorised, with balances",
    description:
      "The customer master with GSTIN, city and state, tagged by type — retail, contractor, architect, reseller — and carrying the balance each one owes.",
    highlights: [
      "25 customers, 17 carrying an outstanding balance",
      "Filter by category: retail, contractor, architect, interior designer, reseller",
      "GSTIN and place of supply held per customer",
    ],
    image: `${IMG}/sales-customers.webp`,
    url: "app.deetzo.com/#/sales/customers",
    hotspots: [],
  },

  // ───────────────────────────── Purchases
  {
    id: "purchases",
    icon: ShoppingCart,
    label: "Purchase Orders",
    module: "Purchases",
    title: "POs with approvals and receipt progress",
    description:
      "Every purchase order with its approval state, how much has been received against it, and the payment status — plus what is already past its expected date.",
    highlights: [
      "63 POs, 31 open, ₹3.1L active value",
      "Draft, submitted, approved and rejected flow",
      "Receipt progress bar on every order",
    ],
    image: `${IMG}/purchases.webp`,
    url: "app.deetzo.com/#/purchases",
    hotspots: [],
  },
  {
    id: "purchase-requisitions",
    icon: ClipboardCheck,
    label: "Requisitions",
    module: "Purchases",
    title: "Ask before you buy",
    description:
      "Internal requests raised against a work order or department, moving through sourcing — inquiry sent, quotes received, converted to a PO.",
    highlights: [
      "44 requisitions, 36 already ordered and closed",
      "Linked to the work order or sales order that needs the material",
      "Inquiry sent and quotes received tracked per line",
    ],
    image: `${IMG}/purchase-requisitions.webp`,
    url: "app.deetzo.com/#/purchases/requisitions",
    hotspots: [],
  },
  {
    id: "vendor-bills",
    icon: FileText,
    label: "Vendor Bills",
    module: "Purchases",
    title: "Supplier invoices, payables and due dates",
    description:
      "Bills matched to their purchase order with outstanding amounts, due dates and input-tax-credit eligibility, so nothing slips past its payment date unnoticed.",
    highlights: [
      "Open, partially paid, paid and cancelled",
      "ITC eligibility flagged per bill",
      "Overdue payables surfaced up top",
    ],
    image: `${IMG}/vendor-bills.webp`,
    url: "app.deetzo.com/#/purchases/bills",
    hotspots: [],
  },
  {
    id: "purchase-expenses",
    icon: Wallet,
    label: "Expenses",
    module: "Purchases",
    title: "Operating spend, and what is re-billable",
    description:
      "Expenses by category and vendor with tax split out, marked billable where the cost gets passed on to a customer.",
    highlights: [
      "Taxable, GST and total on every expense",
      "Unbilled billable spend surfaced separately",
      "Recurring expenses set up once",
    ],
    image: `${IMG}/purchase-expenses.webp`,
    url: "app.deetzo.com/#/purchases/expenses",
    hotspots: [],
  },
  {
    id: "purchase-payments",
    icon: Wallet,
    label: "Payments Made",
    module: "Purchases",
    title: "Money out, against vendor bills",
    description:
      "Payments applied to supplier bills by mode and reference, with advances on account kept apart until they are allocated.",
    highlights: [
      "Paid this period and across the current view",
      "Bank transfer, UPI and cash with reference numbers",
      "Advances on account, unapplied to bills",
    ],
    image: `${IMG}/purchase-payments.webp`,
    url: "app.deetzo.com/#/purchases/payments",
    hotspots: [],
  },
  {
    id: "suppliers",
    icon: Building2,
    label: "Suppliers",
    module: "Purchases",
    title: "Vendors, terms and what you owe them",
    description:
      "The supplier master with GSTIN, category and payment terms, carrying the payable balance against each one and flagging MSME registration.",
    highlights: [
      "Payable outstanding across suppliers",
      "MSME registered vendors flagged for payment terms",
      "Carriers kept as their own category",
    ],
    image: `${IMG}/suppliers.webp`,
    url: "app.deetzo.com/#/purchases/suppliers",
    hotspots: [],
  },

  // ───────────────────────────── Inventory
  {
    id: "inventory",
    icon: Boxes,
    label: "Items",
    module: "Inventory",
    title: "One catalogue, stock by store",
    description:
      "Everything you buy, make and sell, with stock split across stores and work-in-progress, low-stock thresholds, and the total value sitting on the shelf.",
    highlights: [
      "247 items, 159 at or below threshold",
      "Stock shown per store, WIP kept separate",
      "Filter by nature: raw material, finished goods, imported",
    ],
    image: `${IMG}/inventory.webp`,
    url: "app.deetzo.com/#/catalog",
    hotspots: [],
  },
  {
    id: "inventory-movements",
    icon: Activity,
    label: "Stock Movements",
    module: "Inventory",
    title: "Every movement, with its reason",
    description:
      "A running ledger of stock in and out — goods receipts, opening stock, corrections and issues to production, each backfilled to the document that caused it.",
    highlights: [
      "500 movements, filterable by reason and period",
      "Goods receipt, correction, issue to production, opening stock",
      "Each line traced to its PO, GRN or work order",
    ],
    image: `${IMG}/inventory-movements.webp`,
    url: "app.deetzo.com/#/catalog/stock-movements",
    hotspots: [],
  },
  {
    id: "inventory-reorder",
    icon: ShoppingCart,
    label: "Reorder Suggestions",
    module: "Inventory",
    title: "What to buy, grouped by supplier",
    description:
      "Items below their reorder point, with a suggested quantity that accounts for safety stock, what is already on order and the supplier's minimum order quantity.",
    highlights: [
      "Suggested quantity = reorder point + safety stock − current",
      "Grouped by preferred supplier, ready to raise draft POs",
      "Items with no preferred supplier called out",
    ],
    image: `${IMG}/inventory-reorder.webp`,
    url: "app.deetzo.com/#/catalog/reorder",
    hotspots: [],
  },

  // ───────────────────────────── Production Control
  {
    id: "bom",
    icon: Network,
    label: "Bill of Materials",
    module: "Production Control",
    title: "Define it once, before it hits the floor",
    description:
      "Materials and operations per product with revisions and approval state, costed per batch and checked against live stock so shortages show before release.",
    highlights: [
      "133 BOMs, 131 approved and live",
      "85 flagged with a stock shortage",
      "Revisions, operations and work centres per product",
    ],
    image: `${IMG}/bom.webp`,
    url: "app.deetzo.com/#/bom",
    hotspots: [],
  },
  {
    id: "work-orders",
    icon: Factory,
    label: "Work Orders",
    module: "Production Control",
    title: "The floor, finished goods down to sub-assemblies",
    description:
      "Work orders nested under the finished good they build, each with quantity, due date, live progress and floor status — and a count of what is running late.",
    highlights: [
      "429 work orders, 123 running late, 61 drafts to release",
      "Sub-assemblies nested under their finished good",
      "Table or board view, whichever suits the shift",
    ],
    image: `${IMG}/work-orders.webp`,
    url: "app.deetzo.com/#/work-orders",
    hotspots: [],
  },
  {
    id: "quality-overview",
    icon: Gauge,
    label: "Quality Overview",
    module: "Production Control",
    title: "First-pass yield, and what is holding stock",
    description:
      "Yield and rejection trends over 30 days, pass rate by inspection type and by QC gate, top defect codes and a supplier scorecard — with anything needing attention called out.",
    highlights: [
      "93% first-pass yield, up 13.3 points on the prior period",
      "Pass rate by inspection type and by QC gate",
      "Quarantined quantity and open NCRs",
    ],
    image: `${IMG}/quality-overview.webp`,
    url: "app.deetzo.com/#/production/quality",
    hotspots: [],
  },
  {
    id: "inspections",
    icon: ClipboardCheck,
    label: "Inspection Worklist",
    module: "Production Control",
    title: "One queue for every inspection",
    description:
      "Incoming, in-process and final inspections in a single worklist, each carrying its source document, lot, sample size and inspector, with assign and start in the row.",
    highlights: [
      "291 inspections, sample size resolved from the template",
      "Pending, in progress, passed, failed and on hold",
      "Traced to the PO, GRN or work order behind it",
    ],
    image: `${IMG}/inspections.webp`,
    url: "app.deetzo.com/#/production/inspections",
    hotspots: [],
  },
  {
    id: "ncr",
    icon: FileWarning,
    label: "Non-Conformance",
    module: "Production Control",
    title: "Quarantine, and the decision that follows",
    description:
      "Non-conformance reports with severity, quantity held out of stock and the source that raised them, each waiting on a disposition — rework, scrap or use as is.",
    highlights: [
      "Open, awaiting disposition, critical and closed",
      "Quantity quarantined out of sellable stock",
      "Raised from inspection, job-work return or the floor",
    ],
    image: `${IMG}/ncr.webp`,
    url: "app.deetzo.com/#/production/ncr",
    hotspots: [],
  },
  {
    id: "control-points",
    icon: Waypoints,
    label: "Control Points",
    module: "Production Control",
    title: "Gates across the five stages",
    description:
      "Where quality is checked — receipt, first article, in-process, final and pre-dispatch — what each gate binds to, how often it fires and what happens when it fails.",
    highlights: [
      "One gate per stage, from receipt to pre-dispatch",
      "Blocking gates hold the next step on a fail",
      "Skip-lot relaxes checks after a clean run",
    ],
    image: `${IMG}/control-points.webp`,
    url: "app.deetzo.com/#/production/control-points",
    hotspots: [],
  },
  {
    id: "quality-templates",
    icon: FileCog,
    label: "Quality Templates",
    module: "Production Control",
    title: "Reusable specs, versioned",
    description:
      "Inspection specifications bound to what they should check, with parameters, sample size and acceptance limits — versioned so a spec change never rewrites history.",
    highlights: [
      "Quantitative parameters with sample and allowance",
      "Bound to a product, or flagged as never triggering",
      "Versioned, with active and draft states",
    ],
    image: `${IMG}/quality-templates.webp`,
    url: "app.deetzo.com/#/production/quality-templates",
    hotspots: [],
  },

  // ───────────────────────────── Books
  {
    id: "books",
    icon: Landmark,
    label: "Books & Accounting",
    module: "Books",
    title: "Statements that post themselves",
    description:
      "Balance sheet, P&L, trial balance, journal and fixed assets, built from the invoices, bills, payments and stock movements you already raise — with a running check that the books balance.",
    highlights: [
      "Balance sheet, P&L, trial balance, journal, banking and fixed assets",
      "A GST-aware chart of accounts, extendable with your own",
      "Figures masked in this tour — your books stay yours",
    ],
    image: `${IMG}/books.webp`,
    url: "app.deetzo.com/#/books",
    hotspots: [],
  },

  // ───────────────────────────── Workspace
  {
    id: "tasks",
    icon: ListChecks,
    label: "Tasks",
    module: "Workspace",
    title: "Team tasks, with the deadlines that matter",
    description:
      "Every task with its lead, project, assignee, priority and deadline — and counts of what is open, overdue, due this week and owned by nobody.",
    highlights: [
      "32 tasks, 26 active, 6 past their deadline",
      "20 unassigned, surfaced rather than buried",
      "Linked to the project or CRM lead that spawned them",
    ],
    image: `${IMG}/tasks.webp`,
    url: "app.deetzo.com/#/tasks",
    taskTabs: true,
    hotspots: [],
  },
  {
    id: "tasks-board",
    icon: KanbanSquare,
    label: "Task Board",
    module: "Workspace",
    title: "The same tasks, as a board",
    description:
      "Pending, in progress, on hold, in review and completed as columns, with assignee and deadline on the card — drag between columns to move the work.",
    highlights: [
      "Five columns from pending to completed",
      "Assignee, priority and deadline on every card",
      "Overdue deadlines flagged in red",
    ],
    image: `${IMG}/tasks-board.webp`,
    url: "app.deetzo.com/#/tasks",
    taskTabs: true,
    hotspots: [],
  },
  {
    id: "tasks-dashboard",
    icon: Activity,
    label: "Task Analytics",
    module: "Workspace",
    title: "Who is carrying what",
    description:
      "Completion rate over time, a status breakdown, deadline compliance, and assigned-versus-done per person so workload imbalance shows up early.",
    highlights: [
      "Completed and ongoing tasks by month",
      "Deadline compliance and on-time rate",
      "Assigned, done and percent done per team member",
    ],
    image: `${IMG}/tasks-dashboard.webp`,
    url: "app.deetzo.com/#/tasks",
    taskTabs: true,
    hotspots: [],
  },
  {
    id: "projects",
    icon: FolderKanban,
    label: "Projects",
    module: "Workspace",
    title: "Projects over the tasks beneath them",
    description:
      "Projects with owner, progress, task and milestone counts and open issues, so a slipping project is visible before the deadline arrives.",
    highlights: [
      "Active, on hold and completed, with average progress",
      "Tasks and milestones counted per project",
      "Open issues and due dates flagged",
    ],
    image: `${IMG}/projects.webp`,
    url: "app.deetzo.com/#/projects",
    hotspots: [],
  },
];

export default function ProductTour() {
  const [index, setIndex] = useState(0);
  // The caption fades in when the screen changes, not on first load, where the
  // fade would only delay the first text a visitor can read.
  const [moved, setMoved] = useState(false);
  // `wantsPlay` is the visitor's intent, undecided (null) until the tour first
  // scrolls into view. Autoplay then starts unless the visitor prefers reduced
  // motion or has already picked a screen (a click or a deep link). It only
  // runs while the tour is on screen.
  const [wantsPlay, setWantsPlay] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const playing = (wantsPlay ?? false) && inView;
  const frameRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const node = frameRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInView(visible);
        if (visible) {
          setWantsPlay(
            (p) =>
              p ??
              !window.matchMedia("(prefers-reduced-motion: reduce)").matches
          );
        }
      },
      { threshold: 0.25 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const goTo = useCallback((i: number, manual = true) => {
    setIndex(((i % stops.length) + stops.length) % stops.length);
    setMoved(true);
    if (manual) setWantsPlay(false);
  }, []);

  // Deep links: /demo#crm opens the tour on that screen, paused. The URL is
  // an external system; it is read once on mount and again on hash changes.
  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#", "");
      const i = id ? stops.findIndex((s) => s.id === id) : -1;
      if (i >= 0) goTo(i);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [goTo]);

  const goToId = useCallback(
    (id: string) => {
      const i = stops.findIndex((s) => s.id === id);
      if (i !== -1) goTo(i);
    },
    [goTo]
  );

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % stops.length);
      setMoved(true);
    }, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing]);

  // Arrow keys are handled on the tour container, not on window, so they only
  // apply when focus is actually inside the tour.
  const onKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      goTo(index + (e.key === "ArrowRight" ? 1 : -1));
    },
    [goTo, index]
  );

  const swipeRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const onPointerDown = useCallback((e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") return; // don't turn a click-drag into a jump
    swipeRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
  }, []);
  const onPointerUp = useCallback(
    (e: ReactPointerEvent) => {
      const start = swipeRef.current;
      swipeRef.current = null;
      if (!start || start.id !== e.pointerId) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.5) return; // a scroll, not a swipe
      goTo(index + (dx < 0 ? 1 : -1));
    },
    [goTo, index]
  );
  const onPointerCancel = useCallback(() => {
    swipeRef.current = null;
  }, []);

  // Keep the active chip in view in whichever rail is scrollable: the
  // horizontal strip on mobile, the module column on desktop. Scrolls the rail
  // itself, never the page.
  const railColRef = useRef<HTMLDivElement | null>(null);
  const railStripRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const chip = chipRefs.current[stops[index].id];
    if (!chip) return;
    const behavior: ScrollBehavior = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
      ? "auto"
      : "smooth";

    const strip = railStripRef.current;
    if (strip && strip.scrollWidth > strip.clientWidth + 1) {
      const stripBox = strip.getBoundingClientRect();
      const chipBox = chip.getBoundingClientRect();
      const delta =
        chipBox.left - stripBox.left - (stripBox.width - chipBox.width) / 2;
      strip.scrollTo({ left: strip.scrollLeft + delta, behavior });
    }

    const col = railColRef.current;
    if (col && col.scrollHeight > col.clientHeight + 1) {
      const colBox = col.getBoundingClientRect();
      const chipBox = chip.getBoundingClientRect();
      const delta =
        chipBox.top - colBox.top - (colBox.height - chipBox.height) / 2;
      col.scrollTo({ top: col.scrollTop + delta, behavior });
    }
  }, [index]);

  const stop = stops[index];
  const hotspots: Hotspot[] = [
    ...stop.hotspots,
    ...(stop.crmTabs ? crmTabsFor(stop.id) : []),
    ...(stop.taskTabs ? taskTabsFor(stop.id) : []),
  ];

  return (
    <div
      role="region"
      aria-label="Interactive Deetzo product tour"
      aria-describedby="tour-keyboard-help"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-8 items-start rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-white"
    >
      <p id="tour-keyboard-help" className="sr-only">
        A guided tour of {stops.length} Deetzo screens. With the tour focused,
        press the left and right arrow keys to move between screens; on a touch
        device, swipe the screenshot.
      </p>

      {/* Stop navigation — grouped by module on desktop, chips on mobile */}
      <div
        ref={railColRef}
        className="min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto"
      >
        <div
          ref={railStripRef}
          className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {stops.map((s, i) => (
            <Fragment key={s.id}>
              {(i === 0 || stops[i - 1].module !== s.module) && (
                <div className="hidden lg:block px-1 pt-3 pb-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted first:pt-0">
                  {s.module}
                </div>
              )}
              <button
                ref={(el) => {
                  chipRefs.current[s.id] = el;
                }}
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === index ? "step" : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-left shrink-0 lg:shrink lg:w-full transition-all ${
                  i === index
                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                    : "bg-white border border-slate-200 text-muted hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <s.icon
                  className={`h-5 w-5 shrink-0 ${
                    i === index ? "text-white" : "text-primary"
                  }`}
                />
                <span className="text-sm font-medium whitespace-nowrap lg:whitespace-normal">
                  {s.label}
                </span>
              </button>
            </Fragment>
          ))}
        </div>
      </div>

      {/* Stage */}
      <div className="min-w-0">
        {/* Caption + controls sit above the frame so title and screen are
            always on screen together, even on a laptop */}
        <div className="mb-5 grid md:grid-cols-[1fr_auto] gap-4 items-start">
          <div key={stop.id} className={moved ? "tour-fade-up" : undefined}>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">
              {stop.module} · Step {index + 1} of {stops.length}
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold text-foreground">
              {stop.title}
            </h2>
            <p className="mt-1.5 text-muted leading-relaxed max-w-2xl">
              {stop.description}
            </p>
          </div>

          <div className="flex items-center gap-2 md:mt-1">
            <button
              type="button"
              onClick={() => setWantsPlay(!playing)}
              aria-label={playing ? "Pause tour" : "Play tour"}
              className="h-10 w-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-colors"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous screen"
              className="h-10 w-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-muted hover:text-primary hover:border-primary/40 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next screen"
              className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary-dark transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Browser frame */}
        <div className="rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/50 border border-slate-200/80 bg-white">
          <div className="bg-slate-100 px-4 py-2.5 flex items-center gap-3 border-b border-slate-200/60">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="bg-white rounded-full px-4 py-1 text-xs text-muted border border-slate-200 truncate max-w-xs">
                {stop.url}
              </div>
            </div>
            {hotspots.length > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                <MousePointerClick className="h-3.5 w-3.5 text-primary" />
                Pulsing dots jump to related screens
              </div>
            )}
          </div>
          <div
            ref={frameRef}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            className="relative aspect-[3010/1720] bg-slate-50 touch-pan-y"
          >
            {/* Only the current screen and its neighbours are mounted, so the
                page never downloads all 35 screens at once. The neighbours are
                preloaded for the crossfade, at low priority so they never
                hold up the visible one, and stay in the browser cache. */}
            {stops.map((s, i) => {
              const near =
                Math.abs(i - index) <= 1 ||
                (index === 0 && i === stops.length - 1) ||
                (index === stops.length - 1 && i === 0);
              if (!near) return null;
              return (
                <img
                  key={s.id}
                  {...screenshotSources(s.image)}
                  alt={`Deetzo — ${s.title}`}
                  width={1600}
                  height={914}
                  decoding="async"
                  fetchPriority={i === index ? "high" : "low"}
                  className={`pointer-events-none absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-500 ease-out ${
                    i === index ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
                  }`}
                />
              );
            })}

            {/* In-screenshot hotspots: glowing dots for content, quiet hover
                regions for the in-app tab bars */}
            {hotspots.map((h) => (
              <button
                key={`${stop.id}-${h.target}-${h.left}-${h.top}`}
                type="button"
                onClick={() => goToId(h.target)}
                aria-label={`Go to ${h.label}`}
                title={h.label}
                className="group/hs absolute z-10 rounded-lg border-2 border-transparent hover:border-primary/70 hover:bg-primary/10 transition-colors"
                style={{
                  left: `${h.left}%`,
                  top: `${h.top}%`,
                  width: `${h.width}%`,
                  height: `${h.height}%`,
                }}
              >
                {h.pulse !== false && (
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 animate-ping motion-reduce:animate-none" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-primary ring-2 ring-white" />
                  </span>
                )}
                {/* Tooltip */}
                <span
                  className={`pointer-events-none absolute whitespace-nowrap rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white opacity-0 group-hover/hs:opacity-100 transition-opacity shadow-lg ${
                    h.pulse === false
                      ? "left-1/2 -translate-x-1/2 top-full mt-2"
                      : "left-1/2 -translate-x-1/2 -top-8"
                  }`}
                >
                  {h.label} →
                </span>
              </button>
            ))}
          </div>
          {/* Autoplay progress */}
          <div className="h-1 bg-slate-100">
            {playing && (
              <div
                key={`${stop.id}-progress`}
                className="h-full bg-primary"
                style={{ animation: `tour-progress ${AUTOPLAY_MS}ms linear both` }}
              />
            )}
          </div>
        </div>

        {/* What to notice on this screen */}
        <ul
          key={`${stop.id}-highlights`}
          className={`${moved ? "tour-fade-up " : ""}mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2`}
        >
          {stop.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
