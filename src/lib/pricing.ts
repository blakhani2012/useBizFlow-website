/**
 * The maths behind the plans and prices shown on this site.
 *
 * No price is written here: they come from the plans published in the app's
 * super-admin console (src/lib/plans.ts). The names and descriptions of the
 * modules are this site's own copy; the keys are the app's module keys.
 */

export type BillingPeriod = "month" | "quarter" | "year";

export type Currency = "INR" | "USD";

/** Prices by the app's cycle names. A missing one is not sold. */
export type Prices = { monthly?: number; quarterly?: number; annual?: number };

/** A price as published, or as shown to a visitor in their currency. */
type Published = Partial<Record<Currency, Prices>>;

export type Plan<P = Prices> = {
  planId: string;
  version: number;
  name: string;
  tagline: string;
  badge: string;
  bullets: string[];
  saleMode: "online" | "contact";
  modules: string[];
  users: number | null;
  prices: P;
  extraUser: P;
  addOns: Record<string, P>;
};

/** What the super-admin console publishes: every plan in every currency. */
export type PublishedPlans = { gstPercent: number; plans: Plan<Published>[] };

/** The same for one visitor: prices in their currency, and GST only in rupees. */
export type PlansData = {
  currency: Currency;
  gstPercent: number;
  plans: Plan[];
};

/** Rupees in India, US dollars elsewhere, as the app charges. */
export const currencyFor = (country: string): Currency =>
  country === "IN" ? "INR" : "USD";

export function plansIn(d: PublishedPlans, currency: Currency): PlansData {
  const of = (p: Published | undefined) => p?.[currency] ?? {};
  return {
    currency,
    gstPercent: currency === "INR" ? d.gstPercent : 0,
    plans: d.plans.map((p) => ({
      ...p,
      prices: of(p.prices),
      extraUser: of(p.extraUser),
      addOns: Object.fromEntries(Object.entries(p.addOns).map(([k, v]) => [k, of(v)])),
    })),
  };
}

export const billingPeriods: { id: BillingPeriod; label: string }[] = [
  { id: "month", label: "Monthly" },
  { id: "quarter", label: "Quarterly" },
  { id: "year", label: "Yearly" },
];

/** What the app calls each period. */
export const CYCLE = {
  month: "monthly",
  quarter: "quarterly",
  year: "annual",
} as const;

const MONTHS: Record<BillingPeriod, number> = { month: 1, quarter: 3, year: 12 };

type ModuleInfo = {
  name: string;
  description: string;
  /** A module this one only works on top of. Picking this picks that too. */
  requires?: string;
  perMailbox?: boolean;
};

/** In the order they are listed. */
export const moduleInfo: Record<string, ModuleInfo> = {
  sales: {
    name: "Sales & Invoicing",
    description: "Sales orders, deliveries, GST invoices and payments",
  },
  inventory: {
    name: "Inventory",
    description: "Items, live stock, warehouses and transfers",
  },
  purchases: {
    name: "Purchases",
    description: "Purchase orders, goods receipts and vendor bills",
  },
  crm: {
    name: "CRM",
    description: "Leads, follow-ups, contacts, quotations, cases, digital cards",
  },
  projects: { name: "Projects", description: "Projects and their tasks" },
  tasks: { name: "Tasks", description: "Task board for your team's daily work" },
  documents: { name: "Documents", description: "Document library for your files" },
  books: {
    name: "Books & Accounting",
    description: "Chart of accounts, journal, trial balance, P&L, balance sheet",
  },
  reportsAdvanced: {
    name: "Advanced Reports",
    description: "The full reports library",
  },
  manufacturing: {
    name: "Manufacturing & Quality",
    description:
      "BOMs, work orders, production planning, inspections, NCR, lot traceability",
    requires: "inventory",
  },
  hr: {
    name: "HR",
    description:
      "Employees, attendance, leave, expense claims, recruitment, performance",
  },
  payroll: {
    name: "Payroll",
    description: "Salary structures, pay runs, payslips, PF/ESI/PT/TDS",
    requires: "hr",
  },
  campaigns: {
    name: "Campaigns",
    description: "Bulk email campaigns, 5,000 emails a month",
    requires: "crm",
  },
  emailSync: {
    name: "Email Sync",
    description: "Mailbox sync and shared inbox",
    perMailbox: true,
  },
  ai: {
    name: "AI Assistant",
    description: "Deal review, meeting prep, reply drafts",
    requires: "crm",
  },
};

/** In every plan, so the app does not list them in a plan's own modules. */
export const ALWAYS_INCLUDED = ["tasks", "documents"];

export const moduleName = (key: string) => moduleInfo[key]?.name ?? key;

/** Price for one whole period, or undefined when it is not sold. */
export const priceOf = (p: Prices | undefined, period: BillingPeriod) =>
  p?.[CYCLE[period]];

/** Plans sold online in the visitor's currency. */
export const onlinePlans = (d: PlansData) =>
  d.plans.filter(
    (p) =>
      p.saleMode === "online" &&
      billingPeriods.some((b) => priceOf(p.prices, b.id) !== undefined)
  );

/** Priced on request: sold that way, or not priced in the visitor's currency. */
export const isByQuote = (p: Plan) =>
  p.saleMode === "contact" ||
  billingPeriods.every((b) => priceOf(p.prices, b.id) === undefined);

/** The periods at least one plan is sold for. */
export const periodsSold = (d: PlansData) =>
  billingPeriods.filter((b) =>
    onlinePlans(d).some((p) => priceOf(p.prices, b.id) !== undefined)
  );

/** What a period price works out to per month, to the nearest rupee or cent. */
export function perMonth(d: PlansData, price: number, period: BillingPeriod) {
  const parts = d.currency === "INR" ? 1 : 100;
  return Math.round((price / MONTHS[period]) * parts) / parts;
}

/** Saved over the period against paying monthly; 0 when there is nothing to compare. */
export function periodSaving(p: Prices, period: BillingPeriod): number {
  const month = priceOf(p, "month");
  const price = priceOf(p, period);
  if (month === undefined || price === undefined) return 0;
  return Math.max(0, month * MONTHS[period] - price);
}

/** "2 months free" or "Save 5%", when every online plan saves at least that. */
export function periodBadge(d: PlansData, period: BillingPeriod): string | null {
  const shares = onlinePlans(d)
    .filter((p) => priceOf(p.prices, period) !== undefined)
    .map(
      (p) =>
        periodSaving(p.prices, period) /
        ((priceOf(p.prices, "month") ?? 0) * MONTHS[period] || Infinity)
    );
  // The smallest saving, so no plan is promised more than it gives.
  const least = shares.length ? Math.min(...shares) : 0;
  const months = least * MONTHS[period];
  if (months >= 1 && Math.abs(months - Math.round(months)) < 0.001) {
    const n = Math.round(months);
    return `${n} month${n === 1 ? "" : "s"} free`;
  }
  const percent = Math.floor(least * 100 + 1e-6);
  return percent > 0 ? `Save ${percent}%` : null;
}

/** The picked add-ons with what they need, less what the plan has or does not sell. */
export function chargedAddOns(picked: string[], plan: Plan): string[] {
  const needed = new Set<string>();
  const add = (k: string) => {
    if (needed.has(k) || !plan.addOns[k]) return;
    needed.add(k);
    const on = moduleInfo[k]?.requires;
    if (on) add(on);
  };
  picked.forEach(add);
  return moduleOrder([...needed]).filter((k) => !plan.modules.includes(k));
}

/** [keys] in the order this site lists modules; ones it does not know go last. */
export function moduleOrder(keys: string[]): string[] {
  const order = Object.keys(moduleInfo);
  const at = (k: string) => (order.includes(k) ? order.indexOf(k) : order.length);
  return [...keys].sort((a, b) => at(a) - at(b));
}

/** Ticks or unticks a module. Unticking one drops whatever depends on it. */
export function toggleAddOn(picked: string[], id: string, plan: Plan): string[] {
  if (!chargedAddOns(picked, plan).includes(id)) return [...picked, id];
  return picked.filter((p) => p !== id && moduleInfo[p]?.requires !== id);
}

/** Null when the plan is not sold for this period. */
export function priceSummary(
  d: PlansData,
  plan: Plan,
  picked: string[],
  period: BillingPeriod,
  teamSize: number = plan.users ?? 1
) {
  const planPrice = priceOf(plan.prices, period);
  if (planPrice === undefined) return null;
  const lines = chargedAddOns(picked, plan).map((id) => ({
    id,
    price: priceOf(plan.addOns[id], period) ?? 0,
  }));
  const extra = Math.max(0, teamSize - (plan.users ?? teamSize));
  const extraPrice = extra * (priceOf(plan.extraUser, period) ?? 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price, planPrice + extraPrice);
  const gst = Math.round(subtotal * d.gstPercent) / 100;
  return { planPrice, extra, extraPrice, lines, subtotal, gst, total: subtotal + gst };
}

/** The cheapest way to buy [modules] by the month, or null when no plan sells them all. */
export function cheapestFor(d: PlansData, modules: string[]) {
  const options = onlinePlans(d)
    .filter((p) => modules.every((m) => p.modules.includes(m) || p.addOns[m]))
    .flatMap((plan) => {
      const summary = priceSummary(d, plan, modules, "month");
      return summary ? [{ plan, summary }] : [];
    });
  options.sort((a, b) => a.summary.subtotal - b.summary.subtotal);
  return options[0] ?? null;
}

/** ₹1,30,000, or ₹2,308.50 when there are paise. */
export const formatRupees = (amount: number) => formatPrice(amount, "INR");

/** formatRupees, or $1,200 and $8.50 in dollars. */
export function formatPrice(amount: number, currency: Currency): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  const [symbol, locale] = currency === "INR" ? ["₹", "en-IN"] : ["$", "en-US"];
  return `${symbol}${amount.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export const contactHref = (modules: string) =>
  `/contact?interest=${encodeURIComponent("Custom Pricing")}&modules=${encodeURIComponent(modules)}`;

/**
 * The plan sold by quote with nothing ticked: every module it can have is one
 * to pick, the always included ones too, so a visitor asks for just what they want.
 */
export const asPickable = (plan: Plan): Plan => ({
  ...plan,
  modules: [],
  addOns: {
    ...Object.fromEntries([...plan.modules, ...ALWAYS_INCLUDED].map((m) => [m, {}])),
    ...plan.addOns,
  },
});

/** The contact form, filled in with what a quote is wanted for. */
export const quoteHref = (plan: Plan, picked: string[], teamSize?: number) =>
  contactHref(
    [
      `${plan.name} plan`,
      ...(teamSize ? [`${teamSize} ${teamSize === 1 ? "user" : "users"}`] : []),
      ...chargedAddOns(picked, plan).map(moduleName),
    ].join(", ")
  );

/** The contact form, filled in with the selection. */
export function enquiryHref(
  plan: Plan,
  picked: string[],
  period: BillingPeriod,
  teamSize?: number
): string {
  const label = billingPeriods.find((p) => p.id === period)!.label.toLowerCase();
  return contactHref(
    [
      `${plan.name} plan (${label})`,
      ...(teamSize && teamSize > (plan.users ?? 0) ? [`${teamSize} users`] : []),
      ...chargedAddOns(picked, plan).map(moduleName),
    ].join(", ")
  );
}
