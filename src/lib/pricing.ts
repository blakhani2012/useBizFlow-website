/**
 * Plans, module prices and the maths behind the pricing page.
 *
 * Only monthly prices are written down; quarterly and yearly are worked out
 * from them. Module prices mirror the app's own price list
 * (functions/billing_settings_logic.js, DEFAULT_CATALOG), so change both.
 */

export type BillingPeriod = "month" | "quarter" | "year";
export type AddOnPlanId = "basic" | "pro";
export type ModuleId =
  | "crm"
  | "projects"
  | "books"
  | "reports"
  | "manufacturing"
  | "hr"
  | "payroll"
  | "campaigns"
  | "emailSync"
  | "ai";

export const GST_PERCENT = 18;

/** Monthly price of each user above the number a plan includes. */
export const EXTRA_USER_MONTHLY = 500;

export const billingPeriods: {
  id: BillingPeriod;
  label: string;
  saving?: string;
}[] = [
  { id: "month", label: "Monthly" },
  { id: "quarter", label: "Quarterly", saving: "Save 5%" },
  { id: "year", label: "Yearly", saving: "2 months free" },
];

const MONTHS: Record<BillingPeriod, number> = { month: 1, quarter: 3, year: 12 };

export const addOnPlans: Record<
  AddOnPlanId,
  { name: string; monthly: number; users: number; includes: ModuleId[] }
> = {
  basic: { name: "Basic", monthly: 2500, users: 5, includes: [] },
  pro: {
    name: "Pro",
    monthly: 9800,
    users: 20,
    includes: ["crm", "projects", "books", "reports"],
  },
};

export type AddOn = {
  id: ModuleId;
  name: string;
  description: string;
  monthly: number;
  /** A module this one only works on top of. Picking this picks that too. */
  requires?: ModuleId;
  perMailbox?: boolean;
};

export const addOns: AddOn[] = [
  {
    id: "crm",
    name: "CRM",
    description: "Leads, follow-ups, contacts, quotations, cases, digital cards",
    monthly: 1000,
  },
  {
    id: "projects",
    name: "Projects",
    description: "Projects and their tasks",
    monthly: 1000,
  },
  {
    id: "books",
    name: "Books & Accounting",
    description: "Chart of accounts, journal, trial balance, P&L, balance sheet",
    monthly: 800,
  },
  {
    id: "reports",
    name: "Advanced Reports",
    description: "The full reports library",
    monthly: 500,
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Quality",
    description:
      "BOMs, work orders, production planning, inspections, NCR, lot traceability",
    monthly: 1200,
  },
  {
    id: "hr",
    name: "HR",
    description:
      "Employees, attendance, leave, expense claims, recruitment, performance",
    monthly: 1000,
  },
  {
    id: "payroll",
    name: "Payroll",
    description: "Salary structures, pay runs, payslips, PF/ESI/PT/TDS",
    monthly: 1000,
    requires: "hr",
  },
  {
    id: "campaigns",
    name: "Campaigns",
    description: "Bulk email campaigns, 5,000 emails a month",
    monthly: 1500,
    requires: "crm",
  },
  {
    id: "emailSync",
    name: "Email Sync",
    description: "Mailbox sync and shared inbox",
    monthly: 200,
    perMailbox: true,
  },
  {
    id: "ai",
    name: "AI Assistant",
    description: "Deal review, meeting prep, reply drafts",
    monthly: 500,
    requires: "crm",
  },
];

export const addOnName = (id: ModuleId) =>
  addOns.find((a) => a.id === id)?.name ?? id;

/** Price for one whole period: a quarter is 5% off, a year is 10 months. */
export function periodPrice(monthly: number, period: BillingPeriod): number {
  if (period === "quarter") return Math.round(monthly * 285) / 100;
  if (period === "year") return monthly * 10;
  return monthly;
}

/** What a period price works out to per month, to the nearest rupee. */
export const perMonth = (monthly: number, period: BillingPeriod) =>
  Math.round(periodPrice(monthly, period) / MONTHS[period]);

/** Saved over the period against paying monthly. */
export const periodSaving = (monthly: number, period: BillingPeriod) =>
  monthly * MONTHS[period] - periodPrice(monthly, period);

/**
 * The add-ons a plan is charged for: what was ticked, plus anything those
 * need, less what the plan already includes. In price-list order.
 */
export function chargedAddOns(picked: ModuleId[], plan: AddOnPlanId): AddOn[] {
  const needed = new Set<ModuleId>(picked);
  for (const a of addOns) {
    if (needed.has(a.id) && a.requires) needed.add(a.requires);
  }
  return addOns.filter(
    (a) => needed.has(a.id) && !addOnPlans[plan].includes.includes(a.id)
  );
}

/** Ticks or unticks a module. Unticking one drops whatever depends on it. */
export function toggleAddOn(
  picked: ModuleId[],
  id: ModuleId,
  plan: AddOnPlanId
): ModuleId[] {
  const on = chargedAddOns(picked, plan).some((a) => a.id === id);
  if (!on) return [...picked, id];
  return picked.filter(
    (p) => p !== id && addOns.find((a) => a.id === p)?.requires !== id
  );
}

/** Users above what the plan includes; these are charged one by one. */
export const extraUsers = (plan: AddOnPlanId, teamSize: number) =>
  Math.max(0, teamSize - addOnPlans[plan].users);

export function priceSummary(
  plan: AddOnPlanId,
  picked: ModuleId[],
  period: BillingPeriod,
  teamSize: number = addOnPlans[plan].users
) {
  const lines = chargedAddOns(picked, plan).map((addOn) => ({
    addOn,
    price: periodPrice(addOn.monthly, period),
  }));
  const planPrice = periodPrice(addOnPlans[plan].monthly, period);
  const extra = extraUsers(plan, teamSize);
  const extraPrice = extra * periodPrice(EXTRA_USER_MONTHLY, period);
  const subtotal = lines.reduce((sum, l) => sum + l.price, planPrice + extraPrice);
  const gst = Math.round(subtotal * GST_PERCENT) / 100;
  return { planPrice, extra, extraPrice, lines, subtotal, gst, total: subtotal + gst };
}

/** ₹1,30,000, or ₹2,308.50 when there are paise. */
export function formatRupees(amount: number): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

/**
 * Contact link that carries the plan, billing period and add-ons, plus the
 * team size when it is above what the plan includes.
 */
export function enquiryHref(
  plan: AddOnPlanId,
  picked: ModuleId[],
  period: BillingPeriod,
  teamSize: number = addOnPlans[plan].users
): string {
  const billing = billingPeriods.find((p) => p.id === period)!.label.toLowerCase();
  const items = [
    `${addOnPlans[plan].name} plan (${billing})`,
    ...(extraUsers(plan, teamSize) > 0 ? [`${teamSize} users`] : []),
    ...chargedAddOns(picked, plan).map((a) => a.name),
  ];
  return contactHref(items.join(", "));
}

/** Title and description of /pricing, shared by its metadata and structured data. */
export const pricingPageTitle = "Pricing — Basic, Pro and Customize Plans | Deetzo";
export const pricingPageDescription = `Basic is ${formatRupees(addOnPlans.basic.monthly)} a month for up to ${addOnPlans.basic.users} users and Pro is ${formatRupees(addOnPlans.pro.monthly)} for up to ${addOnPlans.pro.users}. Or we customize Deetzo for your business. Prices exclude GST.`;

export const contactHref = (modules: string) =>
  `/contact?interest=${encodeURIComponent("Custom Pricing")}&modules=${encodeURIComponent(modules)}`;
