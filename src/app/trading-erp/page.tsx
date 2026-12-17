import type { Metadata } from "next";
import Link from "next/link";
import {
  demoHrefFor,
  IndustryCapabilities,
  IndustryCta,
  IndustryFaq,
  IndustryHero,
  industryMetadata,
  IndustryPriceCard,
  IndustrySteps,
} from "@/components/IndustrySections";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";
import {
  addOnPlans,
  addOns,
  enquiryHref,
  EXTRA_USER_MONTHLY,
  formatRupees,
  type ModuleId,
} from "@/lib/pricing";

// Prices come from src/lib/pricing.ts, so this page follows the pricing page.
const basic = addOnPlans.basic;
const fromPrice = formatRupees(basic.monthly);
const monthly = (id: ModuleId) =>
  formatRupees(addOns.find((a) => a.id === id)!.monthly);

const title = "Trading ERP Software for Wholesalers & Distributors | Deetzo";
const description = `Trading ERP for Indian wholesalers, distributors and importers: stock, purchases, GST invoices, e-way bills and landed cost. From ${fromPrice} a month + GST.`;

export const metadata: Metadata = industryMetadata(
  "/trading-erp",
  title,
  description,
  "Deetzo trading ERP software for wholesalers and distributors"
);

const demoHref = demoHrefFor("Sales, Inventory, Purchases");

const steps = [
  {
    title: "Purchase order",
    detail:
      "Raise it yourself or from a reorder suggestion. It is approved before it goes to the supplier.",
  },
  {
    title: "Goods receipt",
    detail:
      "Record what you accepted and what you rejected. After a part delivery, the balance stays open on the order.",
  },
  {
    title: "Stock",
    detail:
      "Accepted goods go into the store you choose, at the price you paid for them.",
  },
  {
    title: "Sales order",
    detail:
      "The customer's own price fills in, and Deetzo checks the order against their credit limit.",
  },
  {
    title: "Dispatch",
    detail:
      "The delivery challan goes with the goods. Raise the e-way bill from the challan or from the invoice.",
  },
  {
    title: "Invoice and payment",
    detail:
      "The GST invoice takes the goods out of stock. One payment can settle several invoices, with TDS recorded.",
  },
];

const capabilities = [
  {
    title: "Stock by store",
    detail:
      "See what each store or godown holds, move stock between them, and look up every movement of an item.",
  },
  {
    title: "Reorder suggestions",
    detail:
      "Deetzo suggests reorder levels from your past sales and your suppliers' delivery times, and creates the draft purchase orders, one per supplier.",
  },
  {
    title: "Customer prices",
    detail:
      "Give a customer their own price list, or set a lower rate from a minimum quantity or between two dates.",
  },
  {
    title: "Credit limits",
    detail:
      "Set how much each customer may owe. An order that goes over the limit is flagged or blocked, whichever you choose.",
  },
  {
    title: "Boxes and pieces",
    detail:
      "Buy in boxes and sell in pieces. Deetzo converts the units and keeps one stock count.",
  },
  {
    title: "Batches and expiry",
    detail:
      "Receive goods with a batch number and expiry date. The batch that expires first goes out first.",
  },
];

// Illustrative figures. Each line is the total divided over `pumps` units.
const pumps = 100;
const sellingPrice = 650;
const costLines = [
  { label: "Supplier's price", total: 50000 },
  { label: "Freight", total: 4000 },
  { label: "Customs duty", total: 5000 },
  { label: "Clearing charges", total: 1000 },
];
const landedTotal = costLines.reduce((sum, line) => sum + line.total, 0);
const landedEach = landedTotal / pumps;
const supplierEach = costLines[0].total / pumps;

const oftenAdded: { id: ModuleId; what: string }[] = [
  { id: "reports", what: "Advanced Reports: GST return figures, gross profit, dues by age" },
  { id: "crm", what: "CRM: leads, follow-ups and quotations" },
  { id: "books", what: "Books & Accounting: ledger, P&L and balance sheet" },
];

const faqs = [
  {
    q: "How much does trading ERP cost with Deetzo?",
    a: `${fromPrice} a month plus GST for up to ${basic.users} users. That is the Basic plan, which includes sales, GST invoicing, inventory and purchases. Extra users are ${formatRupees(EXTRA_USER_MONTHLY)} each a month. Pay yearly and you get 12 months for the price of 10.`,
  },
  {
    q: "Can I see which items and customers make money?",
    a: `Yes. The gross profit report sets your sales against the cost of the goods, by item, customer, invoice or salesperson. It is part of Advanced Reports, which is ${monthly("reports")} a month on Basic and included in Pro.`,
  },
  {
    q: "Does Deetzo prepare GST returns?",
    a: "It prepares the GSTR-1 files for the GST offline tool and the monthly GSTR-3B figures, and matches your purchase bills with GSTR-2B. You or your accountant still file the return on the GST portal. These reports are part of Advanced Reports.",
  },
  {
    q: "Does it support e-invoicing?",
    a: "Yes. Deetzo creates the e-invoice file to upload to the government portal, for one invoice or many. Record the IRN you get back, and it prints on the invoice with its QR code.",
  },
  {
    q: "Can we import our items, customers and suppliers?",
    a: "Yes. Items import from Excel or CSV files, and customers and suppliers from CSV. Where there is a GST number, Deetzo looks up the business name and address for you.",
  },
];

export default function TradingErpPage() {
  return (
    <>
      <JsonLd id="page-structured-data" data={pageStructuredData["/trading-erp"]} />

      <IndustryHero
        title="Trading ERP software for wholesalers and distributors"
        intro="Deetzo connects your purchases, stock, GST invoices, e-way bills and payments. The buyer, the store and the sales desk all work from the same stock figures."
        price={`From ${fromPrice} a month + GST for up to ${basic.users} users`}
        demoHref={demoHref}
        tour={{ href: "/demo#inventory", label: "See the stock screens" }}
        image={{
          src: "/screenshots/capture-v3/inventory.webp",
          alt: "Deetzo item list with stock in each store, low-stock count, stock value and selling price",
        }}
      />

      <IndustrySteps
        title="From purchase order to payment"
        intro="Each step uses what the last one recorded, so nobody types the same items twice."
        steps={steps}
      />

      <IndustryCapabilities
        title="Control stock, prices and credit"
        items={capabilities}
      />

      {/* Landed cost */}
      <section className="border-y border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Know what each item really cost you
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Freight, customs duty and clearing charges are part of what you
                paid. Deetzo spreads them over the goods they came with, by value,
                quantity or weight, and updates the cost of each item.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                In this example the supplier charged {formatRupees(supplierEach)} a
                pump. Sell at {formatRupees(sellingPrice)} and you seem to make{" "}
                {formatRupees(sellingPrice - supplierEach)} on each one. With the
                other charges counted, you make{" "}
                <strong className="font-semibold text-foreground">
                  {formatRupees(sellingPrice - landedEach)}
                </strong>
                .
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <caption className="px-5 pt-5 text-left text-sm font-semibold text-foreground">
                  Example: the landed cost of {pumps} pumps
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 text-muted">
                    <th scope="col" className="px-5 py-3 font-medium">
                      Charge
                    </th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">
                      Total
                    </th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">
                      Per pump
                    </th>
                  </tr>
                </thead>
                <tbody className="text-foreground">
                  {costLines.map((line) => (
                    <tr key={line.label} className="border-b border-slate-200">
                      <td className="px-5 py-3">{line.label}</td>
                      <td className="px-5 py-3 text-right tabular-nums">
                        {formatRupees(line.total)}
                      </td>
                      <td className="px-5 py-3 text-right tabular-nums">
                        {formatRupees(line.total / pumps)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="font-semibold text-foreground">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-semibold">
                      Landed cost
                    </th>
                    <td className="px-5 py-4 text-right tabular-nums">
                      {formatRupees(landedTotal)}
                    </td>
                    <td className="px-5 py-4 text-right tabular-nums">
                      {formatRupees(landedEach)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* E-way bills */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                E-way bills without retyping the invoice
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                The customer, items, HSN codes and values come from the invoice or
                challan. Deetzo lists anything missing, such as a PIN code or a
                vehicle number, before the bill goes to the portal.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Link your e-way bill portal login once. The bill number then comes
                back onto the document, and the list shows when each bill expires.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                A bill is needed when the consignment is worth more than ₹50,000.
                Some states set a different limit for goods that stay inside the
                state.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <caption className="px-5 pt-5 text-left text-sm font-semibold text-foreground">
                  How long an e-way bill lasts, under Rule 138(10) of the CGST
                  Rules
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 text-muted">
                    <th scope="col" className="px-5 py-3 font-medium">
                      Distance
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Valid for
                    </th>
                  </tr>
                </thead>
                <tbody className="text-foreground">
                  <tr className="border-b border-slate-200">
                    <td className="px-5 py-4">Up to 200 km</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold">1 day</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="px-5 py-4">Every further 200 km, or part of it</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold">1 more day</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4">
                      Over-dimensional cargo, for every 20 km or part of it
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold">1 day</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Price and fit */}
      <section className="border-y border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <IndustryPriceCard
              rows={[
                {
                  label: `Basic plan, up to ${basic.users} users`,
                  note: "Sales and GST invoicing, inventory, purchases, tasks and documents",
                  price: fromPrice,
                },
              ]}
              total={fromPrice}
              askHref={enquiryHref("basic", [], "month")}
            >
              <h3 className="mt-6 text-sm font-semibold text-foreground">
                Often added, per month
              </h3>
              <dl className="mt-2 space-y-2 text-sm">
                {oftenAdded.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4">
                    <dt className="text-muted">{item.what}</dt>
                    <dd className="whitespace-nowrap font-medium text-foreground">
                      + {monthly(item.id)}
                    </dd>
                  </div>
                ))}
              </dl>
            </IndustryPriceCard>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Who it suits</h2>
              <p className="mt-4 text-muted leading-relaxed">
                Wholesalers, distributors, stockists and importers who sell to other
                businesses: hardware, electrical goods, machinery spares, furniture,
                packaging and industrial supplies.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                If you run a shop counter or van sales, or your invoices must print
                batch and expiry as they do for medicines, bring that to the demo. We
                will tell you plainly whether Deetzo fits.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Do you also make or assemble what you sell?{" "}
                <Link
                  href="/manufacturing-erp"
                  className="font-medium text-primary hover:underline"
                >
                  See manufacturing ERP
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <IndustryFaq faqs={faqs} />

      <IndustryCta
        title="See your stock, invoices and dues in one place"
        detail="Tell us what you buy and sell, and we'll show you how Deetzo would run it in a free 30-minute demo."
        demoHref={demoHref}
      />
    </>
  );
}
